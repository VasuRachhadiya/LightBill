# API and Cost Inventory

Audit date: `2026-12-15`

## 1. Runtime External APIs

**None.** LightBill executes all electricity bill calculations (`Bill.java` logic in `src/lib/billCalculator.ts`) synchronously inside the user's browser with zero network API calls, zero backend servers, and zero databases.

## 2. Infrastructure & Developer Services Inventory

| Service | Provider | Usage Scope | Plan / Cost | Credit Card / Auto-Billing | Free-Tier Limits & Restrictions | Commercial-Use Permission |
| --- | --- | --- | --- | --- | --- | --- |
| Static Web Hosting & Build Runner | Vercel (`lightbill` project) | Hosting static `dist/` & running `npm run build` on Git pushes | Hobby Plan ($0/month) | No overage auto-billing on Hobby; features pause if limits exceeded | 100 GB Fast Data Transfer/mo, 10 GB Fast Origin Transfer/mo, 1,000,000 Function invocations (0 used by LightBill), 100 deployments/day; **strictly personal, non-commercial use only** | **NOT PERMITTED ON HOBBY.** Commercial, client, or monetized use requires upgrading to Vercel Pro ($20+/mo) or switching to a provider permitting commercial static sites |
| Git Repository Hosting | GitHub (`VasuRachhadiya/LightBill`) | Source control & deployment trigger | GitHub Free (Public Repo, $0/month) | None required | Recommended repo size < 1 GB (hard block 100 MB/file, 2 GB/push); Git LFS free pool 1 GB storage & 1 GB/mo bandwidth (not used) | Public repo hosting allowed under GitHub Terms of Service |
| Font & Library Distribution (Build-Time) | npm Registry (`@fontsource/*`, `react`, `lucide-react`, `vite`, `tailwindcss`, `typescript`) | Installing pinned open-source packages during build | Free ($0) | None | Public npm registry access during build only | Governed by each package's OSS license (`MIT`, `ISC`, `OFL-1.1`, `Apache-2.0`, `MPL-2.0`) |

## 3. Paid Services, Hidden Costs & Alternatives

- **Paid APIs Detected**: **0**.
- **Usage-Based Metered Billing Detected**: **0**.
- **Hidden Recurring Costs / Free-Trial Traps**: **0** (no AI APIs, no managed databases, no email/SMS APIs, no paid monitoring/Page Integrity add-ons enabled).
- **Important Platform Distinction**: Vercel Hobby is free **only for personal, non-commercial projects**. If LightBill ever transitions from a personal/household electricity splitter into a commercial product, business tool, or ad-supported site, migrate to **Vercel Pro** or a static host whose free tier permits commercial static sites (such as Cloudflare Pages under applicable terms).
