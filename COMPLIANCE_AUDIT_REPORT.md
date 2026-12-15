# Compliance Audit Report — LightBill

Audit Date: `2026-12-15`  
Baseline Commit: `e0682b139aa2e17497170da893a390cf92cbc502` (backup branch `backup/pre-compliance-audit`)  
Audited Production Deployment: `dpl_6388guwykFnBtoC77GpL6kZGZgiz` (`https://lightbill.vercel.app`)

> **Disclaimer:** This audit reduces preventable technical, licensing, privacy, and platform-policy risks based on verified files and official references. It is **not** formal legal advice and does **not** guarantee immunity from lawsuits, regulatory penalties, cyberattacks, or platform actions. Items marked for manual or legal review require evaluation by the owner or qualified legal counsel.

---

## A. Project Details

- **Project Name:** LightBill
- **Repository:** `https://github.com/VasuRachhadiya/LightBill` (local repo root `c:\Projects\Light_bill\Light_bill`)
- **Programming Languages:** TypeScript, JavaScript, HTML, CSS, Java (`Bill.java` original source preserved untouched)
- **Frontend Framework & Tooling:** React `19.3.1`, React DOM `19.3.1`, Vite `8.4.1`, Tailwind CSS `4.3.5` (`@tailwindcss/vite`), Lucide React `1.88.0`, Fontsource `@fontsource/*` `5.3.1`
- **Architecture:** 100% client-side static single-page web application (no backend API, no database, no server sessions, no authentication)
- **Hosting & Deployment Type:** Vercel (`lightbill` project, Hobby plan, Git-linked continuous deployment from `main` branch)
- **Project Purpose:** Household electricity ("light bill") split calculator translating `Bill.java` (`up_unit`, `old_up_unit`, `used_up_unit`, `total_bill`, `total_unit`, `one_unit_price`, `up_bill`, `down_bill`) into a responsive PC and mobile web interface.

---

## B. External Resource Inventory

- **CDN Providers (Runtime):** Vercel Edge Network (`'self'` first-party HTTPS delivery only).
- **Google Fonts / Font Providers:** **REMOVED (`2026-12-15`)**. External links to `https://fonts.googleapis.com` and `https://fonts.gstatic.com` were replaced with locally bundled, self-hosted Fontsource packages (`@fontsource/space-grotesk@5.3.1`, `@fontsource/plus-jakarta-sans@5.3.1`, `@fontsource/jetbrains-mono@5.3.1`, all `OFL-1.1`).
- **External Scripts:** None. (Inline `<script>` was also extracted to local `/theme-init.js`).
- **APIs / SDKs / Plugins / Analytics / Payments / AI / Maps / Captchas:** None at runtime. (One passive outbound `<a href="https://github.com/VasuRachhadiya/LightBill">` link with `rel="noopener noreferrer"`).

See `CDN_AND_EXTERNAL_SERVICES.md` for full resource table.

---

## C. Cost Inventory

- **Free Services Used:** Vercel Hobby Plan (`$0/mo`), GitHub Free Public Repository (`$0/mo`), npm open-source packages (`$0`).
- **Paid Services:** None (`0`).
- **Usage-Based Billing / Hidden Charges:** None (`0`). No credit-card auto-overage billing applies on Vercel Hobby; deployments/features pause if monthly limits are exceeded.
- **Free-Tier Restrictions:**
  - **Vercel Hobby Plan**: Strictly restricted to **personal, non-commercial use**. Monthly limits include 100 GB Fast Data Transfer, 10 GB Fast Origin Transfer, 1,000,000 Function invocations (0 used), 4 Active CPU-hours (0 used), 5,000 image optimization transformations (0 used), and 100 deployments/day.
  - **GitHub Free Public Repo**: 100 MB/file hard block, 2 GB/push limit, recommended repo size < 1 GB.
- **Recommended Alternatives (If Commercialized):** Upgrade to Vercel Pro or host static `dist/` on a provider permitting commercial static sites.

