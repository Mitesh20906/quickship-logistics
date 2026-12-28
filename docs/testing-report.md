# QuickShip — Phase 3 Automated Testing Report

## 1. Testing Framework Selected & Rationale
- **Framework:** **Vitest** (`5.1.2`) with `@vitest/coverage-v8` (`5.1.2`)
- **DOM & Interaction Utilities:** `@testing-library/react` (`16.3.3`), `@testing-library/user-event`, `@testing-library/jest-dom`, and `jsdom` (`31.3.0`)
- **Reason:**
  - Native TypeScript and ESM support with minimal configuration (`vitest.config.mts`) and fast execution (`~12 s` including V8 coverage).
  - First-class React 19 compatibility via `@testing-library/react` v16.
  - Built-in V8 code coverage (`text`, `html`, and `json-summary` reports in `coverage/`).
  - Zero runtime dependencies added; no heavy browser binary downloads required in this phase (real-browser visual verification was already performed in Phases 1 & 2).

## 2. Configuration Files
- [vitest.config.mts](../vitest.config.mts) — `@/*` path alias, `jsdom` environment, automatic JSX transform, setup file registration, and V8 coverage config (excludes `src/**/*.d.ts`, `src/types/**`, `src/app/opengraph-image.tsx`, `src/app/layout.tsx`, and `src/app/globals.css`).
- [vitest.setup.ts](../vitest.setup.ts) — loads `@testing-library/jest-dom/vitest`, cleans up DOM/localStorage/meta tags after each test, and provides a safe `window.matchMedia` stub for `jsdom`.
- [package.json](../package.json) — added scripts: `test`, `test:watch`, and `test:coverage`.
- [eslint.config.mjs](../eslint.config.mjs) — added `coverage/**` to `globalIgnores`.

## 3. Test Suites & Flows Covered

| Test File | Tests | Key Behaviors Verified |
| :--- | :---: | :--- |
| [tests/site-config.test.tsx](../tests/site-config.test.tsx) | 9 | `absoluteUrl`, `createPageMetadata` (canonical, OG/Twitter images, homepage absolute title), `robots()`, `sitemap()`, `findDemoShipment` (valid, whitespace/case-insensitive, blank/invalid), demo shipment uniqueness, and safe `JsonLd` `<` escaping. |
| [tests/home-and-navigation.test.tsx](../tests/home-and-navigation.test.tsx) | 4 | `SiteHeader` primary links, `aria-current="page"`, responsive visibility classes (`hidden md:flex` / `md:hidden`), mobile menu toggle & `Escape` dismissal, `HomePage` single `<h1>`, `<search>` GET quick-track form, 3 featured services, 4 how-it-works steps, Organization/WebSite JSON-LD, and `SiteFooter` valid service anchors + demo disclosure. |
| [tests/tracking.test.tsx](../tests/tracking.test.tsx) | 8 | Demo notice & 4-row sample table, valid lookup (`qs-104829` with whitespace), progress step `aria-current="step"`, timeline rendering, sample ID button click (`QS-318762`), blank submit validation + clear-on-type, unknown ID (`QS-999999`) message, and `TrackPage` Server Component `searchParams` handling (single string, array, empty). |
| [tests/services.test.tsx](../tests/services.test.tsx) | 3 | Single `<h1>`, all 6 delivery services with unique anchor IDs, keyboard-focusable horizontally scrollable comparison table (`tabindex="0"`, `overflow-x-auto`, semantic column/row headers), and valid `ItemList` / `Service` JSON-LD. |
| [tests/contact.test.tsx](../tests/contact.test.tsx) | 4 | Empty-submit required-field validation, focus routing to `fullName`, `aria-invalid` / `aria-describedby` linking, polite `aria-live` error announcement, email & optional tracking ID blur validation + clear-on-input, valid client-side submission preview + reset, and `ContactPage` demo sidebar + `ContactPage` JSON-LD. |
| [tests/theme-toggle.test.tsx](../tests/theme-toggle.test.tsx) | 5 | Light-to-dark toggle updating `<meta name="color-scheme">` and `localStorage`, reverting to OS default removes stored override, restoring stored `"dark"` on mount, syncing duplicate meta tags, OS `matchMedia` `change` events (unpinned vs pinned override), cross-tab `storage` events, and graceful fallback when `localStorage.setItem` throws. |

