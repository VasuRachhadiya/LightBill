# Security Policy

## Supported Scope

Security posture for the **LightBill** web application (`https://lightbill.vercel.app`, source at `https://github.com/VasuRachhadiya/LightBill`).

LightBill is a client-side static web application with no backend server, no authentication system, and no database.

## Implemented Client-Side & Transport Safeguards

- **Strict Content Security Policy (`vercel.json`)**: Restricts `default-src 'self'`, `script-src 'self'` (zero `'unsafe-inline'` scripts), `style-src 'self'`, `font-src 'self'`, `connect-src 'self'`, `object-src 'none'`, and `frame-ancestors 'none'`.
- **Browser Hardening Headers (`vercel.json`)**: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Resource-Policy: same-origin`, and `Strict-Transport-Security`.
- **Zero External Runtime CDNs**: All typography is bundled locally (`@fontsource/*`, `OFL-1.1`).
- **Safe Storage Deserialization**: `localStorage` data is validated with runtime finite-number and shape guards (`src/lib/storageValidation.ts`).
- **External Link Protection**: Outbound links use `rel="noopener noreferrer"`.

## Reporting a Vulnerability

- **Preferred Contact**: `[OWNER / SECURITY CONTACT EMAIL — TO BE FILLED BY REPOSITORY OWNER]` or open a private security advisory / issue via GitHub (`https://github.com/VasuRachhadiya/LightBill/security` if enabled).
- **Do Not Include**: Private credentials, tokens, or personal data in public issue trackers.
- **Note**: Please allow reasonable time to investigate and patch reproducible client-side or supply-chain security reports before public disclosure.
