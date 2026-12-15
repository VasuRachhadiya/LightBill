# Third-Party Processors Inventory

Audit date: `2026-12-15`

| Entity | Role | Purpose | Personal Data Encountered | Plan / DPA Status | Location / Transfers |
| --- | --- | --- | --- | --- | --- |
| **Vercel Inc.** | Static Website Hosting & CDN Provider | Serves LightBill static HTML, CSS, JS, and font files over HTTPS and executes CI builds from GitHub | HTTP request metadata (client IP address, user-agent, requested path, timestamps) | Hobby Plan (Note: Vercel's formal DPA applies to Pro and Enterprise plans; Hobby is governed by Vercel Terms of Service & Privacy Notice) | Global Edge Network (build region observed: `iad1` Washington, D.C., USA) |
| **GitHub, Inc.** | Source Code Hosting (Not a runtime processor for end users unless clicked) | Hosts source repository `VasuRachhadiya/LightBill`; visited by end users only if they click the outbound repository link | None during calculator usage; standard web traffic metadata only if user navigates to GitHub | GitHub Free Public Repository | USA / Global |
| **Google LLC (Google Fonts)** | **REMOVED** (`2026-12-15`) | Previously served fonts externally | Previously received visitor IP & headers; **eliminated by bundling self-hosted OFL-1.1 `@fontsource` fonts** | No longer applicable | None |

## Verification Note

No analytics vendors, ad networks, payment gateways, email/SMS gateways, authentication providers, or external AI APIs are integrated into LightBill.
