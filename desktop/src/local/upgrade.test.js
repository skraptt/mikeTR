// The desktop counterpart of .github/workflows/schema-drift.yml, run through
// the app's OWN migration runner instead of psql.
//
// Why this exists: main's drift job proves "baseline schema.sql + migrations
// added since == today's schema.sql" for deployments upgraded with psql. The
// Mac app upgrades a user's workspace with schema.js instead (pure-JS `pg`,
// no psql in the bundle), so that guarantee said nothing about it — and a
// migration psql applies happily (#505's CREATE INDEX CONCURRENTLY) took
// every existing installation down at boot while the packaged first-run e2e
// stayed green, because a fresh install never replays migrations at all.
//
// So: start the bundled Postgres in a temp dir, build the "existing
// installation" (baseline schema.sql out of git + the ledger an install of
// that vintage would carry), upgrade it with schema.applySchema, and demand
// the result fingerprints identically to a fresh install through the same
// code. Needs the fetched pg binaries (`npm run local:fetch`, or
// MIKE_LOCAL_FETCH_ONLY=postgres for just these) and git history reaching
// BASELINE_REF (CI checks out with fetch-depth: 0).

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const schema = require("./schema");
const { TRANSACTION_BLOCK_ERROR } = require("./sql");

// Same pin as schema-drift.yml, for the same reason: a commit where
// schema.sql and the migrations were in agreement. Advance both together.
const BASELINE_REF = "9a1277ba99cbd7dfae77e5b882e5cef8521fca2f";

const REPO = path.resolve(__dirname, "..", "..", "..");
const BACKEND = path.join(REPO, "backend");
const { PG_BIN, startCluster, resetDatabase } = require("./testCluster");
const FINGERPRINT_SQL = path.join(BACKEND, "scripts", "schema-fingerprint.sql");

const pgAvailable = fs.existsSync(path.join(PG_BIN, "postgres"));
const gitHasBaseline =
  spawnSync("git", ["-C", REPO, "cat-file", "-e", `${BASELINE_REF}^{commit}`]).status === 0;
const required = process.env.MIKE_REQUIRE_LOCAL_STACK === "1";
if (required) {
  assert.ok(pgAvailable, `MIKE_REQUIRE_LOCAL_STACK=1 but no postgres at ${PG_BIN} — run local:fetch`);
  assert.ok(gitHasBaseline, `MIKE_REQUIRE_LOCAL_STACK=1 but git cannot see ${BASELINE_REF} — shallow clone?`);
}
const skip = !pgAvailable
  ? `bundled postgres not fetched (${PG_BIN})`
  : !gitHasBaseline
    ? `baseline ${BASELINE_REF} not in git history`
    : false;

const git = (...args) => {
  const res = spawnSync("git", ["-C", REPO, ...args], { encoding: "utf8", maxBuffer: 64 << 20 });
  if (res.status !== 0) throw new Error(`git ${args.join(" ")}: ${res.stderr}`);
  return res.stdout;
};

// backend/scripts/schema-fingerprint.sql is written for `psql -XAtq`: the
// `\echo` section labels are the only psql-isms, so drop them and run the
// remaining selects as one batch; every query carries a total ORDER BY.
async function fingerprint(withPg) {
  const sql = fs.readFileSync(FINGERPRINT_SQL, "utf8")
    .split("\n").filter((line) => !line.startsWith("\\")).join("\n");
  const results = await withPg((c) => c.query(sql));
  return (Array.isArray(results) ? results : [results])
    .flatMap((r) => r.rows.map((row) => Object.values(row).join("|")))
    .join("\n");
}

const baselineSchema = () => git("show", `${BASELINE_REF}:backend/schema.sql`);
const baselineMigrations = () =>
  git("ls-tree", "--name-only", BASELINE_REF, "backend/migrations/")
    .split("\n").filter((f) => f.endsWith(".sql")).map((f) => path.basename(f)).sort();

// What an installation created at BASELINE_REF looks like on disk: that
// commit's schema.sql, and a ledger saying every migration shipped at that
// time is already contained in it (applySchema's own fresh-install rule).
async function buildBaselineInstallation(withPg) {
  await resetDatabase(withPg);
  await schema.pgExecFile(withPg, baselineSchema(), "baseline schema.sql");
  await schema.pgExec(withPg, `
    create table if not exists public.mike_schema_migrations (
      name text primary key,
      applied_at timestamptz not null default now()
    );
    insert into public.mike_schema_migrations (name)
      values ${baselineMigrations().map((m) => `('${m}')`).join(",")}
      on conflict do nothing;
  `, "baseline ledger");
}

