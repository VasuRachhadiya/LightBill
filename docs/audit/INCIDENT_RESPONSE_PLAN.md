# Incident Response Plan

Document date: `2026-12-15`

Because LightBill runs strictly as a static client-side site on Vercel with no backend database, user accounts, or API keys, the primary incident scenarios are supply-chain dependency compromise, unauthorized GitHub/Vercel account access, or static asset defacement.

## 1. Incident Roles

- **Project Owner / Responder**: `[OWNER NAME & CONTACT — TO BE FILLED]`
- **Hosting Provider**: Vercel Inc. (Dashboard & Deployment Rollback)
- **Source Repository**: GitHub (`VasuRachhadiya/LightBill`)

## 2. Containment & Recovery Steps

1. **Immediate Rollback on Vercel**:
   - In the Vercel Dashboard (`lightbill` project) or via `vercel rollback`, immediately promote the last verified clean deployment (such as `backup/pre-compliance-audit` commit `e0682b1` or subsequent verified commit).
2. **Account & Access Containment**:
   - Rotate GitHub and Vercel passwords/tokens if unauthorized commits or deployments are suspected; verify MFA (observed enabled on Vercel account) and review GitHub repository audit/commit history.
3. **Dependency / Supply-Chain Triage**:
   - Run `npm audit`, inspect `package-lock.json` diff against `sbom.cdx.json`, remove or pin compromised packages, and rebuild cleanly (`npm test && npm run build`).
4. **End-User Impact Check**:
   - LightBill stores no server-side personal data. If malicious client-side code were ever served, inspect whether `localStorage` data or browser redirects were affected and issue a clear notice on the site/repository.

## 3. Regulatory Reporting Assessment (Owner Legal Check)

- **India (CERT-In Directions, 2022 / DPDP Act, 2023)**: Currently, LightBill is a personal, non-commercial static calculator (`DPDP Act Section 3(c)(ii)` personal/domestic exemption context). If operated commercially by a body corporate or Data Fiduciary in India, verify statutory 6-hour CERT-In reporting and DPDP breach notification duties with legal counsel.
- **GDPR / International**: Not triggered unless operating as a controller/processor processing EU/UK personal data; consult counsel if scope expands.