See `API_AND_COST_INVENTORY.md` for details.

---

## D. Intellectual Property and Licenses

- **Dependency Licenses (106 total in `sbom.cdx.json` / `DEPENDENCY_INVENTORY.md`):**
  - `MIT`: 64 (includes `react`, `react-dom`, `scheduler`, `@types/react`, `csstype`)
  - `Apache-2.0`: 22 (dev/build tooling)
  - `MPL-2.0`: 12 (`lightningcss` + platform binaries, `dev: true` build-time only)
  - `OFL-1.1`: 3 (`@fontsource/space-grotesk`, `@fontsource/plus-jakarta-sans`, `@fontsource/jetbrains-mono`)
  - `ISC`: 2 (includes `lucide-react`, which also bundles Feather-derived `MIT` icons)
  - `0BSD`: 1 (dev/build)
  - `BSD-3-Clause`: 1 (dev/build)
  - `BlueOak-1.0.0`: 1 (`graceful-fs`, dev/build)
  - **GPL / AGPL / LGPL / Proprietary Runtime Dependencies:** **0 detected**.
- **Asset Ownership:** `public/favicon.svg`, procedural canvas grid, SVG diagrams, and `Bill.java` are project-authored; Lucide/Feather icons and OFL-1.1 fonts are properly attributed in `NOTICE` and `ASSET_PROVENANCE.md`.
- **Attribution Requirements:** Preserved in `NOTICE` and `THIRD_PARTY_LICENSES.md` (including React MIT, Lucide ISC, Feather MIT, and Space Grotesk / Plus Jakarta Sans / JetBrains Mono OFL-1.1 notices).
- **Unknown Licensing / Copyright Concerns:**
  - Root repository lacks an explicit `LICENSE` file (`MR-01` — default "all rights reserved" applies until owner adds a license).
  - Outbound GitHub icon uses GitHub mark solely as a link to `github.com/VasuRachhadiya/LightBill` (`MR-05`).

---

## E. Security Assessment

- **Vulnerabilities Addressed:**
  - Missing HTTP security headers (`CSP`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `COOP`, `CORP`, `HSTS`).
  - Inline `<script>` blocking strict `script-src 'self'`.
  - Unvalidated `localStorage` JSON deserialization (`Array.isArray` only).
  - Outbound `target="_blank"` missing explicit `noopener`.
- **Implemented Protections:** `vercel.json` strict CSP & security headers, externalized `/theme-init.js`, `parseSavedHistoryJson` strict schema validator (`src/lib/storageValidation.ts`), `rel="noopener noreferrer"`.
- **Remaining Risks:** `style-src-attr 'unsafe-inline'` for React dynamic width bar styles; cleartext local `localStorage` on shared devices; ongoing dependency maintenance.
- **Test Evidence:**
  - `npm test` (`node --test src/lib/billCalculator.test.ts`): **PASSED** (7/7 tests pass).
  - `npm run build` (`tsc --noEmit && vite build`): **PASSED** (built clean; 0 Google Fonts references in `dist/`).
  - `npm audit`: **PASSED** (0 vulnerabilities across all dependencies).
  - Static security pattern scan (`dangerouslySetInnerHTML`, `eval(`, `innerHTML`, `document.write`, secrets): **PASSED** (0 unsafe sinks or secrets).
  - Live HTTP security header verification on `https://lightbill.vercel.app`: **PASSED** (`200 OK`, all CSP and hardening headers present).
  - Interactive headless browser / mobile device & assistive-tech testing: **BLOCKED** (local Chrome `DevToolsActivePort` unavailable; flagged in `MANUAL_REVIEW_REQUIRED.md`).

See `SECURITY_AUDIT_REPORT.md` for full evidence.

---

## F. Legal and Regulatory Assessment

