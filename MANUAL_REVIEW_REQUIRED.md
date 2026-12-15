# Manual Review Required

Items from the compliance, legal, accessibility, and browser verification audit that require human, legal, or manual device review.

| ID | Category | Severity | Item Requiring Manual / Legal Review | Why Automated Checks Cannot Complete It |
| --- | --- | --- | --- | --- |
| `MR-01` | Open Source Licensing | MEDIUM | Add an explicit root `LICENSE` file (e.g., `MIT` or `Apache-2.0`) if public reuse is intended | Only the copyright owner (`VasuRachhadiya`) can grant a software license for `Bill.java` and project source code |
| `MR-02` | Hosting Policy (`Vercel Hobby`) | MEDIUM | Confirm intended usage remains strictly **personal / non-commercial** | Vercel Hobby ToS prohibits commercial, client, business, or monetized use; upgrade to Pro or switch hosts if commercialized |
| `MR-03` | Legal Policy Placeholders | LOW | Review and fill `[OWNER / OPERATOR LEGAL NAME]` & `[CONTACT EMAIL ADDRESS]` in `PRIVACY_POLICY_DRAFT.md`, `SECURITY_POLICY.md`, and `INCIDENT_RESPONSE_PLAN.md` | Legal owner identity and contact email cannot be invented |
| `MR-04` | Browser & Mobile E2E / WCAG 2.2 Verification | MEDIUM | Manually test `https://lightbill.vercel.app` across real desktop Chrome/Firefox/Safari and mobile iOS/Android browsers, including keyboard-only navigation, screen reader (`NVDA`/`VoiceOver`), and zoom (`200%`) | Local headless Chrome DevTools (`DevToolsActivePort`) was unavailable during this environment session (`BLOCKED`), and formal WCAG 2.2 conformance requires manual assistive-tech testing |
| `MR-05` | GitHub Brand Mark Usage | LOW | Verify GitHub Octocat icon usage in `src/App.tsx` aligns with GitHub Logos and Usage Guidelines | Trademark compliance guidelines depend on final visual placement/wording review |
| `MR-06` | Utility Billing Disclaimer | INFORMATIONAL | Confirm household/user expectations regarding floating-point precision vs utility company rounding rules | LightBill preserves exact `Bill.java` math; final payment reconciliation remains the user's responsibility |
