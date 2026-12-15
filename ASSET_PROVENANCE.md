# Asset Provenance Inventory

Inventory of all non-code visual, typographic, iconographic, and markup assets in `LightBill`.

| Asset | Location | Source / Creator | License | Status | Notes |
| --- | --- | --- | --- | --- | --- |
| Application Favicon SVG | `public/favicon.svg` | Original SVG authored in-repo for `LightBill` | Project-owned (same status as repo; no standalone license yet) | VERIFIED | Pure geometric bolt icon inside rounded badge; zero external images |
| Power Circuit & Donut Gauges | `src/components/MeterSplitVisualizer.tsx` | Original inline React SVG components authored for `LightBill` | Project-owned | VERIFIED | Pure SVG primitives (`path`, `rect`, `circle`, `text`, `animateMotion`) |
| Grid & Particle Canvas | `src/components/ElectricGridCanvas.tsx` | Original HTML5 Canvas 2D renderer authored for `LightBill` | Project-owned | VERIFIED | Procedural lines/arcs; zero external textures or images |
| UI Icons | `src/components/*.tsx`, `src/App.tsx` | `lucide-react@1.88.0` (`Activity`, `AlertTriangle`, `ArrowDownRight`, `ArrowUpRight`, `BookmarkPlus`, `Calculator`, `Check`, `Code2`, `Copy`, `Cpu`, `Gauge`, `History`, `Moon`, `Printer`, `Receipt`, `RotateCcw`, `ShieldCheck`, `Sparkles`, `Sun`, `Terminal`, `Trash2`, `Upload`, `X`, `Zap`) | `ISC` (Lucide) / `MIT` (Feather-derived icons) | VERIFIED | Tree-shaken SVG components bundled by Vite; attribution recorded in `NOTICE` |
| GitHub Mark SVG | `src/App.tsx` | Standard Octocat path / GitHub link icon (`aria-hidden="true"`) | **TRADEMARK / BRAND ASSET** — GitHub brand mark linking to `https://github.com/VasuRachhadiya/LightBill` | POTENTIAL RISK / GUIDELINES | Permitted by GitHub Logo Guidelines solely to link to GitHub / indicate GitHub repository; do not imply GitHub endorsement |
| Space Grotesk Font Files | `node_modules/@fontsource/space-grotesk` -> `dist/assets/space-grotesk-*.woff2/.woff` | Florian Karsten / Space Grotesk Project Authors via Fontsource `5.3.1` | `OFL-1.1` | VERIFIED | Replaced runtime Google Fonts CDN on `2026-12-15`; attribution preserved in `NOTICE` |
| Plus Jakarta Sans Font Files | `node_modules/@fontsource/plus-jakarta-sans` -> `dist/assets/plus-jakarta-sans-*.woff2/.woff` | Tokotype / Plus Jakarta Sans Project Authors via Fontsource `5.3.1` | `OFL-1.1` | VERIFIED | Replaced runtime Google Fonts CDN on `2026-12-15`; attribution preserved in `NOTICE` |
| JetBrains Mono Font Files | `node_modules/@fontsource/jetbrains-mono` -> `dist/assets/jetbrains-mono-*.woff2/.woff` | JetBrains / JetBrains Mono Project Authors via Fontsource `5.3.1` | `OFL-1.1` | VERIFIED | Replaced runtime Google Fonts CDN on `2026-12-15`; attribution preserved in `NOTICE` |
| Original Java Calculation Source | `Bill.java` | Original repository owner (`VasuRachhadiya`) | Project-owned (repo lacks `LICENSE`) | VERIFIED | Logic and variable names preserved verbatim in `src/lib/billCalculator.ts` |
| Audio / Video / Stock Photos / AI Images | N/A | None present | N/A | NOT APPLICABLE | No external raster images, videos, or audio assets exist |