- **Potentially Applicable Indian Laws:**
  - *Digital Personal Data Protection Act, 2023* & *DPDP Rules, 2025* (notified Nov 13, 2025; phased enforcement Nov 13, 2025, Nov 13, 2026, and May 13, 2027): Individual personal/domestic data processing is exempt under Section 3(c)(ii). LightBill collects no user accounts or backend personal data; commercial deployment or server-side personal data collection would require formal DPDP compliance review ahead of May 13, 2027.
  - *Information Technology Act, 2000* (Section 43A/SPDI Rules transitioning out under DPDP Section 44(2)): No SPDI/passwords collected; general anti-unauthorized-access provisions apply.
  - *CERT-In Directions (April 28, 2022)*: Primarily targets intermediaries, body corporates, and service providers; flagged for legal review only if operated commercially by a body corporate.
  - *Copyright Act, 1957* & *Trade Marks Act, 1999*: Third-party OSS/OFL-1.1 attributions fulfilled; repository `LICENSE` (`MR-01`) and GitHub brand mark check (`MR-05`) flagged.
- **Potentially Applicable International Laws:**
  - *GDPR / UK GDPR / CCPA-CPRA*: Eliminated external Google Fonts third-party IP leakage. Vercel static edge delivery still processes network request metadata (IP/User-Agent) as hosting infrastructure. No cookies/analytics/targeted advertising used.
  - *COPPA / ePrivacy / EU AI Act / DSA*: Not triggered by current personal client-side architecture.
- **Hosting-Provider Requirements:** Vercel Hobby permits **personal, non-commercial use only** (`MR-02`). Vercel DPA applies to Pro/Enterprise tiers.
- **Privacy Requirements:** In-app **Privacy & Local Storage Notice** modal with one-click data clear added; `PRIVACY_POLICY_DRAFT.md`, `DATA_FLOW_MAP.md`, `DATA_RETENTION_POLICY.md`, `THIRD_PARTY_PROCESSORS.md`, `PRIVACY_COMPLIANCE_NOTES.md` created.

---

## G. Changes Implemented

- **Files Changed:** `index.html`, `package.json`, `package-lock.json`, `src/main.tsx`, `src/App.tsx`, `src/lib/billCalculator.test.ts`
- **Files Added (Code & Config):** `public/theme-init.js`, `src/lib/storageValidation.ts`, `vercel.json`
- **Files Added (Compliance & Documentation):** `sbom.cdx.json`, `NOTICE`, `THIRD_PARTY_LICENSES.md`, `ASSET_PROVENANCE.md`, `DEPENDENCY_INVENTORY.md`, `CDN_AND_EXTERNAL_SERVICES.md`, `API_AND_COST_INVENTORY.md`, `DATA_FLOW_MAP.md`, `DATA_RETENTION_POLICY.md`, `THIRD_PARTY_PROCESSORS.md`, `PRIVACY_COMPLIANCE_NOTES.md`, `PRIVACY_POLICY_DRAFT.md`, `SECURITY_POLICY.md`, `INCIDENT_RESPONSE_PLAN.md`, `REMEDIATION_CHANGELOG.md`, `MANUAL_REVIEW_REQUIRED.md`, `SECURITY_AUDIT_REPORT.md`, `COMPLIANCE_AUDIT_REPORT.md`
- **Dependencies Added:** `@fontsource/space-grotesk@5.3.1`, `@fontsource/plus-jakarta-sans@5.3.1`, `@fontsource/jetbrains-mono@5.3.1` (`OFL-1.1`, `$0`)
- **Services Replaced:** Runtime Google Fonts CDN (`fonts.googleapis.com` / `fonts.gstatic.com`) replaced with local self-hosted fonts
- **Features Preserved:** 100% of `Bill.java` math, all exact value/variable names, responsive mobile & desktop layout, canvas/SVG graphic effects, themes, print slip, copy summary, and local history
- **Tests Completed:** Unit tests (7/7 `PASSED`), TypeScript + Vite build (`PASSED`), `npm audit` (`PASSED`), static secret/XSS scan (`PASSED`), live HTTP header check (`PASSED`), local headless Chrome browser check (`BLOCKED`)

