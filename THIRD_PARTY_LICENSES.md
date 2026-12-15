# Third-Party Licenses

This document summarizes the license audit of all direct and transitive dependencies in `LightBill` (`package-lock.json` / `sbom.cdx.json`), verified on `2026-12-15`.

## License Distribution Summary (106 Total Packages)

| SPDX License | Count | Scope | Commercial Use | Copyleft / Disclosure Obligations |
| --- | --- | --- | --- | --- |
| `MIT` | 64 | Prod + Dev | Permitted | Preserve copyright & license notice in copies |
| `Apache-2.0` | 22 | Dev / Build | Permitted | Preserve notices; state changes if modified |
| `MPL-2.0` | 12 | Dev / Build (`lightningcss` & binaries) | Permitted | File-level weak copyleft on modified MPL files; build tool only (not shipped in `dist/`) |
| `OFL-1.1` | 3 | Prod (`@fontsource/*`) | Permitted | Cannot sell font files standalone; must retain copyright + OFL-1.1 notice; no Reserved Font Name restriction triggered |
| `ISC` | 2 | Prod (`lucide-react`) + Dev | Permitted | Preserve copyright & permission notice (see also Feather MIT notice in `lucide-react/LICENSE`) |
| `0BSD` | 1 | Dev / Build | Permitted | No conditions |
| `BSD-3-Clause` | 1 | Dev / Build | Permitted | Preserve copyright & disclaimer; no endorsement |
| `BlueOak-1.0.0` | 1 | Dev / Build (`graceful-fs`) | Permitted | Permissive model license |

## Runtime / Production Bundled Components

| Package | Version | License | Verification Notes |
| --- | --- | --- | --- |
| `react` | `19.3.1` | `MIT` | Verified in `node_modules/react/LICENSE` (`Copyright (c) Meta Platforms, Inc. and affiliates.`) |
| `react-dom` | `19.3.1` | `MIT` | Same MIT license as `react` |
| `scheduler` | `0.28.0` | `MIT` | Transitive runtime dependency of `react-dom` |
| `lucide-react` | `1.88.0` | `ISC` (+ `MIT` for Feather-derived icons) | Verified in `node_modules/lucide-react/LICENSE`; attribution preserved in `NOTICE` |
| `@fontsource/space-grotesk` | `5.3.1` | `OFL-1.1` | Verified in `node_modules/@fontsource/space-grotesk/LICENSE` |
| `@fontsource/plus-jakarta-sans` | `5.3.1` | `OFL-1.1` | Verified in `node_modules/@fontsource/plus-jakarta-sans/LICENSE` |
| `@fontsource/jetbrains-mono` | `5.3.1` | `OFL-1.1` | Verified in `node_modules/@fontsource/jetbrains-mono/LICENSE` |
| `@types/react` | `19.3.3` | `MIT` | Type definitions referenced by peer tree |
| `csstype` | `3.2.4` | `MIT` | Type definitions for CSS properties |

## Project Root License Status

- **Repository License File (`LICENSE`)**: **MISSING (UNVERIFIED / ALL RIGHTS RESERVED BY DEFAULT)**.
- **Action Recommended**: If the repository owner intends `LightBill` to be open-source on GitHub, add an explicit `LICENSE` file (for example `MIT` or `Apache-2.0`) after owner confirmation. No license was unilaterally assigned during this audit.

## Copyleft & Conflict Check

- **GPL / AGPL / LGPL / SSPL Dependencies**: **0 detected** in `package-lock.json` (`sbom.cdx.json`).
- **Build-only `MPL-2.0`**: `lightningcss` (`1.33.0`) and its platform binaries are invoked only by `@tailwindcss/vite` at compile time (`dev: true`) and are not redistributed in the browser bundle (`dist/`).