## 4. Test & Coverage Results
- **Command run:** `npm.cmd run test:coverage` (Windows PowerShell)
- **Result:** **6 test files passed (6/6)**, **33 tests passed (33/33)**, **0 failed**
- **Duration:** `12.10s`

| Scope | Statements | Branches | Functions | Lines |
| :--- | :---: | :---: | :---: | :---: |
| **All files (included in coverage config)** | **96.46%** | **93.42%** | **97.84%** | **97.56%** |
| `src/app/page.tsx`, `robots.ts`, `sitemap.ts`, `contact/page.tsx`, `services/page.tsx`, `track/page.tsx` | 100% | 100% | 100% | 100% |
| `src/components/ContactForm.tsx` | 97.34% | 96.22% | 100% | 99% |
| `src/components/Icons.tsx` | 100% | 100% | 100% | 100% |
| `src/components/JsonLd.tsx` | 100% | 100% | 100% | 100% |
| `src/components/SiteFooter.tsx` | 100% | 100% | 100% | 100% |
| `src/components/SiteHeader.tsx` | 95.65% | 93.75% | 88.88% | 100% |
| `src/components/ThemeToggle.tsx` | 95.83% | 78.37% | 100% | 97.87% |
| `src/components/TrackingClient.tsx` | 97.77% | 97.77% | 93.33% | 97.72% |
| `src/data/services.ts` & `src/data/shipments.ts` | 100% | 100% | 100% | 100% |
| `src/lib/site-config.ts` | 80% | 91.66% | 100% | 77.77% |

HTML coverage report is generated at `coverage/index.html` (gitignored).

## 5. Commands to Reproduce
On Windows PowerShell (where `npm.ps1` execution policy may be restricted, use `npm.cmd`):
```powershell
npm.cmd test               # Run all tests once
npm.cmd run test:watch     # Run tests in watch mode
npm.cmd run test:coverage  # Run tests and generate V8 coverage report
```

## 6. Tested vs. Untested Behavior & Known Limitations
- **Tested:** Client-side state, form validation and accessible ARIA states, Server Component `searchParams` handling, static/SEO helpers, JSON-LD serialization/escaping, mobile menu toggling, responsive class hooks, and `ThemeToggle` DOM/meta/`localStorage` behavior.
- **Not Tested in Unit/Component Suite (Limitations):**
  - **No real backend/API tests:** QuickShip intentionally has no backend API or database in Phases 1–3; tracking uses static demo fixtures and the contact form is client-side only.
  - **No headless browser E2E tests (Playwright/Cypress):** Visual pixel layout, real CSS `light-dark()` rendering, actual mobile viewport overflow, and native `:user-invalid` pseudo-class painting cannot be evaluated in `jsdom` (those were manually verified in Chrome in Phases 1 & 2).
  - **Excluded from coverage:** `src/app/layout.tsx` (font loader & inline head script), `src/app/opengraph-image.tsx` (`next/og` binary PNG renderer), `src/app/globals.css`, and TypeScript-only definitions in `src/types/`.
  - **Harmless `jsdom` warning:** React 19 logs `"The tag <search> is unrecognized in this browser"` in `jsdom` because `jsdom` has not yet registered the standard HTML `<search>` element; real Chromium/modern browsers support `<search>` natively.
  - **No CI/CD workflow yet:** Automated test execution in CI is deferred until the CI/CD / deployment phase.
  - **Uncovered branch edge cases:** `normalizeBaseUrl` custom/invalid `NEXT_PUBLIC_SITE_URL` override (`site-config.ts` lines 9–13), `window === undefined` SSR guard (`ThemeToggle.tsx` line 22), and clicking a non-`Escape` key inside the open mobile menu (`SiteHeader.tsx`).
