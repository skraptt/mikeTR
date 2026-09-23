# Mike for Mac

The complete Mac app runs Mike's frontend, backend, authentication, database,
filesystem storage and workflow catalog on the user's Mac. It targets Apple
Silicon and macOS 14 or later. End users do not install Docker, Node, Homebrew,
Postgres or Ollama.

## First use

1. Open Mike and choose **Start on this Mac**.
2. Choose **Download local AI** or **Continue without local AI**. The base app
   includes the inference runtime; model weights are a separate, explicit download.
3. Open the workspace and choose **Continue on this Mac**. This creates a
   persistent local account without a cloud signup or practice questionnaire.

Run `npm test --prefix desktop` for the environment/catalog/gateway checks and
the schema-upgrade test, and `npm run e2e:local --prefix desktop` for the
packaged first-run flow followed by a returning-user relaunch (see "Tests"
below). The local guest uses the same authenticated API as other accounts; its
random credentials remain in this installation. Removing app data removes the
workspace.

The initial model is selected only when the profile has no saved model choice.
External legal research starts off for that selection, and failed local inference
has no cloud fallback. **Mike → Local AI…** reopens download controls, synthetic
measurements and the guide to a firm-owned deployment. Cloud and firm-server
connections remain available through **Change Server…**.

Read [Optional local AI](docs/local-models.md) for model sizes, hardware presets,
licenses, privacy boundaries, measurement limits and the commercial path. This
branch does not automatically train on conversations or implement training jobs.

The workspace and downloaded models persist under
`~/Library/Application Support/Mike/local/`; deleting that directory deletes local
work. LibreOffice-dependent document conversions still need LibreOffice; the app
can otherwise use chat, PDF/text reading and basic workspace functions.

## Development and packaging

Build prerequisites are Node.js 22+, Go (to build the pinned auth service), and
Apple command-line development tools. They are developer dependencies, not end-user
requirements. From the repository root:

```sh
npm ci --prefix backend
npm ci --prefix frontend
npm ci --prefix desktop
npm run local:fetch --prefix desktop
npm run local:build --prefix desktop
npm run local:stage --prefix desktop
npm run dist --prefix desktop
open desktop/dist/mac-arm64/Mike.app
```

`local:fetch` obtains the pinned service binaries and integrity-checked Ollama
runtime. `local:build` validates and bundles the workflow catalog, builds the
backend, and builds the standalone frontend with bounded-memory webpack.
`local:stage` copies production dependencies and build output into `local-stack/`.
It also includes Mike's license, source commit/archive links and pinned upstream
service notices. Ollama's notices remain beside its native runtime.
No build step downloads model weights. `dist` / `dist:local` produce a complete
**unsigned development app**, not a public consumer release.

For development without repackaging:

```sh
npm run start:local --prefix desktop
MIKE_E2E_DEV=1 npm run e2e:local --prefix desktop
```

The remote-only shell remains available with `dist:shell` and
`dist:shell:signed`. `npm start --prefix desktop -- --server-url=http://localhost:3000`
connects the development shell to an existing server.

## Verification

```sh
npm test --prefix desktop
npm run e2e:models --prefix desktop
npm run e2e:local --prefix desktop
npm run e2e:model-smoke --prefix desktop
node desktop/e2e/mike-model.e2e.mjs
```

- Portable tests cover environment isolation, catalog installation, gateway access,
  runtime integrity, download/cancel/retry and model lifecycle.
- `e2e:models` drives real Electron main/preload/pages with a fake model backend.
  It checks explicit download, recovery, measurements, export, IPC isolation,
  Dock reopening and quitting during restoration. No weights are needed.
- `e2e:local` exercises the packaged welcome and optional-model choice, continues
  without a download, then starts a disposable local stack for account creation,
  project creation, PDF upload/download, and first/returning local guest access.
- `e2e:model-smoke` is an opt-in real download/inference test. It retains its
  isolated model cache for reuse. Run only one real model suite at a time.
- `mike-model.e2e.mjs` drives the packaged app, guest login, selected local model,
  two independent synthetic extraction attempts and a real workflow tool
  roundtrip. It saves synthetic SSE evidence and records quality failures
  separately from transport success.

Artifacts and disposable data are ignored under `desktop/e2e/artifacts/`. The Mac
CI workflow runs portable tests and native onboarding. Real inference and signed
release acceptance are explicit hardware/release checks, not simulated CI claims.
See [validation results](docs/local-model-validation.md) for the measured results
and limitations on the test Mac.

## Local services and privacy

