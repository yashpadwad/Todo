---
description: Live Chrome QA of an ODC app — find bugs, correlate ODC logs, capture screenshots, file Jira bugs; pauses at Gate #2 before any fix
argument-hint: <app name or app_key> [Jira project key] [Figma URL] [focus area]
---

Load the `outsystems` skill and the project skill `odc-dev-qa-ecosystem`, then run its nodes 1, 2, 5, 6 and 7 for: $ARGUMENTS

1. **Node 1 — Intake:** resolve tenant, Development `env_key`, `app_key` and live Revision # (`env_app`). Resolve the Jira `cloudId`; if no project key was given, ask which one to file into. Pull Figma frames/tokens if a URL was given.
2. **Node 2 — Read-only context:** `context_screens`, `context_actions`, `context_entities`, `context_roles` for the app, to know what to exercise.
3. **Node 5 — Live QA:** work through `.claude/skills/odc-dev-qa-ecosystem/references/qa-checklist.md` in `chrome-devtools` on the live URL (sign-in done by the user in the browser window). Use `a11y-debugging` and `debug-optimize-lcp` for sections 5–6. Save PNGs to `./qa-artifacts/<app>/`. Correlate with `app_logs`, `app_traces`, `app_health`. Test REST endpoints with Postman where relevant.
4. **Node 6 — Jira:** de-duplicate with JQL, draft each bug with the Bug Report Template, show all drafts in one list and file after approval (or straight away if this prompt explicitly said to file). Attach screenshots via `jira_attach.py` when `--check` passes; otherwise put the local paths in the Evidence section.
5. **Node 7 — Gate #2:** present a table (Jira key, summary, priority, root-cause hypothesis, proposed ODC fix) and STOP. Do not edit, publish or deploy. Suggest `/odc-fix <KEY>` for the approved bugs.

Report the checklist result summary (pass/fail counts per section) and the evidence folder path.
