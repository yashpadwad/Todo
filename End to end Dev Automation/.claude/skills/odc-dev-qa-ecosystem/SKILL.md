---
name: odc-dev-qa-ecosystem
description: End-to-end co-development and QA cycle for OutSystems Developer Cloud (ODC) apps. Orchestrates the outsystems plugin (Mentor edits, publish, deploy, logs), Figma (expected design), Chrome DevTools MCP (live browser QA, a11y, LCP, cookies), Atlassian/Jira (bug filing, resolution, transitions) and Postman (REST checks) across 11 nodes with 3 human approval gates. Use when the user asks to build an ODC app/screen from Figma or a spec, QA a live ODC app, find and file bugs in Jira, fix a Jira bug in ODC, re-verify a fix, close a ticket, or promote an app to another stage. Not for OutSystems 11 (O11).
---

# ODC Co-Development & QA Ecosystem (11 nodes)

Load the `outsystems` skill before calling any OutSystems MCP tool; its rules (confirmation before mutations, Mentor round-trip, publish-as-a-Mentor-turn, polling, `env_app` revision check) apply in full and win over anything here. The OutSystems tool catalog (`tools/list`) is authoritative: if a tool named below is missing or split differently on this tenant, use what the catalog offers.

Related skills, loaded when their node runs:
- OutSystems: `outsystems`, `outsystems-design-to-app`, `outsystems-spec-driven-build`, `outsystems-app-architecture`, `outsystems-dependency-impact`, `outsystems-custom-code`, `outsystems-tenant-architecture`
- Browser: `chrome-devtools`, `a11y-debugging`, `debug-optimize-lcp`, `cookie-debugging`, `memory-leak-debugging`, `troubleshooting` (project skills in `.claude/skills/`)
- API: `postman:api-testing` (or `postman:api-engineer` if unsure)
- Figma: the Figma MCP server instructions (`create_session` before file tools; `/figma-design-to-code` before `get_design_context`)

Project files:
- Templates: `.claude/skills/odc-dev-qa-ecosystem/references/jira-templates.md`
- QA checklist: `.claude/skills/odc-dev-qa-ecosystem/references/qa-checklist.md`
- Screenshot uploader: `.claude/skills/odc-dev-qa-ecosystem/scripts/jira_attach.py`
- Evidence folder: `./qa-artifacts/<app-or-ticket>/` (create on demand)

## Hard rules

1. **Canonical identifiers.** Always show `app_key` (asset key), `env_key`, Jira issue key and Revision # next to human-readable names.
2. **Never guess opaque IDs** (`app_key`, `env_key`, Jira `cloudId`, project key, Mentor session handle, publication key). Resolve them with a tool, or ask. Never pass `"null"`/placeholder values.
3. **One publish at a time per app.** Never start a publish while a previous one on the same app is not terminal. A timed-out or `indeterminate` publish is re-checked, never re-published.
4. **No secrets or tenant details in files.** Never hardcode, print or write tokens, passwords, API keys, tenant hostnames, Jira site URLs or personal data into skill files, templates, scripts, commits or chat. Runtime values (tenant hostname, live URL) may appear only in the Jira issue/comment of the user's own site and in the chat report.
5. **Credentials.** If the app needs sign-in, ask the user to sign in themselves in the opened Chrome window (or use a secure credential prompt). Never ask for passwords in chat, never type them from memory, never store them.
6. **Generic wording.** Jira text and evidence notes contain no company, customer, personal or contractual data; mask test data.
7. **Jira writes are drafted first.** Show the drafted issue/comment/transition and get a yes before creating, commenting or transitioning, unless the user's current prompt explicitly authorised filing/closing. One approval may cover a batch if the batch is shown in full.
8. **Gates are strict.** Gates #1 (publish/create/extlib) and #3 (deploy/rollback) are never skipped, not even under an auto-fix instruction.
9. **Not reproducible = stop.** If a reported bug does not reproduce, report what was tried and what differed, and stop; make no edits.
10. **Verification decides closure.** A ticket is resolved/closed only after Node 9 passes.
11. **Use the current user's own MCP servers.** For Jira and Figma, call the Claude Code MCP servers named `atlassian` and `figma` (tools `mcp__atlassian__*`, `mcp__figma__*`), which each user signs into with their own account. Do not use the claude.ai cloud connectors (`mcp__claude_ai_*`) for this workflow unless the user asks; they may be signed in with a different account. If a needed server is missing or unauthenticated, tell the user to add or authenticate it rather than falling back.

## Node 1 — Dynamic intake & context resolution

- **OutSystems:** `auth_status` → `env_list` (pick the entry whose `purpose` is `Development`; record its `env_key`) → `app_list` (match the app the user names; record `app_key`). If several apps match, ask. Record the tenant hostname from `auth_status` for runtime use only.
- **Jira:** `getAccessibleAtlassianResources` once → reuse `cloudId`. Fetch a given ticket with `getJiraIssue`; otherwise find candidates via `searchJiraIssuesUsingJql`. If the project key is unknown or ambiguous, ask.
- **Figma:** for each user-supplied URL, parse `fileKey`/`nodeId`, `create_session`, then `get_screenshot`, `get_metadata`, `get_variable_defs` (tokens) and, for build work, `get_design_context`.
- Output: a short context block — tenant, `env_key`, app name + `app_key`, current live Revision # (`env_app`), Jira project/issue keys, Figma frames.

## Node 2 — ODC architecture & impact pre-check (read-only)