---

## H. Outstanding Issues

| Severity | Finding | Why It Matters | Recommended Solution | Review Needed |
| --- | --- | --- | --- | --- |
| **MEDIUM** | Missing root `LICENSE` file (`MR-01`) | Public GitHub repos without a license default to all-rights-reserved, creating reuse uncertainty | Choose and add an explicit license (`MIT` or `Apache-2.0`) if open-source reuse is desired | Developer / Owner |
| **MEDIUM** | Vercel Hobby non-commercial restriction (`MR-02`) | Hobby plan prohibits commercial, client, business, or monetized use | Keep strictly personal/non-commercial, or upgrade to Vercel Pro / switch host before commercial use | Owner / Legal |
| **MEDIUM** | Interactive browser & WCAG 2.2 manual verification pending (`MR-04`) | Local Chrome DevTools was unavailable (`BLOCKED`), and WCAG 2.2 requires manual screen-reader/keyboard testing | Test live URL across desktop and mobile browsers, keyboard focus, and assistive tech | Developer / QA |
| **LOW** | Policy placeholders in `PRIVACY_POLICY_DRAFT.md`, `SECURITY_POLICY.md`, `INCIDENT_RESPONSE_PLAN.md` (`MR-03`) | Owner legal name and contact email cannot be fabricated | Fill `[OWNER / CONTACT]` fields if publishing formally | Owner |
| **LOW** | `style-src-attr 'unsafe-inline'` in CSP | Allows inline `style="..."` attributes for progress bar widths (while blocking `<style>` tags) | Acceptable low risk; optionally replace width styles with quantized CSS classes later | Developer |
| **LOW** | GitHub icon mark usage (`MR-05`) | Brand marks are governed by trademark usage guidelines | Confirm icon usage adheres to GitHub Logos guidelines | Owner / Legal |
| **INFORMATIONAL** | Floating-point precision vs utility company billing (`MR-06`) | Utility invoices may round differently than raw `Bill.java` IEEE-754 double precision | Preserved intentionally per user requirement; keep verification disclaimer visible | Owner |

---

## I. Final Assessment (Per Category — No Blanket Compliance Claim)

| Audit Area | Assessment Status | Summary |
| --- | --- | --- |
| Exact `Bill.java` Logic & Value Names Preserved | **COMPLIANT WITH CHECKED REQUIREMENT** | Verified 7/7 unit tests pass; `Bill.java` untouched |
| External CDN / Runtime Font Privacy | **COMPLIANT WITH CHECKED REQUIREMENT** | Google Fonts CDN removed; OFL-1.1 fonts self-hosted; `dist/` verified clean |
| Cost & Paid API Audit (Zero-Cost Architecture) | **COMPLIANT WITH CHECKED REQUIREMENT** | Zero paid APIs, zero usage-based billing, `$0` static architecture |
| Third-Party OSS Dependency Licenses & Attribution | **COMPLIANT WITH CHECKED REQUIREMENT** | 106/106 dependencies inventoried in SBOM; zero GPL/AGPL; `NOTICE` & license docs added |
| Repository Root Software License (`LICENSE`) | **POTENTIAL RISK** | Root `LICENSE` missing; owner must choose license (`MR-01`) |
| Hosting Platform Terms (Vercel Hobby) | **POTENTIAL RISK** | Compliant only while project remains strictly personal/non-commercial (`MR-02`) |
| Client-Side Security Headers & Storage Validation | **COMPLIANT WITH CHECKED REQUIREMENT** | Strict CSP + hardening headers verified live (`200 OK`); `localStorage` schema validated |
| Interactive Browser & WCAG 2.2 Verification | **NOT VERIFIED** | Local headless Chrome DevTools `BLOCKED`; requires manual desktop/mobile/screen-reader testing (`MR-04`) |
| Server / Backend / Database / AI Compliance | **NOT APPLICABLE** | No backend, database, authentication, or AI services exist in LightBill |
