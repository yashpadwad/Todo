---
description: Build or extend an ODC app from Figma or a written spec — impact check, Mentor build, confirm & publish, live Chrome verification
argument-hint: <Figma URL | spec file path | description> [target app name or app_key | "new app"]
---

Load the `outsystems` skill and the project skill `odc-dev-qa-ecosystem`, then run nodes 1 → 2 → 3 → 4 → 5 for: $ARGUMENTS

1. **Intake (Node 1):** resolve tenant, Development `env_key`, and the target `app_key` (or confirm a new app is wanted, with its name and portfolio). For a Figma URL: `create_session`, then frames, screenshots and tokens (`get_variable_defs`). For a spec file: read it and list screens, roles, entities.
2. **Impact pre-check (Node 2, existing app only):** context lookups for entities, screens, actions, themes, roles, connections, plus `app_refs`; flag conflicts with existing elements.
3. **Build (Node 3):** Figma/image/HTML/TSX → `outsystems-design-to-app`; text spec → `outsystems-spec-driven-build`; C# logic → `outsystems-custom-code`. Follow those skills' own batching, and publish the data model before screens as they require.
4. **Gate #1 (Node 4):** before every publish, app creation or external-library publish, show what will be published and wait for a yes. Then publish, poll to terminal, confirm the live revision with `env_app`, and report the live URL.
5. **Verify (Node 5):** open the live URL in `chrome-devtools`, run the functional, console, network, Figma-parity, responsive and a11y sections of `.claude/skills/odc-dev-qa-ecosystem/references/qa-checklist.md`, save PNGs to `./qa-artifacts/<app>/`, and check `app_logs`.

Do not file Jira issues unless asked; list the deviations found and offer `/odc-qa` or `/odc-fix`. Never deploy to other stages from this command.