Before proposing any edit, inspect what the change touches: `context_entities`, `context_screens`, `context_actions`, `context_themes`, `context_roles`, `context_connections`, `app_refs`; for libraries/shared assets, `outsystems-dependency-impact`. Where the app has a deployed revision, `deploy_impact` gives the consumer picture. For a whole-app picture use `outsystems-app-architecture`. Summarise affected elements and risk in ≤ 8 lines.

## Node 3 — Build / edit (server-side)

- From Figma/image/HTML/TSX → `outsystems-design-to-app`. From a text spec → `outsystems-spec-driven-build`. C#/.NET logic → `outsystems-custom-code` (`extlib_*`).
- Edits go through the Mentor flow only: open a session, send the prompt with the app's key in the asset references, poll the run to terminal (delegate the wait to the `outsystems:status-watcher` agent), then read the per-app completion signals (applied? validation errors?).
- Reuse one Mentor session per task; carry the session handle byte-for-byte. Editing does not need confirmation; publishing does (Node 4).

## Node 4 — Human Gate #1: pre-publish confirmation

STOP. Present: app name + `app_key`, what changed, the publish note (≤ 500 chars), and the current live Revision #. Wait for an explicit yes. The same gate applies to creating an app and to uploading/publishing an external library.

After approval: send the publish as its own Mentor turn → poll to terminal → read the publish outcome from the run events (revision, publication key, conflict/merge) → `env_app { env_key, key: app_key }` → confirm live `revision` equals the published revision → report the clickable live URL. If the revisions differ, the change did NOT land: say so.

## Node 5 — Live browser QA, debugging & evidence capture

Follow `references/qa-checklist.md`.
- `chrome-devtools`: `new_page` / `navigate_page` to the live Development URL → `wait_for` → `take_snapshot` → interact (`click`, `fill`, `press_key`).
- Inspect `list_console_messages`, failed network requests, `get_css_styles` (computed CSS vs Figma tokens), layout at desktop/tablet/mobile viewports, WCAG via `a11y-debugging`, LCP via `debug-optimize-lcp`, auth/session via `cookie-debugging`.
- Save PNGs with `take_screenshot` to `./qa-artifacts/<app-or-ticket>/<NN>-<slug>-before.png`.
- Correlate server side: `app_logs`, `app_traces`, `app_health` for the app and time window.
- REST endpoints the screen calls (or the app exposes): test with Postman (`postman:api-testing`).
- For each defect, record: steps, expected (ticket/Figma), actual, evidence, suspected element, severity.

## Node 6 — Structured Jira bug filing

1. De-duplicate first: `searchJiraIssuesUsingJql` (e.g. `project = <KEY> AND issuetype = Bug AND statusCategory != Done AND text ~ "<keywords>"`). If a match exists, propose a comment on it instead of a new issue.
2. Ask which project key to file into if not given or ambiguous.
3. Draft each bug with the **Bug Report Template** in `references/jira-templates.md` (Summary, Issue Type `Bug`, Priority `Highest`/`High`/`Medium`/`Low` per the matrix, ODC metadata, root-cause hypothesis, numbered steps, expected vs actual, log excerpts). Show drafts (rule 7), then `createJiraIssue` / `addOrEditJiraIssueComment`.
4. Screenshots: run `python .claude/skills/odc-dev-qa-ecosystem/scripts/jira_attach.py --check`. If it passes, attach with `--issue <KEY> --file <PNG> [--file <PNG> ...]`. If not, write the local paths into the issue's Evidence section and tell the user which env vars to set.

## Node 7 — Human Gate #2: fix authorisation

Present the bugs (Jira keys, severity), root cause per bug, and the exact proposed ODC change (element, from → to, side-effect risk, how it will be verified). Wait for approval of which fixes to apply.

Exception: if the user's current prompt explicitly authorised end-to-end fixing (e.g. "find all bugs and fix them"), continue to Node 8 without this pause. Gates #1 and #3 still apply.

## Node 8 — Fix execution & re-publish gate

Apply exactly the approved change, nothing extra, in a fresh Mentor session (or the C# library via `outsystems-custom-code`). Check the run's per-app signals. Then pass **Node 4** (confirm → publish → poll → `env_app` revision check). Report before/after of the changed element.

## Node 9 — Post-fix live re-verification

Re-open the live URL in a fresh page (reload, bypassing cache), confirm the new Revision # is live (`env_app`), replay the exact repro steps, then 1–2 close variants (empty/boundary data, other role) and spot-check screens that use the changed element. Require: bug gone, zero new console errors, zero failed requests, no new `app_logs` errors in the window. Save `<NN>-<slug>-after.png`. Result: Pass / Fail. On Fail, stop and return to Node 7.

## Node 10 — Jira resolution & transition

Only after Node 9 passes. Draft the **Resolution Comment Template** (root cause, fix, revision + timestamp, live URL, before/after evidence). Fetch the issue's available transitions and propose the exact target status. After approval (rule 7): `addOrEditJiraIssueComment`, attach after-fix PNGs via `jira_attach.py` if configured, `transitionJiraIssue`, then re-fetch the issue to confirm comment and status.

## Node 11 — Human Gate #3: stage promotion

Run `deploy_impact` (read-only; poll `deploy_impact_status`) for the app and target `env_key`. Present the impact report: source/target env, revision, consumers affected, warnings/blockers. Wait for an explicit yes before `deploy_start` (or `deploy_rollback`). Poll `deploy_status` to terminal; report `deploy_messages` on failure. Libraries/workflows that cannot be impact-analysed still need confirmation; say no analysis is available.

## Final report format

≤ 12 lines: app + `app_key`, `env_key`, revision before → after, Jira keys (created/updated/transitioned), Pass/Fail per bug, evidence folder path, anything left for the user (e.g. promotion, env vars for screenshot upload).
