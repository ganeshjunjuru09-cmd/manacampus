# Whole-Project Changelog

## 2026-10-18 — Project-wide responsive shell modernization

- **Requested change:** Improve responsive behavior across mobile, tablet, laptop, desktop, and future Capacitor WebView sizes while preserving routes and functionality.
- **Shared shell:** Removed the 430px desktop cap, switched the app shell to dynamic viewport height, restored accessible pinch zoom, aligned feed/topbar spacing with safe-area insets, and synchronized bottom-navigation height with reserved content space.
- **Page layout:** Added safe-area-aware top spacing to shared detail pages so back links and content remain clear of device notches.
- **Verification:** Production build completed successfully. Browser diagnostics only reported the expected root-route redirect to `/feeds`; device rendering remains unverified because no browser/device automation is available.

## 2026-10-18 — Complete demo content seed and compact bottom navigation

- **Requested change:** Move representative site content into Supabase and improve the selected `/feeds` bottom navigation rendering on phone-sized screens.
- **Database:** Applied `011_seed_demo_content.sql`, seeding stable demo records across feeds, education, opportunities, services, community, notifications, and support tables. The migration is repeatable and does not seed private user-owned records.
- **UI:** Reduced the selected bottom navigation element to a compact safe-area-aware height, removed its outer padding, and clipped overflow to avoid an extra visible band around the device bottom edge.
- **Verification:** Database seed migration applied successfully after correcting a discussion category value. Runtime diagnostics reported no errors. Device/browser rendering remains unverified in this environment.
- **Remaining limitation:** Existing route modules still contain presentation fallback data in several areas; this task seeds the database foundation but does not rewrite every route to consume Supabase in one change.

## 2026-10-17 — Universal fixed top bar, bottom nav padding fix, Tailwind animations

- **Requested change:** Remove extra padding external to the bottom bar; show notification and WhatsApp buttons immediately on the homepage top bar; provide one universal, customizable, always-fixed top bar usable on any page; add custom Tailwind animation utilities.
- **Files/modules affected:** `components/layout/app-top-bar.tsx`, `components/home/home-top-bar.tsx`, `components/layout/mobile-nav.tsx`, `app/globals.css`, `tailwind.config.ts`.
- **Implementation:** `AppTopBar` is now the universal top bar — fixed at top on every page, with optional back button, logo, title, notification bell, WhatsApp link, custom actions, and a `className` override for later customization. `HomeTopBar` delegates to it (logo + notifications + WhatsApp, no back button) so both buttons render on first paint. Removed the extra `1rem` bottom padding previously added around the bottom navigation on tab pages and in `.ls-page-with-nav`. Added Tailwind keyframes/animations (fade-in-down, slide-in-left/right, scale-in, pop-in, pulse-soft, wiggle, shimmer, float-y) plus animate-delay utilities.
- **Architectural/dependency changes:** None; existing pages using `AppTopBar` (saved, settings, updates) keep their behavior since all new props are optional.
- **Verification:** `npm run build` completed successfully on 2026-10-17. Physical/device rendering not verified (no browser available).
- **Remaining issues:** WhatsApp button points at a placeholder `wa.me/` URL with no number; `TopBarActions` still exists for other usages. Browser visual verification pending.
- **Documentation:** `PROJECT_MAP.md` warnings section unchanged; this entry is the record.

## 2026-10-15 — ManaCampus splash and homepage UI

- **Requested change:** Rebrand the scoped splash screen and homepage while preserving internal routes and functionality.
- **Files/modules affected:** `components/entry/splash-screen.tsx`, `components/home/home-top-bar.tsx`, `components/home/home-contents.tsx`, `components/home/manacampus-home.tsx`, `components/layout/global-bottom-nav.tsx`, `lib/navigation.ts`, `app/globals.css`.
- **Implementation:** Added scoped ManaCampus splash and homepage presentation, opportunity categories, sample opportunity cards, Campus to Career banner, and home navigation labels.
- **Architectural/dependency changes:** None; reused existing routes, contexts, hooks, and UI dependencies.
- **Verification:** `npm run build` completed successfully.
- **Remaining issues:** Sample opportunity content is not live vacancy data; browser/device review was not available.
- **Documentation:** Recorded in the legacy `MANACAMPUS_PROJECT_MAP.md` and `MANACAMPUS_CHANGELOG.md`.

## 2026-10-15 — Supplied logo asset swap

- **Requested change:** Use the supplied logo images in the scoped splash and homepage topbar, with compact fit handling.
- **Files/modules affected:** `components/entry/splash-screen.tsx`, `components/home/home-top-bar.tsx`.
- **Assets:** `public/android/res/drawable-land-hdpi/file_0000000050e88211be18a6fa5dbe8cbd.png` and `public/file_00000000490882119bfd983e06365328.png`.
- **Implementation:** Swapped the asset assignments as requested and used contained sizing in the topbar.
- **Architectural/dependency changes:** None.
- **Verification:** `npm run build` completed successfully after the final fit adjustment.
- **Remaining issues:** Physical Android rendering remains unverified.
- **Documentation:** Recorded in the legacy ManaCampus documents and the new whole-project map.

## 2026-10-15 — Scoped ManaCampus documentation

- **Requested change:** Establish `MANACAMPUS_PROJECT_MAP.md`, `MANACAMPUS_CHANGELOG.md`, and `AGENTS.md` for the scoped rebrand work.
- **Files/modules affected:** Root documentation only.
- **Implementation:** Added a scoped map, changelog, and working rules.
- **Verification:** Root file presence was confirmed.
- **Remaining issues:** The documents intentionally covered only the splash/home scope.

## 2026-10-15 — Whole-project architecture audit and living documentation

- **Requested change:** Create a complete architecture map for the existing LokaSathi/ManaCampus project without changing application functionality.
- **Files created:** `PROJECT_MAP.md`, `ARCHITECTURE.md`, `MODULES.md`, `DATA_FLOW.md`, `PROJECT_CHANGELOG.md`, `AGENTS.md`.
- **Implementation:** Documented verified routes, app shell, modules, state and auth paths, repositories, migrations, RLS, integrations, configuration, deployment, risks, and unverified areas. Replaced the prior scoped `AGENTS.md` with whole-project rules; retained legacy ManaCampus map/changelog files for history.
- **Architectural/dependency changes:** None. No application source, configuration, or database files were changed.
- **Verification:** Existing route/file inventory was checked against the provided source tree and focused reads. The last recorded `npm run build` passed on 2026-10-15. No automated tests were run because no test script or test runner was found.
- **Remaining issues:** Browser/device behavior, production service state, usage of disconnected auth/server wrappers, and some feature-level runtime relationships remain unverified. The audit identified permissive education-table RLS and a split auth architecture but did not modify them.
- **Documentation:** New whole-project documents are now the primary reference; legacy scoped documents remain explicitly identified as historical/scope-limited.
