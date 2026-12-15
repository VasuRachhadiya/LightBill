# CDN and External Services Audit

Audit date: `2026-12-15`

## 1. Runtime External Resources (Post-Remediation)

After removing the Google Fonts runtime `<link>` tags from `index.html` and bundling self-hosted Fontsource `.woff2`/`.woff` assets into `dist/assets/`, the deployed LightBill application loads **zero external scripts, zero external stylesheets, zero external font CDNs, zero external images, zero analytics scripts, and zero third-party APIs** at runtime.

| Resource | Type | Provider | Purpose | Status After Remediation | Privacy / Security Impact |
| --- | --- | --- | --- | --- | --- |
| Static HTML/JS/CSS/Font Assets | First-party static origin (`'self'`) | Vercel Edge Network (HTTPS) | Serves compiled Vite bundle (`index.html`, `theme-init.js`, `favicon.svg`, `dist/assets/*`) | ACTIVE (Essential Hosting) | Routine HTTP edge delivery metadata (client IP, user-agent, URL) processed by Vercel |
| Google Fonts (`fonts.googleapis.com`, `fonts.gstatic.com`) | External Font CSS & Font Files | Google LLC | Loaded `Space Grotesk`, `Plus Jakarta Sans`, `JetBrains Mono` | **REMOVED** (`2026-12-15`) | Replaced with local OFL-1.1 `@fontsource/*` packages (`5.3.1`). Eliminated third-party IP transmission and external CSS dependency |
| GitHub Repository Outbound Link | Passive `<a href>` navigation link | GitHub, Inc. | Links user to `https://github.com/VasuRachhadiya/LightBill` when clicked (`target="_blank" rel="noopener noreferrer"`) | ACTIVE (Optional Outbound Link) | No automatic background request; triggered only on explicit user click; `noopener noreferrer` prevents opener hijacking and Referer leakage |

## 2. Checked External Categories (Verified Absent)

- **CSS / JS CDNs** (Bootstrap, Tailwind CDN, jQuery, Font Awesome, jsDelivr, unpkg, cdnjs, Cloudflare CDN): **NONE**.
- **Third-Party Font CDNs** (Google Fonts, Adobe Fonts, Bunny Fonts, Fontshare): **NONE** (remediated).
- **Analytics / Tracking / Advertising** (Google Analytics, Meta Pixel, Hotjar, Vercel Web Analytics): **NONE**.
- **Maps, CAPTCHAs, Video/Audio Embeds, Social Widgets, Chat Widgets, External Auth, Payment Widgets, AI APIs**: **NONE**.

## 3. Build-Time & Platform Services (Non-Runtime)

| Service | Provider | Purpose | Cost / Plan | Notes |
| --- | --- | --- | --- | --- |
| Source Hosting & CI Trigger | GitHub (`VasuRachhadiya/LightBill`) | Public Git repository and push-to-deploy webhook | Free (Public Repo) | Push limits: 2 GB/push, 100 MB/file hard limit |
| Static Hosting & Build Pipeline | Vercel (`lightbill`, Hobby Plan) | Runs `npm run build` (`tsc --noEmit && vite build`) and serves static `dist/` over HTTPS | Hobby (Free, non-commercial only) | Subject to Vercel Hobby Terms of Service and Fair Use Guidelines |
