# Privacy Compliance Notes

Audit date: `2026-12-15`

## 1. Data Minimization & Architecture Assessment

- LightBill collects **zero names, zero email addresses, zero phone numbers, zero electricity meter/consumer account numbers, zero physical addresses, zero cookies, and zero analytics/tracking beacons**.
- Meter readings (`up_unit`, `old_up_unit`, `total_bill`, `total_unit`) never leave the user's browser via application code.
- External Google Fonts calls were removed on `2026-12-15` and replaced with self-hosted OFL-1.1 Fontsource fonts so third-party font servers do not receive visitor IP addresses.
- Browser `localStorage` usage is strictly optional/functional (`theme`, `currency`, and user-triggered `History` snapshots), capped at 20 items, validated against strict runtime types on load (`parseSavedHistoryJson`), and surfaced transparently in the in-app **Privacy & Local Storage Notice** modal with a one-click **"Clear All Local Data"** button.

## 2. Indian Legal Review Notes

- **Digital Personal Data Protection Act, 2023 (DPDP Act) & DPDP Rules, 2025** (notified November 13, 2025):
  - Phased Rules enforcement: Rules 1, 2, 17–21 took effect November 13, 2025; Rule 4 took effect November 13, 2026; Rules 3, 5–16, 22–23 take effect May 13, 2027.
  - **Applicability**: Under **Section 3(c)(ii)** of the DPDP Act, personal data processed by an individual for any personal or domestic purpose is exempt. As a personal, client-side electricity splitting calculator with no user accounts or server-side personal data collection, LightBill's client application does not collect or process personal data on a backend. However, if operated by a commercial entity/Data Fiduciary or extended to collect user accounts, customer utility numbers, or analytics, DPDP notice, consent, security safeguard, and breach-notification obligations would become directly relevant (especially ahead of May 13, 2027).
- **Information Technology Act, 2000**:
  - Section 43A (and SPDI Rules, 2011) is slated for omission under Section 44(2) of the DPDP Act aligned with substantive DPDP enforcement; meanwhile, general IT Act cybercrime and unauthorized-access provisions remain active. LightBill collects no sensitive personal data or passwords.
- **CERT-In Directions (April 28, 2022)**:
  - Applies primarily to service providers, intermediaries, data centres, body corporates, VPN/VPS/cloud providers, and government organizations. A personal static browser calculator is not an intermediary/body corporate, though if operated commercially by a body corporate in India, 6-hour incident reporting and 180-day ICT log retention rules would require legal/operational review.

## 3. International Legal Review Notes

- **GDPR / UK GDPR**: Applies where an operator is established in the EU/UK or intentionally targets/monitors EU/UK individuals. Even for global static sites, removing Google Fonts external requests eliminates the primary unnecessary third-party IP-transfer risk (*LG München I, 20.01.2022*). Hosting on Vercel still involves standard edge IP processing to deliver HTTPS responses.
- **CCPA/CPRA & Other US State Laws**: Revenue/data-volume thresholds typically exempt small personal utilities; LightBill sells/shares zero personal information.
- **COPPA / ePrivacy / EU AI Act / DSA**: No targeted children's service, no non-essential cookies/tracking pixels (exempt/not triggered), no AI models used, not an online intermediary platform.

*Disclaimer: These notes are technical-compliance observations, not formal legal advice. Consult a qualified lawyer in the relevant jurisdiction if LightBill is deployed commercially or expanded to collect personal data.*
