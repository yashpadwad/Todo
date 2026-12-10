# ODC Live QA Checklist

Run against the live Development URL from `env_app`. Mark each item ✅ pass / ❌ fail (file a bug) / ➖ n/a. Save evidence to `./qa-artifacts/<app-or-ticket>/`.

## 0. Preconditions
- [ ] `env_app` live revision recorded (Revision # and `app_key`)
- [ ] Fresh page opened (`new_page`), cache bypassed on reload
- [ ] Sign-in done by the user in the browser window (no credentials handled by Claude)
- [ ] Test role(s) and masked test data noted

## 1. Functional paths
- [ ] Each screen in scope loads without error (`wait_for` key text, `take_snapshot`)
- [ ] Happy path of each acceptance criterion completes
- [ ] Form validation: required fields, formats, boundaries, empty and max-length values
- [ ] Create / read / update / delete reflect correctly after reload
- [ ] Navigation, back button, deep links, empty states, error states
- [ ] Role-based access: restricted screens/actions blocked for other roles

## 2. Console exceptions
- [ ] `list_console_messages`: zero errors; warnings reviewed
- [ ] No uncaught promise rejections or OutSystems client-side exceptions

## 3. Network / REST API status
- [ ] No 4xx/5xx on screen load or actions (list network requests)
- [ ] Server-action/REST latency reasonable (note any > 2 s)
- [ ] No secrets/PII visible in URLs or responses
- [ ] Postman (`postman:api-testing`): exposed/consumed REST endpoints return expected status, schema and error bodies (401/403/404/422 paths)

## 4. CSS, responsive & Figma parity
- [ ] `get_css_styles` on key elements: colours, fonts, spacing match Figma tokens (`get_variable_defs`)
- [ ] Layout at desktop (1440), tablet (768), mobile (390): no overflow, clipping or overlap
- [ ] Side-by-side with Figma `get_screenshot`: text, states (hover/focus/disabled), icons, alignment
- [ ] Theme usage consistent (`context_themes`), no inline one-off styles where a theme class exists

## 5. WCAG accessibility (`a11y-debugging`)
- [ ] Semantic structure: headings order, landmarks, lists
- [ ] Every input has an accessible name; images have alt text
- [ ] Keyboard: tab order logical, focus visible, no traps, Enter/Space activate controls
- [ ] Colour contrast ≥ 4.5:1 (text), ≥ 3:1 (large text / UI)
- [ ] Tap targets ≥ 24×24 CSS px (44×44 preferred on mobile)
- [ ] Error messages announced and associated with fields

## 6. Performance (`debug-optimize-lcp`)
- [ ] LCP ≤ 2.5 s on main screens; note LCP element and breakdown
- [ ] No layout shift from late-loading content (CLS)
- [ ] Optional: `lighthouse_audit` scores recorded

## 7. Session & cookies (`cookie-debugging`, when auth issues appear)
- [ ] No unexpected 401/403 or redirect loops
- [ ] Cookie flags sane (Secure, SameSite); session expiry behaves

## 8. ODC telemetry
- [ ] `app_health`: app healthy in the environment
- [ ] `app_logs` for the test window: zero new errors; warnings reviewed
- [ ] `app_traces`: slow or failing server actions / integrations identified
- [ ] Each browser-side failure correlated with a server log/trace entry (or noted as client-only)

## 9. Evidence
- [ ] Screenshots: `<NN>-<slug>-before.png` / `<NN>-<slug>-after.png`
- [ ] Console/network/log excerpts trimmed and redacted for Jira
