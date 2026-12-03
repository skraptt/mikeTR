import { beforeEach, describe, expect, it, vi } from "vitest";

// mikeTR: the statute search guard. The compact local model repeated one
// search until the tool-round limit ended the turn without an answer.

const { searchKanunWithReferences } = vi.hoisted(() => ({
    searchKanunWithReferences: vi.fn(async () => []),
}));

vi.mock("../../../../lib/kanunSearch", () => ({ searchKanunWithReferences }));
vi.mock("../../../kanun/kanun.service", () => ({
    statuteCurrencyDates: vi.fn(async () => new Map()),
}));

import { runToolCalls } from "../tools/toolDispatcher";
import {
    createKanunTurnGuard,
    kanunGuardBlock,
    type KanunTurnGuard,
} from "../tools/kanunTools";

const search = (id: string, query: string) => ({
    id,
    function: { name: "search_kanun_maddeleri", arguments: JSON.stringify({ query }) },
});

function dispatch(calls: ReturnType<typeof search>[], kanunGuard?: KanunTurnGuard) {
    return runToolCalls(
        calls,
        new Map(), "u1", {} as never, vi.fn(),
        undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined,
        { kanunGuard },
    );
}

const resultOf = (r: { toolResults: unknown[] }, id: string) =>
    JSON.parse((r.toolResults as { tool_call_id: string; content: string }[]).find((t) => t.tool_call_id === id)!.content);

beforeEach(() => vi.clearAllMocks());

describe("kanunGuardBlock", () => {
    it("lets a new query through", () => {
        const guard = createKanunTurnGuard();
        expect(kanunGuardBlock(guard, { query: "belirsiz alacak davası" })).toBeNull();
        expect(kanunGuardBlock(guard, { query: "belirsiz alacak davası şartları" })).toBeNull();
        expect(guard.refused).toBe(false);
    });

    it("refuses a repeat, ignoring case, punctuation and spacing, and records it", () => {
        const guard = createKanunTurnGuard();
        kanunGuardBlock(guard, { query: "Belirsiz alacak davası HMK 107" });
        const blocked = kanunGuardBlock(guard, { query: "  belirsiz alacak davası, HMK 107 " });
        expect(JSON.parse(blocked!).error).toMatch(/already run/);
        expect(guard.refused).toBe(true);
    });

    it("has no search budget", () => {
        const guard = createKanunTurnGuard();
        for (let i = 0; i < 10; i++) expect(kanunGuardBlock(guard, { query: `konu ${i}` })).toBeNull();
    });

    it("leaves a call without a query to the tool's own validation", () => {
        expect(kanunGuardBlock(createKanunTurnGuard(), {})).toBeNull();
    });
});

describe("runToolCalls with the guard", () => {
    it("searches once for a repeated query, across tool batches", async () => {
        const guard = createKanunTurnGuard();
        await dispatch([search("a", "HMK 107")], guard);
        const second = await dispatch([search("b", "hmk 107")], guard);

        expect(searchKanunWithReferences).toHaveBeenCalledTimes(1);
        expect(resultOf(second, "b").error).toMatch(/already run/);
        // A refused call shows no search in the UI.
        expect(second.kanunEvents).toEqual([]);
    });

    it("searches as before when no guard is passed", async () => {
        await dispatch([search("a", "HMK 107"), search("b", "HMK 107")]);
        expect(searchKanunWithReferences).toHaveBeenCalledTimes(2);
    });
});
