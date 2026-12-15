# Privacy Policy Draft (Review Before Publishing)

> **Important Notice:** Placeholder fields in `[BRACKETS]` must be filled in accurately by the project owner/operator before formal publication. Do not invent entity details, addresses, or legal representatives.

**Effective Date:** `[YYYY-MM-DD]`  
**Website / Application:** LightBill (`https://lightbill.vercel.app`)  
**Operator:** `[OWNER / OPERATOR LEGAL NAME]`  
**Contact Email:** `[CONTACT EMAIL ADDRESS]`  
**Jurisdiction / Location:** `[CITY, STATE, COUNTRY]`

---

## 1. Overview

LightBill is a client-side electricity bill splitting calculator based on `Bill.java` logic. It is designed to operate without user accounts, backend databases, advertising networks, or third-party analytics trackers.

## 2. Information Processed

### A. Information You Enter Into the Calculator
- Meter readings (`up_unit`, `old_up_unit`, `total_unit`) and bill totals (`total_bill`) are processed solely inside your web browser memory to compute `used_up_unit`, `one_unit_price`, `up_bill`, and `down_bill`.
- This data is **not** transmitted to `[OWNER / OPERATOR LEGAL NAME]` or any external API.

### B. Optional Local Browser Storage (`localStorage`)
If you save a calculation snapshot or choose UI preferences, your browser stores the following locally on your device:
- `lightbill:history:v1` — Saved bill calculation snapshots (maximum 20 entries).
- `lightbill:theme` — Your selected color theme (`dark` or `light`).
- `lightbill:currency` — Your selected display prefix (`Plain`, `₹`, or `$`).

You can delete individual snapshots or clear all local browser data at any time using the **Privacy & Local Data** dialog in the footer or your browser's site-data settings.

### C. Hosting & Network Metadata
LightBill is hosted as a static website on Vercel. When your browser requests pages, stylesheets, scripts, or fonts over HTTPS, Vercel's edge infrastructure processes standard network connection data (such as your IP address, browser user-agent, and request timestamp) to deliver the website reliably and protect against abuse.

## 3. Cookies & Third-Party Tracking

LightBill sets **no cookies** and loads **no third-party analytics, advertising, or external font CDNs**. Typography assets are self-hosted from the same origin.

## 4. Third-Party Links

The header includes an optional outbound link to the source repository on GitHub (`https://github.com/VasuRachhadiya/LightBill`). Visiting GitHub is governed by GitHub's own Privacy Statement.

## 5. Contact

If you have questions or requests regarding this project, contact `[OWNER / OPERATOR LEGAL NAME]` at `[CONTACT EMAIL ADDRESS]`.
