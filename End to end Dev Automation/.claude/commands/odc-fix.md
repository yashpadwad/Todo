---
description: Fix a Jira bug in an ODC app — reproduce in Chrome, diagnose in ODC, confirm & apply fix, confirm & publish, re-verify live, then update and close Jira
argument-hint: <JIRA-KEY or JQL/project to pick from> [app name or app_key]
---

Load the `outsystems` skill and the project skill `odc-dev-qa-ecosystem`, then run nodes 1 → 2 → 5 → 7 → 8 → 9 → 10 for: $ARGUMENTS

1. **Pick the bug (Node 1):** if a key was given, `getJiraIssue`; otherwise list open bugs via JQL (key, title, priority, one line each) and let the user pick. Read description, repro steps, expected vs actual, attachments, comments. Pull any linked Figma frame. Resolve `env_key`, `app_key`, live Revision #. Summarise the bug in 3–5 lines.
2. **Reproduce (Node 5):** open the live URL in `chrome-devtools`, follow the steps exactly (the user signs in in the browser window), capture `before` PNG, console, network and `app_logs`/`app_traces`.
   - Not reproducible → draft the Not-Reproducible comment from `references/jira-templates.md`, show it, post only after approval, and STOP. No edits.
3. **Diagnose (Node 2):** inspect the involved screen/actions/entities with the context lookups (Mentor only if context cannot answer). Identify root cause at the level of widget, client action, server action, aggregate, data model or integration.
4. **Gate #2 (Node 7):** present root cause, the exact change (element, from → to), side-effect risk, and how it will be verified. STOP for approval unless this prompt explicitly authorised auto-fixing.
5. **Fix (Node 8):** apply exactly the approved change in a Mentor session (or C# library), check the run's per-app signals, then **Gate #1 (Node 4)**: confirm publish → publish → poll → `env_app` revision check → live URL.
6. **Re-verify (Node 9):** fresh page, replay repro steps plus 1–2 close variants, zero console/network/`app_logs` errors, `after` PNG. Fail → draft the Verification-Failed comment, stop, and report.
7. **Close out (Node 10):** draft the Resolution Comment, fetch available transitions, propose the exact target status, and after approval post the comment, attach after-fix PNGs (`jira_attach.py` if configured), transition, and re-fetch to confirm.

Do not promote to other stages; mention Node 11 / Gate #3 if the user wants that next. Final reply ≤ 10 lines: key + title, reproduced y/n, root cause, change, revision before → after, verification result, Jira status.
