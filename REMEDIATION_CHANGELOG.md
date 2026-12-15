# Remediation Changelog

All remediations applied while preserving 100% of `Bill.java` calculation logic, exact variable/display names, and responsive PC + mobile UI/graphic effects.

- **Baseline Commit Recorded**: `e0682b139aa2e17497170da893a390cf92cbc502` (saved to Git branch `backup/pre-compliance-audit`).

---

## Change 1 — Eliminate External Google Fonts CDN & Bundle Self-Hosted OFL-1.1 Fonts
- **Problem**: `index.html` loaded `Space Grotesk`, `Plus Jakarta Sans`, and `JetBrains Mono` from `https://fonts.googleapis.com` and `https://fonts.gstatic.com` at runtime.
- **Affected Files**: `index.html`, `package.json`, `package-lock.json`, `src/main.tsx`.
- **Risk**: Visitor IP addresses and HTTP request metadata were transmitted externally to Google LLC on every page load without prior notice; created third-party availability dependency and relaxed `style-src`/`font-src` CSP.
- **Proposed Fix**: Replace external Google Fonts links with self-hosted Fontsource packages (`@fontsource/space-grotesk@5.3.1`, `@fontsource/plus-jakarta-sans@5.3.1`, `@fontsource/jetbrains-mono@5.3.1`, all licensed under `OFL-1.1`).
- **Actual Implementation**: Installed pinned `5.3.1` packages, imported required weights (`400`, `500`, `600`, `700`) in `src/main.tsx`, and removed `fonts.googleapis.com` / `fonts.gstatic.com` tags from `index.html`. Preserved attribution in `NOTICE`.
- **Test Results**: `npm test` (7/7 PASSED), `npm run build` (PASSED — 0 matches for `fonts.googleapis.com` / `fonts.gstatic.com` in `dist/`), `npm audit` (0 vulnerabilities).
- **Remaining Limitations**: Font `.woff2`/`.woff` files are served statically from the same origin (`dist/assets/`), modestly increasing total static asset files served on first load while keeping gzip JS at ~85.47 kB.

## Change 2 — Remove Inline `<script>` and Enforce Strict Security Headers (`CSP` + Defense-in-Depth)
- **Problem**: `index.html` contained an inline theme-initialization `<script>` block, and no `vercel.json` HTTP security headers (`Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, `Permissions-Policy`, `Referrer-Policy`) were configured.
- **Affected Files**: `index.html`, `public/theme-init.js` (new), `vercel.json` (new).
- **Risk**: Absence of explicit `Content-Security-Policy` and framing/MIME-sniffing headers leaves browsers without defense-in-depth protections against unexpected script injection or clickjacking; inline script blocks enforcing strict `script-src 'self'`.
- **Proposed Fix**: Move theme bootstrapper to `public/theme-init.js` and add `vercel.json` response headers for `/(.*)`.
- **Actual Implementation**: Created `public/theme-init.js`, updated `index.html` to load `<script src="/theme-init.js"></script>`, and configured `vercel.json` with `Content-Security-Policy` (`default-src 'self'; script-src 'self'; style-src 'self'; style-src-attr 'unsafe-inline'; font-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests`) plus `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy`, and `Strict-Transport-Security`.
- **Test Results**: Local build PASSED; live Vercel header verification executed after deployment (see `SECURITY_AUDIT_REPORT.md`).
- **Remaining Limitations**: `style-src-attr 'unsafe-inline'` is retained solely for dynamic percentage width styles on React progress bar `<div>` elements; `<style>` tags remain blocked (`style-src 'self'`).

## Change 3 — Harden `localStorage` Deserialization, Outbound Links, Accessibility & Privacy Transparency
- **Problem**: `src/App.tsx` deserialized `localStorage['lightbill:history:v1']` with only `Array.isArray(parsed)` check, used `rel="noreferrer"` without explicit `noopener`, lacked a skip-to-content keyboard link, and had no in-app privacy/local-storage notice or one-click full local-data clear.
- **Affected Files**: `src/lib/storageValidation.ts` (new), `src/lib/billCalculator.test.ts`, `src/App.tsx`.
- **Risk**: Corrupted or malformed `localStorage` payloads could produce `NaN` or runtime exceptions; users lacked clear in-app disclosure of local storage behavior.
- **Proposed Fix**: Add strict runtime validation (`parseSavedHistoryJson`) with unit tests, `rel="noopener noreferrer"`, skip-to-content link, and accessible **Privacy & Local Storage Notice** modal with a **Clear All Local Data** button.
- **Actual Implementation**: Implemented `parseSavedHistoryJson` validating finite numeric fields, non-zero `total_unit`, valid ISO timestamps, and max 20 items; added unit test coverage (`7/7` tests pass); added `Privacy & Local Data` modal and skip link in `src/App.tsx`.
- **Test Results**: `npm test` (7/7 PASSED), `npm run build` (PASSED).
- **Remaining Limitations**: Interactive browser testing of the modal/skip-link requires manual or Chrome DevTools verification (see `MANUAL_REVIEW_REQUIRED.md`).

## Change 4 — Licensing, Provenance, SBOM & Compliance Documentation
- **Problem**: Repository lacked `NOTICE`, `THIRD_PARTY_LICENSES.md`, `DEPENDENCY_INVENTORY.md`, `ASSET_PROVENANCE.md`, CycloneDX SBOM, security policy, incident plan, and privacy/compliance documentation.
- **Affected Files**: `sbom.cdx.json`, `NOTICE`, `THIRD_PARTY_LICENSES.md`, `DEPENDENCY_INVENTORY.md`, `ASSET_PROVENANCE.md`, `CDN_AND_EXTERNAL_SERVICES.md`, `API_AND_COST_INVENTORY.md`, `DATA_FLOW_MAP.md`, `DATA_RETENTION_POLICY.md`, `THIRD_PARTY_PROCESSORS.md`, `PRIVACY_COMPLIANCE_NOTES.md`, `PRIVACY_POLICY_DRAFT.md`, `SECURITY_POLICY.md`, `INCIDENT_RESPONSE_PLAN.md`, `MANUAL_REVIEW_REQUIRED.md`, `REMEDIATION_CHANGELOG.md`, `SECURITY_AUDIT_REPORT.md`, `COMPLIANCE_AUDIT_REPORT.md`.
- **Risk**: Missing third-party attribution (specifically React MIT, Lucide ISC, Feather MIT, and Fontsource OFL-1.1 notices) creates avoidable open-source license non-compliance.
- **Actual Implementation**: Generated deterministic CycloneDX 1.5 SBOM (`106` components) and complete attribution/compliance artifacts without modifying `Bill.java` math or value names.
- **Remaining Limitations**: Root repository `LICENSE` file remains absent pending repository owner decision (`MR-01`).
