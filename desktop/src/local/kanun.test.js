const test = require("node:test");
const assert = require("node:assert/strict");
const { parseCsv } = require("./kanun");

test("parseCsv reads Postgres CSV: quoted newlines, doubled quotes, NULL vs empty", () => {
  const text = '1136,Avukatlık Kanunu,1,,"Avukatlık ""kamu hizmeti"",\nikinci satır","[0.1,0.2]"\n6098,TBK,2,"",x,\n';
  assert.deepEqual(parseCsv(text), [
    ["1136", "Avukatlık Kanunu", "1", null, 'Avukatlık "kamu hizmeti",\nikinci satır', "[0.1,0.2]"],
    ["6098", "TBK", "2", "", "x", null],
  ]);
});

test("parseCsv keeps a last row without a trailing newline", () => {
  assert.deepEqual(parseCsv("a,b\nc,d"), [["a", "b"], ["c", "d"]]);
});

// The real thing on the bundled Postgres: a fresh workspace gets pgvector,
// the statute snapshot, and a working BGE-M3 match function.
const fs = require("node:fs");
const path = require("node:path");
const schema = require("./schema");
const { loadKanunSnapshot } = require("./kanun");
const { PG_BIN, startCluster, resetDatabase } = require("./testCluster");

const BACKEND = path.resolve(__dirname, "..", "..", "..", "backend");
const skip = fs.existsSync(path.join(PG_BIN, "postgres"))
  ? false
  : `bundled postgres not fetched (${PG_BIN})`;

test("a fresh workspace loads the statute snapshot and finds articles by vector", { skip }, async () => {
  const { withPg, stop } = await startCluster();
  try {
    await schema.bootstrapRoles(withPg, "test-password");
    await resetDatabase(withPg);
    await schema.applySchema(withPg, BACKEND);

    const loaded = await loadKanunSnapshot(withPg, BACKEND);
    assert.ok(loaded > 8000, `expected the whole snapshot, loaded ${loaded}`);
    assert.equal(await loadKanunSnapshot(withPg, BACKEND), 0, "a second boot loads nothing");

    const hit = await withPg(async (c) => {
      const { rows: [probe] } = await c.query(
        "select id, embedding_bge_m3::text as v from public.kanun_maddeleri where kanun_no = '6098' and madde_no = '344'");
      const { rows } = await c.query(
        "select id from public.match_kanun_maddeleri_bge_m3($1::extensions.vector, 3, 0.5)", [probe.v]);
      return { probe: probe.id, first: rows[0]?.id };
    });
    assert.equal(hit.first, hit.probe);

    const dated = await schema.pgValue(withPg,
      "select count(*) from public.kanunlar where son_kontrol is not null");
    assert.ok(Number(dated) > 0, "snapshot dates applied");
  } finally {
    await stop();
  }
});
