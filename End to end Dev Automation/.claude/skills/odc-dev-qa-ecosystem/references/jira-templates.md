# Jira templates (tenant-agnostic)

Write in Markdown (the Atlassian MCP converts it). Fill every `<placeholder>` at runtime from tool results. Never paste credentials, tokens, personal data, customer or company names into these. Mask test data (e.g. `user+test01@example.com`, `Customer A`). Delete sections that do not apply rather than leaving placeholders.

---

## 1. Bug Report Template

**Summary (title convention):** `[<AppName>][<Screen or Area>] <Concise symptom> (<Viewport if layout-specific>)`
Example: `[Orders][Order Detail] Save button stays disabled after valid input (Mobile 390px)`

**Issue Type:** `Bug`

**Priority matrix:**

| Priority | Use when |
|---|---|
| Highest | App/screen unusable, data loss or corruption, security/auth exposure, no workaround |
| High | Core flow broken or wrong results for most users; workaround is hard |
| Medium | Feature partly broken, wrong validation, notable UI/Figma deviation, a11y violation (WCAG A/AA) with workaround |
| Low | Cosmetic, minor spacing/copy issues, edge case with easy workaround |

**Description:**

~~~markdown
### ODC Environment
- Tenant: <tenant_hostname>
- Environment: <env name> (env_key: <env_key>)
- App: <AppName> (app_key: <app_key>)
- Revision: #<revision>
- Live URL: <live_url>
- Browser / Viewport: Chrome <version> / <width>x<height>
- Role / test user type: <role> (no credentials)
- Observed at: <YYYY-MM-DD HH:mm UTC>

### Root Cause Hypothesis
<1-2 sentences: suspected element (screen/widget, client action, server action, aggregate, entity, integration) and evidence>

### Steps to Reproduce
1. <step>
1. <step>
1. <step>

### Expected Behavior
<per acceptance criteria / Figma frame <frame name or node id>>

### Actual Behavior
<what happens>

### Evidence
**Console:**
```
<trimmed console errors>
```
**Network:**
```
<METHOD> <path only, no query secrets> -> <status> (<duration> ms)
<response excerpt, redacted>
```
**ODC logs / traces (app_logs, app_traces):**
```
<timestamp> <level> <module/action>: <message excerpt>
```
**Screenshots:**
- <attached file name>  — or —  local: qa-artifacts/<app-or-ticket>/<file>.png (not uploaded)

### Design Reference
<Figma frame name / node id, if applicable>
~~~

**Labels (optional):** `odc`, `qa-automation`, `<area>`

---

## 2. Resolution Comment Template

~~~markdown
### Resolution Report — <ISSUE-KEY>

**Root Cause:** <1-2 sentences>

**Fix Applied:**
- <Element type> <Element name>: changed <from> to <to>
- Delivered via: Mentor session / External library <name> (no manual hotfix)

**Published Revision:** #<new_revision> (previous #<old_revision>) at <YYYY-MM-DD HH:mm UTC>
**Environment:** <env name> (env_key: <env_key>) — app_key: <app_key>
**Live Runtime URL:** <live_url>

**Validation Evidence:**
| Check | Before | After |
|---|---|---|
| Original repro steps | Fails: <symptom> | Passes |
| <Variant check> | <result> | Passes |
| Console errors | <n> | 0 |
| Failed network requests | <n> | 0 |
| ODC app_logs errors (window) | <n> | 0 |
| Screenshot | <before file> | <after file> |

**Side effects:** None found in <screens/actions spot-checked>  — or —  <list>
**Status:** Fixed and verified in <env name>. <Follow-up, e.g. "Pending promotion to <stage>", or remove this line>
~~~

---

## 3. Not-Reproducible Comment Template

~~~markdown
### Update — <ISSUE-KEY>

Followed the ticket's steps in <env name> (revision #<revision>) on <YYYY-MM-DD> and could not reproduce.

**What was tried:**
- <steps, role, masked test data, viewport>

**What differed from the ticket:** <data / role / browser / revision>

**Please share:**
- <specific data shape, account type, time of occurrence, screenshot>

**Status:** Not reproducible with current information. No changes made.
~~~

---

## 4. Verification-Failed Comment Template

~~~markdown
### Verification failed — <ISSUE-KEY>

Re-tested in <env name>, revision #<revision>, on <YYYY-MM-DD>.
**Still failing:** <step / variant and observed result>
**Evidence:** <screenshot name / log excerpt>
**Recommendation:** Keep open; fix requires further work.
~~~
