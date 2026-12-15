# Data Flow Map

Audit date: `2026-12-15`

## 1. Application Architecture Overview

LightBill is a 100% client-side static single-page web application (SPA). No application server, database, analytics pipeline, or external API receives user inputs.

```text
[User Browser (Mobile / PC)]
   │
   ├── 1. HTTPS GET static bundle (HTML, JS, CSS, WOFF2 fonts) ──▶ [Vercel Edge CDN]
   │      (Processes network metadata: IP address, User-Agent, path)
   │
   ├── 2. Enters meter/bill values (up_unit, old_up_unit, total_bill, total_unit)
   │      └─▶ In-memory React state + src/lib/billCalculator.ts (zero network egress)
   │
   ├── 3. Optional User Actions (100% Local on Device):
   │      ├── Save Snapshot ──▶ window.localStorage['lightbill:history:v1'] (max 20 items)
   │      ├── Theme Choice  ──▶ window.localStorage['lightbill:theme']
   │      ├── Prefix Choice ──▶ window.localStorage['lightbill:currency']
   │      ├── Copy Summary  ──▶ OS Clipboard (navigator.clipboard.writeText)
   │      └── Print Slip    ──▶ Browser Print Dialog (window.print)
   │
   └── 4. Optional Outbound Link Click:
          └─▶ Clicks "LightBill Repo" ──▶ Opens github.com/VasuRachhadiya/LightBill
```

## 2. Data Inventory

| Data Element | Category | Collected / Stored Where | Transmitted Externally? | Sensitivity |
| --- | --- | --- | --- | --- |
| `up_unit`, `old_up_unit`, `total_bill`, `total_unit`, computed outputs (`used_up_unit`, `one_unit_price`, `up_bill`, `down_bill`) | Household utility meter & bill figures (potentially personal/financial context if linked to an identifiable home, though unlabelled and anonymous in-app) | Browser RAM (React state); optionally `localStorage['lightbill:history:v1']` if user clicks Save | **No** (unless user explicitly copies & shares text via their own messaging app) | Low–Moderate (no names, meter IDs, addresses, or consumer numbers collected) |
| Theme (`dark`/`light`) & Currency Prefix (`""`/`₹`/`$`) | UI preferences | `localStorage['lightbill:theme']`, `localStorage['lightbill:currency']` | **No** | Non-sensitive |
| Client IP address, TLS metadata, HTTP request headers | Network delivery telemetry | Vercel Edge / Hosting infrastructure logs (not accessible to LightBill client code) | Processed by Vercel to serve static HTTPS files | Personal data under GDPR / DPDP / CCPA |
