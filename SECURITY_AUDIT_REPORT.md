# Security Audit Report

Audit date: `2026-12-15`  
Target: **LightBill** (`https://lightbill.vercel.app`, `VasuRachhadiya/LightBill`)  
Reference Standards: OWASP Application Security Verification Standard (ASVS), OWASP Web Security Testing Guide (WSTG)

> Note: No software audit guarantees 100% security or complete immunity from attacks. This report documents verified checks, implemented controls, remaining risks, and untested surfaces.

---

## 1. Architecture & Attack Surface Summary

LightBill is a pure client-side static single-page application (React 19 + TypeScript + Vite 8 + Tailwind CSS v4) with:
- **Zero backend endpoints / APIs**
- **Zero authentication / session cookies / user accounts**
- **Zero database / SQL / NoSQL queries**
- **Zero file uploads / server-side rendering**
- **Zero external runtime scripts or font CDNs** (post-remediation)

Because there is no server-side execution or database, server-side classes such as SQL injection, SSRF, IDOR/BOLA, broken server access control, and CSRF on state-changing API endpoints are **NOT APPLICABLE**. The active attack surface is client-side browser execution, supply-chain dependencies, browser `localStorage`, and static CDN delivery.

---

## 2. Security Controls Audited & Implemented

| Control Area | Finding Before Remediation | Remediation / Verification | Status |
| --- | --- | --- | --- |
| Content Security Policy (CSP) | No CSP header configured; inline `<script>` in `index.html`; external `fonts.googleapis.com` / `fonts.gstatic.com` | Moved script to `public/theme-init.js`; removed Google Fonts CDN; added strict `Content-Security-Policy` in `vercel.json` (`script-src 'self'`, `object-src 'none'`, `frame-ancestors 'none'`) | **PASSED** (verified live on `https://lightbill.vercel.app`) |
| Clickjacking Protection | No `X-Frame-Options` or `frame-ancestors` | Set `X-Frame-Options: DENY` and CSP `frame-ancestors 'none'` in `vercel.json` | **PASSED** (verified live) |
| MIME Sniffing & Isolation | Missing `X-Content-Type-Options`, `COOP`, `CORP`, `Permissions-Policy`, `Referrer-Policy` | Added all headers in `vercel.json` (`nosniff`, `same-origin`, `strict-origin-when-cross-origin`, restricted `Permissions-Policy`) | **PASSED** (verified live) |
| HTTPS / Transport Security | Served over HTTPS via Vercel | Reinforced with `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload` and CSP `upgrade-insecure-requests` | **PASSED** (verified live) |
| XSS & Unsafe DOM Sinks | Static scan checked `dangerouslySetInnerHTML`, `eval(`, `innerHTML`, `document.write` | **0 occurrences** found; React JSX escapes all dynamic strings | **PASSED** (static scan) |
| LocalStorage Input Deserialization | `App.tsx` checked only `Array.isArray(parsed)` | Added `parseSavedHistoryJson` strict schema, finite-number, non-zero `total_unit`, timestamp, and max-item validation (`src/lib/storageValidation.ts`) | **PASSED** (`npm test` 7/7) |
| Outbound Tabnabbing / Referer | `rel="noreferrer"` only | Updated external GitHub link to `rel="noopener noreferrer"` | **PASSED** (verified in `src/App.tsx`) |
| Secrets & Credential Exposure | Checked source for hardcoded `API_KEY`, `SECRET`, `TOKEN`, `PASSWORD` | **0 secrets** found in source tree (`node_modules`/`.git`/`dist` excluded) | **PASSED** (static scan) |
| Dependency Vulnerabilities | Checked `npm audit` | `0` vulnerabilities across 106 packages (`info: 0, low: 0, moderate: 0, high: 0, critical: 0`) | **PASSED** (`npm audit`) |
| Interactive Browser CSP Execution & Visual QA | Local headless Chrome DevTools unavailable (`DevToolsActivePort` missing) | Automated browser interaction could not run locally | **BLOCKED** (manual testing flagged in `MANUAL_REVIEW_REQUIRED.md`) |

---

## 3. Live HTTP Response Header Evidence (`2026-12-15`)

Verified directly against `https://lightbill.vercel.app` (Deployment `dpl_6388guwykFnBtoC77GpL6kZGZgiz`):

- HTTP Status: `200 OK`
- `https://lightbill.vercel.app/theme-init.js`: `200 OK`
- `Content-Security-Policy`: `default-src 'self'; script-src 'self'; style-src 'self'; style-src-attr 'unsafe-inline'; font-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests`
- `X-Frame-Options`: `DENY`
- `X-Content-Type-Options`: `nosniff`
- `Referrer-Policy`: `strict-origin-when-cross-origin`
- `Permissions-Policy`: `camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()`
- `Cross-Origin-Opener-Policy`: `same-origin`
- `Cross-Origin-Resource-Policy`: `same-origin`
- `Strict-Transport-Security`: `max-age=63072000; includeSubDomains; preload`
- Note: Vercel's static edge layer includes `Access-Control-Allow-Origin: *` on public static files by default; because no private or authenticated user data is hosted on the origin, this does not expose private data.

---

## 4. Remaining Security Risks

1. **LOW — `style-src-attr 'unsafe-inline'`**: Retained in CSP solely so React dynamic percentage width props (`style={{ width: ... }}`) on split progress bars work smoothly. `<style>` block injection remains blocked via `style-src 'self'`.
2. **LOW — Shared-Device `localStorage` Cleartext**: Anyone with physical/OS access to the same unlocked browser profile can view saved `lightbill:history:v1` entries until cleared. Mitigated via clear in-app notice and one-click **Clear All Local Data**.
3. **MEDIUM — Supply-Chain Maintenance**: Future `npm` updates require periodic `npm audit` and lockfile review (`package-lock.json`, `sbom.cdx.json`).
