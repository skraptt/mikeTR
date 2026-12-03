/**
 * mikeTR: withdrawTools takes the tools away for the rest of the turn, so a
 * small model stuck re-calling a refused search has to answer.
 */
import { describe, expect, it } from "vitest";

import { streamAiSdk } from "./aiSdk";
import { callStep, config, makeModel, okRunTools, textStep, TOOLS } from "./__tests__/mockLanguageModel";

const base = {
  model: "m",
  systemPrompt: "S",
  messages: [{ role: "user" as const, content: "go" }],
  tools: TOOLS,
  maxIterations: 5,
};

const toolCount = (call: { tools?: unknown[] }) => call.tools?.length ?? 0;

describe("withdrawTools", () => {
  it("sends the next step without tools once it reports true", async () => {
    const model = await makeModel([
      callStep("c1", "read_document", { doc_id: "doc-0" }),
      textStep("answer"),
    ]);
    let refused = false;
    const res = await streamAiSdk(
      {
        ...base,
        runTools: async (calls) => {
          refused = true;
          return okRunTools(calls);
        },
        withdrawTools: () => refused,
      },
      config(model),
    );
    expect(res.fullText).toBe("answer");
    expect(toolCount(model.doStreamCalls[0])).toBeGreaterThan(0);
    expect(toolCount(model.doStreamCalls[1])).toBe(0);
  });

  it("keeps the tools while it reports false, and never touches the first step", async () => {
    const model = await makeModel([
      callStep("c1", "read_document", { doc_id: "doc-0" }),
      textStep("answer"),
    ]);
    let asked = 0;
    await streamAiSdk(
      {
        ...base,
        runTools: okRunTools,
        withdrawTools: () => {
          asked++;
          return false;
        },
      },
      config(model),
    );
    expect(toolCount(model.doStreamCalls[1])).toBeGreaterThan(0);
    expect(asked).toBe(1);
  });
});
