# ManaCampus Changelog

## 2026-10-15 — ManaCampus splash and homepage UI

- **Requested change:** Rebrand the scoped splash screen and main homepage from LokaSathi to ManaCampus without changing internal pages, backend logic, routes, authentication, or existing integrations.
- **Files modified:**
  - `components/entry/splash-screen.tsx`
  - `components/home/home-top-bar.tsx`
  - `components/home/home-contents.tsx`
  - `components/home/manacampus-home.tsx`
  - `components/layout/global-bottom-nav.tsx`
  - `lib/navigation.ts`
  - `app/globals.css`
- **Implementation:** Added ManaCampus splash branding, homepage header/search/hero/categories/latest-opportunities/Campus-to-Career UI, scoped ManaCampus styles, and Home/Explore/Community/Saved/Profile home navigation labels while preserving existing destination routes.
- **Verification:** `npm run build` completed successfully.
- **Known issues:** Opportunity cards are sample content. Browser and native Android visual review were not available. Broader metadata, manifest, native splash, and internal-page rebranding were not included.
- **Project map sections updated:** Splash screen, Homepage, Shared headers and navigation, Design tokens and brand assets, Implementation status, Known issues and verification.

## 2026-10-15 — Supplied ManaCampus logo assets applied

- **Requested change:** Use the supplied ManaCampus images for the scoped splash screen and homepage topbar.
- **Files modified:**
  - `components/entry/splash-screen.tsx`
  - `components/home/home-top-bar.tsx`
- **Assets used:**
  - `public/android/res/drawable-land-hdpi/file_0000000050e88211be18a6fa5dbe8cbd.png` — splash screen after the requested swap.
  - `public/file_00000000490882119bfd983e06365328.png` — homepage topbar after the requested swap.
- **Implementation:** Swapped the two existing image references and adjusted the topbar image sizing to fit the compact header without changing navigation or behavior.
- **Verification:** `npm run build` completed successfully after the asset swap.
- **Known issues:** The supplied landscape asset is used on the splash and the supplied square asset is used in the topbar exactly as requested; visual appearance on physical Android devices remains unverified.
- **Project map sections updated:** Splash screen, Homepage, Design tokens and brand assets, Implementation status, Known issues and verification.

## 2026-10-15 — Project documentation established

- **Requested change:** Create a persistent project map, changelog, and agent working rules for the ManaCampus-scoped LokaSathi project.
- **Files created:**
  - `MANACAMPUS_PROJECT_MAP.md`
  - `MANACAMPUS_CHANGELOG.md`
  - `AGENTS.md`
- **Implementation:** Documented verified architecture, routes, scoped screens, assets, shared dependencies, integrations, status, constraints, and future task protocol.
- **Verification:** Confirmed the three documentation files were created at the project root. The map records the last successful build verification and explicitly marks unverified areas.
- **Known issues:** No new application functionality was added. The map is intentionally scoped and should be updated only when verified facts change.
- **Project map sections updated:** The documentation itself establishes all requested map sections.
