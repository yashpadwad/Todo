<!-- odc-dev-qa-ecosystem:start -->
## ODC Co-Development & QA Ecosystem

- For any OutSystems ODC, Figma-to-ODC, Chrome DevTools QA or Jira bug workflow, load the `outsystems` skill **and** the project skill `odc-dev-qa-ecosystem` (`.claude/skills/odc-dev-qa-ecosystem/SKILL.md`) and follow its 11-node cycle. Shortcuts: `/odc-build`, `/odc-qa`, `/odc-fix`.
- **Human approval gates — never skip:**
  1. Before publishing OML, creating an app, or uploading/publishing an external library (Gate #1).
  2. Before applying any fix the user did not explicitly request in the current prompt (Gate #2).
  3. Before `deploy_start` or `deploy_rollback`; run `deploy_impact` first and show it (Gate #3).
- Draft Jira issues, comments and transitions and show them before writing, unless the current prompt explicitly authorised it. Close a ticket only after live re-verification passes.
- Save QA screenshots under `./qa-artifacts/<app-or-ticket>/`. Track bugs with the `atlassian` MCP using `.claude/skills/odc-dev-qa-ecosystem/references/jira-templates.md`; attach PNGs with `python .claude/skills/odc-dev-qa-ecosystem/scripts/jira_attach.py` when `JIRA_BASE_URL`, `JIRA_EMAIL`, `JIRA_API_TOKEN` are set (`--check` first).
- Resolve tenant, `env_key`, `app_key`, Jira site and project dynamically; never hardcode them or any secret in project files. Always report canonical IDs (`app_key`, `env_key`, Jira key, Revision #) with names.
- Never ask for or handle app passwords in chat; the user signs in in the Chrome window.
<!-- odc-dev-qa-ecosystem:end -->