```bash
npm run local:fetch    # once: postgres + postgrest binaries, gotrue built from source (needs go),
                       # mikeTR: pgvector built against brew postgresql@17 headers
npm run local:build    # backend tsc + offline workflow bundle + frontend standalone
npm run start:local    # dev-mode launch straight into local mode
MIKE_E2E_DEV=1 npm run e2e:local   # fresh-userData first-run e2e, dev mode

The supervisor starts Postgres, GoTrue, PostgREST, an authenticated server-only
Supabase gateway, the backend and the Next.js frontend on loopback ports
42810–42815. The managed model runtime uses 42816 and its own model directory.
Per-install credentials are generated locally; no shared placeholder key grants
gateway access. The frontend uses a same-origin API proxy with cookie sessions.
Service environments exclude the launcher's provider keys and reporting settings.
The workflow catalog ships in the app and requires no startup network request.

Documents use filesystem storage with expiring signed upload/download URLs. Local
guest credentials, service secrets, the database and logs stay in application data.
Local inference runs on the Mac. Users who explicitly enable external research,
connectors or other providers can send data to those services.

Privileged download and model management APIs are restricted to exact bundled
shell pages in the main frame. The local product receives only narrow guest-login
and ready-model conveniences; remote pages and child frames cannot manage models.

## Native shell

The shell provides a Mac menu bar, window persistence, a single-instance guard,
context menus, downloads, fenced OAuth popups and external links in the default
browser. Child popup windows do not receive the privileged preload.

| Shortcut | Action |
| --- | --- |
| ⌘N | New chat |
| ⌘1–⌘6 | Assistant, Projects, Library, Tabular Review, Workflows, History |
| ⌘, | Product settings |
| ⌘⇧, | Change server |
| ⌘⇧H | Home |

Server overrides use this order: `--server-url=<url>`, `MIKE_SERVER_URL`, saved
settings, then the hosted default. A complete build with no saved choice opens
the welcome screen. `--local` and saved local mode skip that chooser.

Automation can set `MIKE_DOWNLOAD_DIR`, `MIKE_E2E_CAPTURE_EXTERNAL` and
`MIKE_E2E_DOWNLOAD_LOG` to isolate downloads and capture external-link/download
behavior. Never point a disposable test at real user data.

## Public release: signing and notarization

A simple public download-and-run experience requires an Apple **Developer ID
Application** identity with its private key and notarization credentials. These
credentials were unavailable during this implementation; unsigned local testing
does not establish Gatekeeper acceptance.

After fetching, building and staging the complete app, configure the identity in
the keychain (or `CSC_LINK` / `CSC_KEY_PASSWORD` for CI) and provide either
`APPLE_ID`, `APPLE_APP_SPECIFIC_PASSWORD`, `APPLE_TEAM_ID`, or the supported App
Store Connect notarization key variables. Keep credentials outside source control.
Then run:

```sh
npm run dist:signed --prefix desktop
codesign --verify --deep --strict --verbose=2 desktop/dist/mac-arm64/Mike.app
xcrun stapler validate desktop/dist/mac-arm64/Mike.app
spctl -a -vvv -t install desktop/dist/mac-arm64/Mike.app
```

`dist:signed` delegates to `dist:local:signed`. The config generator requires the
complete staged stack, discovers nested Mach-O binaries including the inference
runtime, and adds them to the hardened-runtime signing configuration. It produces
Apple Silicon DMG and ZIP assets and requests notarization. Preserve native dylib
symlinks while packaging: repairing a sealed application after signing would
invalidate its signature.

Known limits (deliberate v1 scope): password reset by email needs an SMTP
server, so it's unavailable in local mode (stated on the connect screen);
LLM calls still need a per-user API key (Settings → API Keys) or a local
Ollama; docx→pdf renditions activate only if LibreOffice is installed (the
supervisor auto-detects `/Applications/LibreOffice.app`) — without it the
product falls back to client-side docx preview, as designed.

`local:fetch` also downloads the upstream license/copyright files for the exact
PostgreSQL, native packager, PostgREST and GoTrue versions, even when their binaries
are already cached. `local:stage` verifies and includes those notices alongside
Mike's root `LICENSE` and `SOURCE.json` with source URLs and the build commit.
The staged files live in `local-stack/app/` and travel with the application.

## Signing & notarization (for a distributable release)

Everything above works unsigned for local use. To hand a `.dmg` to end users
without the "damaged" Gatekeeper block, the build must be **signed with a
Developer ID and notarized by Apple**. Only the org that owns the Apple Developer
account can do this — the certificate is org-held and never needs to touch a
contributor's machine. The config is already wired (`electron-builder.release.json`,
`assets/entitlements.mac.plist`); the release build is `npm run dist:signed`, which
signs and notarizes when three environment variables are present.

### One-time setup (org account holder)

1. **Apple Developer Program membership** ($99/yr) for the org.
   `developer.apple.com` → Account → enroll (as an Organization).

2. **Create a "Developer ID Application" certificate.** In Xcode:
   Settings → Accounts → (add the org Apple ID) → *Manage Certificates…* → **+**
   → **Developer ID Application**. This installs the certificate **and its
   private key** into the login keychain. (No Xcode? `developer.apple.com` →
   Certificates → **+** → *Developer ID Application*, then double-click the
   downloaded `.cer` to import — but the machine that generated the CSR must
   hold the private key.)

   Confirm it's there:
   ```bash
   security find-identity -v -p codesigning
   # → look for "Developer ID Application: <Org Name> (TEAMID)"
   ```

3. **Note the Team ID** (10 chars): `developer.apple.com` → Membership details.

4. **Create a notarization credential** — an app-specific password is simplest:
   `appleid.apple.com` → Sign-In and Security → **App-Specific Passwords** →
   generate one (label it e.g. `notarytool`). Copy the `xxxx-xxxx-xxxx-xxxx`
   value. *(For CI, prefer an App Store Connect API key instead — see below.)*

### Build a signed + notarized release

With the certificate in the keychain, set the three env vars and run the signed
build. electron-builder signs with the Developer ID cert, submits to Apple's
notary service, waits for the ticket, and **staples** it to the app:

```bash
export APPLE_ID="appleid@your-org.com"
export APPLE_APP_SPECIFIC_PASSWORD="xxxx-xxxx-xxxx-xxxx"
export APPLE_TEAM_ID="ABCDE12345"

