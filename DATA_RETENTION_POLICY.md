# Data Retention Policy

Audit date: `2026-12-15`

## 1. Application-Controlled Storage (`localStorage`)

LightBill stores **no server-side user data** and operates **no database**. The only data persisted by application code resides in the user's own browser `localStorage`:

| Key | Purpose | Retention Duration | Cap / Bounds | User Deletion Control |
| --- | --- | --- | --- | --- |
| `lightbill:history:v1` | Optional saved LightBill calculation snapshots (`id`, `savedAt`, `result`) | Retained locally on the user's device until deleted by the user or browser site data is cleared | Capped at 20 most recent entries | Delete single entry, "Clear All" in History tab, "Clear All Local Data" in Privacy modal, or browser site-data reset |
| `lightbill:theme` | Dark or light UI theme preference | Retained locally until changed or cleared | Single string (`dark` or `light`) | "Clear All Local Data" in Privacy modal or browser site-data reset |
| `lightbill:currency` | Optional display prefix (`""`, `₹`, `$`) | Retained locally until changed or cleared | Single string | "Clear All Local Data" in Privacy modal or browser site-data reset |

## 2. Hosting Infrastructure Logs

Static asset delivery via Vercel involves transient infrastructure request processing governed by Vercel's standard Hobby Plan data retention and privacy documentation. The LightBill repository itself stores zero runtime logs and configures zero log drains.
