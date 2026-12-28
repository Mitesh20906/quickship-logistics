# QuickShip — Baseline Performance Measurements (Before Phase 2 Optimizations)

Measured **before** any Phase 2 code changes against the local production build (`next start -p 3000`).

## Test Environment & Methodology
- **Tool:** Lighthouse `13.9.1` (via `npx lighthouse`)
- **Browser:** Google Chrome (Windows, headless mode `--headless=new --no-sandbox --disable-gpu`)
- **Device Profile:** Mobile (Lighthouse default — simulated Moto G Power class CPU throttling)
- **Throttling Method:** `simulate` (Lighthouse simulated Slow 4G network & 4× CPU slowdown)
- **Target Origin:** `http://localhost:3000` (local production server, `next build` + `next start`)
- **Run Date (UTC):** `2026-12-28T09:34Z – 09:35Z`
- **Build Info:** Next.js `16.5.3` (Turbopack), React `19.3.1`, Tailwind CSS `4.3.5`
- **Static Bundle Snapshot (before changes):**
  - JS chunks in `.next/static/chunks`: `622,909` bytes raw across `10` files (largest: `1w998bag4a2ul.js` = `229,533` bytes raw / `72,325` bytes transferred)
  - CSS chunk in `.next/static/chunks`: `1_k-u1ar_anc4.css` = `36,141` bytes raw (`8,265` bytes transferred)
  - `<img>` assets: `0` (all icons are inline SVG)

## Category Scores (0–100)

| Route | Performance | Accessibility | Best Practices | SEO | Total Weight | Requests |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| `/` | 93 | 100 | 96 | 100 | 226 KiB | 20 |
| `/track` | **75** | 100 | 96 | 100 | 213 KiB | 14 |
| `/services` | 98 | 100 | 96 | 100 | 215 KiB | 13 |
| `/contact` | 94 | 100 | 96 | 100 | 214 KiB | 14 |

## Core Web Vitals & Key Lab Metrics

| Route | LCP | INP (Field) | TBT (Lab Proxy) | CLS | FCP | Speed Index | TTFB |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `/` | 0.8 s | Unavailable (lab run) | 330 ms | 0 | 0.8 s | 1.0 s | 90 ms |
| `/track` | **2.3 s** | Unavailable (lab run) | 180 ms | **0.478** | 0.8 s | 0.8 s | 10 ms |
| `/services` | 0.8 s | Unavailable (lab run) | 160 ms | 0 | 0.8 s | 0.8 s | 10 ms |
| `/contact` | 0.8 s | Unavailable (lab run) | 290 ms | 0 | 0.8 s | 0.9 s | 10 ms |

> **Important Note on INP:** Interaction to Next Paint (INP) is a real-user field metric (e.g., Chrome UX Report / Web Vitals JS observer during real interactions). Because this baseline was captured via passive headless Lighthouse lab loads, **INP is unavailable** and is not fabricated. **TBT (Total Blocking Time)** is recorded above as the standard lab responsiveness proxy.

## Actual Bottlenecks Identified Before Fixes
1. **Severe Layout Shift on `/track` (`CLS: 0.478`, `LCP: 2.3 s`, `Perf: 75`):**
   - Lighthouse attributed the single large shift (`score: 0.4775`) to `<footer>` being pushed down after hydration.
   - Root cause: `TrackingClient` used `useSearchParams()` inside a `<Suspense fallback={<div>Loading parcel tracker…</div>}>` boundary, so SSR HTML rendered only a 1-line placeholder before expanding to the full tracker interface on the client.
2. **Console Error Across All 4 Routes (`Best Practices: 96`):**
   - `Failed to load resource: the server responded with a status of 404 (Not Found)` for `http://localhost:3000/favicon.ico`.
3. **Render-Blocking CSS (`177 ms` on `/`, `150 ms` on `/track`):**
   - Single stylesheet `1_k-u1ar_anc4.css` (`8,265` bytes transferred / `36,141` bytes raw) blocks initial paint — expected default behavior for external stylesheet loading in Next.js.
4. **Framework JavaScript Overhead (`TBT: 160–330 ms`, `unused-javascript: 28–29 KiB`, `legacy-javascript-insight: 14 KiB`):**
   - Originating from the shared Next.js/React runtime chunk `1w998bag4a2ul.js` (`72,325` bytes transferred). No third-party analytics, icon, animation, or UI libraries are installed.