npm run dist:signed
# → dist/Mike-<version>-arm64.dmg  and  .zip  (signed, notarized, stapled)
```

Notarization typically takes a few minutes; electron-builder blocks until Apple
returns the ticket. Verify the result:

```bash
codesign --verify --deep --strict --verbose=2 "dist/mac-arm64/Mike.app"
xcrun stapler validate                          "dist/mac-arm64/Mike.app"
spctl -a -vvv -t install                        "dist/mac-arm64/Mike.app"
# the spctl line should print: source=Notarized Developer ID
```

A user who downloads that `.dmg` gets a normal double-click launch — no
"damaged" warning, no Terminal workaround.

### Doing it in CI (recommended for real releases)

So the certificate lives only as encrypted secrets and never on a laptop:

- Export the cert **with its private key** as a `.p12`
  (Keychain Access → right-click the identity → Export), base64-encode it, and
  store it as a secret (`MAC_CERT_P12_BASE64`) plus its export password
  (`MAC_CERT_PASSWORD`).
- In the workflow, decode it and either set `CSC_LINK`/`CSC_KEY_PASSWORD` (which
  electron-builder imports into a temp keychain automatically) or import it
  yourself with `security import`.
- Provide notary creds as secrets. For CI an **App Store Connect API key** is
  cleaner than an app-specific password: `developer.apple.com` → Users and
  Access → Integrations → **App Store Connect API** → generate a key with
  *Developer* access, download the `.p8` once, and set `APPLE_API_KEY` (path to
  the `.p8`), `APPLE_API_KEY_ID`, and `APPLE_API_ISSUER`; electron-builder's
  `notarize` picks these up in place of the Apple-ID trio.
- Run `npm run dist:signed` and upload the `dmg`/`zip` as release assets.

> The signed path is documented and pre-wired but **can only be exercised with
> the org's certificate**. The unsigned build and the packaged e2e run in CI
> on every change (`.github/workflows/desktop.yml`, see "Tests" below); the
> signed build is the one step CI cannot take.

### Signing the self-contained build (`dist:local:signed`)

The self-contained app is harder to sign than the plain shell for one
reason: **notarization requires every nested Mach-O in the bundle to carry
its own hardened-runtime signature** — that's postgres and its ~10 dylibs,
gotrue, postgrest, and any native `.node` modules in the backend's
production dependencies. electron-builder signs only the binaries it is
told about (`mac.binaries`), and the exact set changes whenever a pinned
version changes, so the config is **generated, never hand-maintained**:

```bash
# prereqs: certificate in the keychain + the three APPLE_* env vars,
# exactly as in the section above, then:
npm run local:fetch && npm run local:build && npm run local:stage
npm run dist:local:signed
# = node scripts/make-signed-local-config.mjs   (scans local-stack/ for
#     Mach-O files → writes electron-builder.release.local.json with
#     extraResources + mac.binaries filled in)
#   electron-builder --mac --config electron-builder.release.local.json
```

Verify the result the same way as the shell build, plus spot-check a nested
binary and run the packaged first-run e2e against the signed app:

```bash
codesign --verify --deep --strict --verbose=2 dist/mac-arm64/Mike.app
codesign -dv dist/mac-arm64/Mike.app/Contents/Resources/local-stack/bin/pg/bin/postgres
xcrun stapler validate dist/mac-arm64/Mike.app
spctl -a -vvv -t install dist/mac-arm64/Mike.app   # → Notarized Developer ID
npm run e2e:local                                   # full boot inside the signed app
```

Two constraints worth knowing before touching anything here:
- The dylib version-name **symlinks** in `pg/lib` must survive into the
  bundle (electron-builder preserves them; the generator skips them because
  codesign resolves links — signing a link twice fails the build). The
  supervisor re-hydrates missing links at boot from `pg-symlinks.json`, but
  a **signed** bundle is sealed: hydration writing into Resources would
  break the signature, so links must be intact at packaging time. If
  `codesign --verify` fails after a repackage, check the links first.
- The entitlements file is shared with the shell build. Postgres, Go
  binaries, and Node run fine under the hardened runtime with the existing
  entitlements; do not add `com.apple.security.cs.*` exceptions
  speculatively — notarization gets stricter about them every year.

### If you choose *not* to sign

Distributing the unsigned `.dmg` still works, it's just rougher for the
downloader: the app opens as **System Settings → Privacy & Security → "Open
Anyway"**, or from Terminal with
`xattr -dr com.apple.quarantine /Applications/Mike.app`. (macOS 15 Sequoia
removed the old Control-click → Open shortcut, so it's the Settings pane or the
`xattr` command now.) Nothing about the app is degraded — signing is purely the
download-trust gate.

## Icon

The dock icon is the product's own 12-blade glass asterisk
(`frontend/src/app/components/chat/mike-icon.tsx`) on a macOS Big-Sur-style
plate. `assets/icon.html` is the source of truth; regenerate with:

```bash
npm run icon   # renders via Electron's Chromium, then iconutil → icon.icns
```

## Tests

`npm test` (`node --test src/local/*.test.js`) is fast and has no services to
start, with one deliberate exception:

- `src/local/upgrade.test.js` is the desktop counterpart of the repo's
  `schema-drift.yml` job, run through the app's **own** migration runner
  (`src/local/schema.js`) instead of psql. It boots a throwaway cluster from
  the fetched Postgres (`MIKE_LOCAL_FETCH_ONLY=postgres npm run local:fetch`
  gets just that, no Go needed), builds an installation from the pinned
  schema baseline plus the ledger such an install carries, upgrades it with
  `applySchema`, and requires the result to fingerprint identically to a
  fresh install through the same code. It also states the trap that took
  every existing workspace down once: a migration Postgres refuses inside a
  transaction block (`CREATE INDEX CONCURRENTLY`, #505) must fail under a
  one-transaction-per-file runner and succeed under `sql.js`. Without the
  binaries it skips; CI sets `MIKE_REQUIRE_LOCAL_STACK=1` so a missing fetch
  fails instead of skipping.

`npm run e2e:local` drives the **packaged** app (or `MIKE_E2E_DEV=1` for
`electron .`) through the cold first run — initdb, signup, onboarding,
project, upload, blob-token download, guest sign-in twice — then quits it for
real (postgres fast shutdown) and relaunches on the same userData: the
returning-user path must land in the product without a login, replay no
migrations, and still show the project and document. Fresh-only suites never
see that path, which is how the upgrade regression above shipped.

CI (`.github/workflows/desktop.yml`) runs both on Apple Silicon runners: the
unit job on every desktop/backend/frontend change, and the packaged job — the
full fetch → build → stage → package → e2e pipeline, unsigned — on the same
triggers. Screenshots land in the `desktop-local-e2e` artifact.

## E2E (shell flows against a running stack)

With the docker-compose stack running and the app packaged:

```bash
npm run e2e
```

Launches the **packaged** `Mike.app` (not `electron .`, so packaging
regressions fail too) with a CDP port, drives it with Playwright: asserts the
shell connects and routes an anonymous user to `/login`, signs up a fresh
user through the real UI (local stack autoconfirms), creates a project via
the wizard, and drops screenshots in `e2e/artifacts/`. Native menu items
can't be driven over CDP — menu coverage is manual.

## Needs a human / product decision

- **Signing & notarization** — config is wired (see above); needs the org's
  Apple Developer ID to actually run.
- **Release CI** — `desktop.yml` builds and tests the unsigned app on every
  change; a release job that signs, notarizes and publishes the `.dmg`
  needs the org certificate (see above) and is still to be added.
- **Auto-update** (electron-updater) — the `zip` target is already emitted for
  it; wiring it up is a follow-up decision.
- **`mike://` deep links** — the email-change confirmation link still opens in
  the browser; a protocol handler would keep it in-app.
- Native drag-out of documents, dock badge for running reviews — nice follow-ups.

Before publishing, download the signed artifact onto a separate Mac and verify
first launch, model installation, offline relaunch, document/chat tasks, cancelled
download recovery and upgrades preserving local data. Auto-update and `mike://`
deep links remain follow-up work. No unsigned artifact should be presented as the
finished public release.

## Icon

The icon derives from the product's glass asterisk. Regenerate it with
`npm run icon --prefix desktop`; `assets/icon.html` is the source.