test("an installation from the schema baseline upgrades through the app's runner to today's schema", { skip }, async () => {
  const cluster = await startCluster();
  try {
    const { withPg } = cluster;
    await schema.bootstrapRoles(withPg, "test-password");
    const current = schema.listMigrations(BACKEND);
    const pending = current.filter((m) => !baselineMigrations().includes(m));
    assert.ok(pending.length > 0, "the baseline must predate at least one migration");

    // 1. The trap, stated as a test: applied the naive way (one implicit
    //    transaction per file, which is what `pg` does with a multi-statement
    //    string), today's migration set is NOT applicable — as long as main
    //    carries a statement Postgres refuses inside a transaction block.
    const nonTransactional = pending.filter((m) =>
      /\b(create|drop)\s+index\s+concurrently\b|^\s*vacuum\b/im.test(
        fs.readFileSync(path.join(BACKEND, "migrations", m), "utf8")));
    if (nonTransactional.length > 0) {
      await buildBaselineInstallation(withPg);
      await assert.rejects(
        (async () => {
          for (const m of pending) {
            await withPg((c) => c.query(fs.readFileSync(path.join(BACKEND, "migrations", m), "utf8")));
          }
        })(),
        (err) => {
          assert.equal(err.code, TRANSACTION_BLOCK_ERROR,
            `expected SQLSTATE 25001 from ${nonTransactional.join(", ")} under a one-transaction-per-file runner, got ${err.code}: ${err.message}`);
          return true;
        },
      );
    }

    // 2. The real upgrade: same baseline installation, schema.applySchema.
    await buildBaselineInstallation(withPg);
    const statuses = [];
    await schema.applySchema(withPg, BACKEND, (s) => statuses.push(s));
    for (const m of pending) {
      assert.ok(statuses.includes(`Güncelleme uygulanıyor: ${m}…`), `runner must replay ${m}`);
    }
    const ledger = await withPg(async (c) =>
      (await c.query("select name from public.mike_schema_migrations order by name")).rows.map((r) => r.name));
    assert.deepEqual(ledger, current, "ledger must list every shipped migration after the upgrade");
    const sharedLedger = await withPg(async (c) =>
      (await c.query("select filename from public.schema_migrations order by filename")).rows.map((r) => r.filename));
    assert.deepEqual(sharedLedger, current, "desktop upgrades must also populate the shared migration ledger");
    const privileges = await withPg(async (c) => (await c.query(`select
      has_table_privilege('service_role', 'public.schema_migrations', 'SELECT') as shared,
      has_table_privilege('service_role', 'public.mike_schema_migrations', 'SELECT') as desktop`)).rows[0]);
    assert.deepEqual(privileges, { shared: false, desktop: false });
    const upgraded = await fingerprint(withPg);

    // 3. Idempotence: a second boot on the upgraded workspace replays nothing.
    const again = [];
    await schema.applySchema(withPg, BACKEND, (s) => again.push(s));
    assert.deepEqual(again.filter((s) => s.startsWith("Applying")), []);

    // 4. Fresh install through the same runner must land on the same shape —
    //    the schema-drift guarantee, restated for the desktop code path.
    await resetDatabase(withPg);
    const freshStatuses = [];
    await schema.applySchema(withPg, BACKEND, (s) => freshStatuses.push(s));
    assert.deepEqual(freshStatuses, ["Veritabanı şeması kuruluyor…"]);
    const fresh = await fingerprint(withPg);
    assert.ok(fresh.length > 1000, "fingerprint should describe a real schema");
    if (upgraded !== fresh) {
      const a = upgraded.split("\n"), b = fresh.split("\n");
      const onlyUpgraded = a.filter((l) => !b.includes(l));
      const onlyFresh = b.filter((l) => !a.includes(l));
      assert.fail(
        "upgraded installation and fresh install diverge through the desktop runner\n" +
        `only after upgrade (${onlyUpgraded.length}):\n  ${onlyUpgraded.slice(0, 20).join("\n  ")}\n` +
        `only on fresh install (${onlyFresh.length}):\n  ${onlyFresh.slice(0, 20).join("\n  ")}`);
    }
  } finally {
    await cluster.stop();
  }
});
