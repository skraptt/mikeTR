// Throwaway Postgres clusters for tests, started from the same binaries the
// app bundles, plus the stand-in for GoTrue's auth schema. Shared by
// upgrade.test.js and kanun.test.js; not a test file itself.

const fs = require("node:fs");
const os = require("node:os");
const net = require("node:net");
const path = require("node:path");
const { spawn, spawnSync } = require("node:child_process");
const { Client } = require("pg");
const schema = require("./schema");

const PG_BIN = path.join(__dirname, "..", "..", "local-stack", "bin", "pg", "bin");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function freePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.listen(0, "127.0.0.1", () => {
      const { port } = srv.address();
      srv.close(() => resolve(port));
    });
    srv.on("error", reject);
  });
}

// A throwaway cluster from the same binaries the app bundles. Trust auth on
// loopback: this is a test database that lives for a few seconds.
async function startCluster() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "mike-upgrade-test-"));
  const pgdata = path.join(dir, "pgdata");
  const res = spawnSync(path.join(PG_BIN, "initdb"),
    ["-D", pgdata, "-U", "postgres", "-E", "UTF8", "--auth=trust"], { encoding: "utf8" });
  if (res.status !== 0) throw new Error(`initdb failed: ${res.stderr}`);
  const port = await freePort();
  const proc = spawn(path.join(PG_BIN, "postgres"),
    ["-D", pgdata, "-p", String(port), "-c", "listen_addresses=127.0.0.1", "-k", "", "-c", "fsync=off"],
    { stdio: ["ignore", "ignore", "pipe"] });
  let stderr = "";
  proc.stderr.on("data", (d) => { stderr += d; });
  const withPg = async (fn) => {
    const client = new Client({ host: "127.0.0.1", port, user: "postgres", database: "postgres" });
    await client.connect();
    try { return await fn(client); } finally { await client.end(); }
  };
  const deadline = Date.now() + 30_000;
  for (;;) {
    if (proc.exitCode !== null) throw new Error(`postgres exited: ${stderr}`);
    try { await withPg((c) => c.query("select 1")); break; } catch { /* booting */ }
    if (Date.now() > deadline) throw new Error(`postgres never came up: ${stderr}`);
    await sleep(200);
  }
  const stop = async () => {
    proc.kill("SIGINT");
    await new Promise((r) => { proc.on("exit", r); setTimeout(r, 10_000); });
    fs.rmSync(dir, { recursive: true, force: true });
  };
  return { withPg, stop };
}

// GoTrue owns `auth` and creates auth.users at boot; the product schema only
// references it (foreign keys, the signup/email triggers, and the password
// capability check). A stub carrying GoTrue's user columns stands in for
// GoTrue here — the shape of the users table is not under test.
async function resetDatabase(withPg) {
  await schema.pgExec(withPg, `
    drop schema if exists public cascade;
    create schema public;
    grant usage on schema public to anon, authenticated, service_role;
    drop schema if exists auth cascade;
    create schema auth;
    create table auth.users (
      instance_id uuid,
      id uuid primary key,
      aud varchar(255),
      role varchar(255),
      email varchar(255) unique,
      encrypted_password varchar(255),
      email_confirmed_at timestamptz,
      confirmed_at timestamptz,
      invited_at timestamptz,
      last_sign_in_at timestamptz,
      raw_app_meta_data jsonb,
      raw_user_meta_data jsonb,
      is_super_admin boolean,
      created_at timestamptz default now(),
      updated_at timestamptz default now(),
      phone text unique,
      deleted_at timestamptz,
      is_sso_user boolean not null default false,
      is_anonymous boolean not null default false
    );
    grant usage on schema auth to anon, authenticated, service_role;
  `, "reset");
}

module.exports = { PG_BIN, startCluster, resetDatabase };
