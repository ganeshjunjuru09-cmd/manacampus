# ManaCampus Project Map

_Last verified: 2026-10-15_

## Project overview

- **Current name:** ManaCampus (rebranding an existing LokaSathi project).
- **Purpose:** A civic, education, opportunity, and community platform with student, volunteer, government, health, legal, service, organization, and community areas.
- **Current requested scope:** ManaCampus splash-screen UI, homepage UI, and the branding/assets used by those two screens. Internal pages and existing functionality remain outside scope.
- **Status:** Splash and homepage ManaCampus UI is implemented. The current asset swap is implemented. Broader rebrand coverage outside these screens is not part of the current scope.

## Technology stack

- Next.js 13.5.1 with the App Router.
- React 18.2.0 and TypeScript 5.2.2.
- Tailwind CSS 3.3.3, PostCSS, and shared CSS in `app/globals.css`.
- Lucide React for icons.
- Supabase JavaScript client is installed with browser and server client wrappers.
- Capacitor Android integration is present.
- Radix UI primitives and existing local UI components are used throughout the app.

## Source structure

- `app/` — App Router layouts, routes, and global styles.
- `components/entry/` — splash, welcome, and entry flow.
- `components/home/` — homepage content, home header, ManaCampus sections, role-aware home, and home utilities.
- `components/layout/` — shared shell, mobile navigation, bottom navigation, transitions, and layout helpers.
- `components/page-contents/` — page-level content composition for major routes.
- `components/feeds/`, `components/community/`, `components/shared/`, `components/smart-updates/`, `components/trust/`, `components/ui/` — shared feature and UI areas.
- `hooks/` — client hooks for location, updates, engagement, saved items, home sections, and related behavior.
- `lib/` — auth context, data modules, navigation, Supabase wrappers, theme/language contexts, and utilities.
- `public/` — static assets.
- `supabase/migrations/` — database schema, indexes, and RLS SQL files.
- `android/` — Capacitor Android project.

## Route inventory

The following route files were verified from the `app/` tree:

- `/` → `app/page.tsx` (redirects to `/feeds`).
- `/about` → `app/about/page.tsx`
- `/ai` → `app/ai/page.tsx`
- `/community` → `app/community/page.tsx`
- `/community-guidelines` → `app/community-guidelines/page.tsx`
- `/community/drives` → `app/community/drives/page.tsx`
- `/community/events` → `app/community/events/page.tsx`
- `/contact` → `app/contact/page.tsx`
- `/create` → `app/create/page.tsx`
- `/discover` → `app/discover/page.tsx`
- `/events` → `app/events/page.tsx`
- `/feeds` → `app/feeds/page.tsx`
- `/feeds/[feedId]` → `app/feeds/[feedId]/page.tsx`
- `/government` → `app/government/page.tsx`
- `/health` → `app/health/page.tsx`
- `/help` → `app/help/page.tsx`
- `/help/emergency-resources` → `app/help/emergency-resources/page.tsx`
- `/home` → `app/home/page.tsx`
- `/legal` → `app/legal/page.tsx`
- `/live` → `app/live/page.tsx`
- `/more` → `app/more/page.tsx`
- `/opportunities` → `app/opportunities/page.tsx`
- `/organizations` → `app/organizations/page.tsx`
- `/privacy` → `app/privacy/page.tsx`
- `/profile` → `app/profile/page.tsx`
- `/profile/account-details` → `app/profile/account-details/page.tsx`
- `/profile-setup` → `app/profile-setup/page.tsx`
- `/resources` → `app/resources/page.tsx`
- `/saved` → `app/saved/page.tsx`
- `/search` → `app/search/page.tsx`
- `/services` → `app/services/page.tsx`
- `/services/animal-welfare` → `app/services/animal-welfare/page.tsx`
- `/services/annadanam` → `app/services/annadanam/page.tsx`
- `/services/blood-donation` → `app/services/blood-donation/page.tsx`
- `/services/medical-camps` → `app/services/medical-camps/page.tsx`
- `/settings` → `app/settings/page.tsx`
- `/students` → `app/students/page.tsx`
- `/terms` → `app/terms/page.tsx`
- `/updates` → `app/updates/page.tsx`
- `/verification` → `app/verification/page.tsx`
- `/volunteer` → `app/volunteer/page.tsx`
- `/volunteer/donation-drives` → `app/volunteer/donation-drives/page.tsx`
- `/volunteer/donation-drives/[id]` → `app/volunteer/donation-drives/[id]/page.tsx`
- `/volunteer/opportunities` → `app/volunteer/opportunities/page.tsx`
- `/volunteer/opportunities/[id]` → `app/volunteer/opportunities/[id]/page.tsx`

Student routes verified under `app/student/` include admissions, books, certificate courses, CET admissions, colleges, counselling, exam results, exams/CETs, government schemes, institutes, institutions, internships, jobs, jobs-internships, online courses, and scholarships, with detail routes where present. The complete file tree should be consulted before adding a route not listed here.

## Splash screen

- Entry component: `components/entry/splash-screen.tsx`.
- Entry orchestration: `components/entry/entry-flow.tsx`.
- Splash visibility uses session storage keys and a timed fade/loading sequence.
- Current splash logo asset: `public/android/res/drawable-land-hdpi/file_0000000050e88211be18a6fa5dbe8cbd.png`.
- Splash background and layout styles are primarily in the component and shared utility classes in `app/globals.css`.
- Native Android splash assets also exist under `android/app/src/main/res/`; they were not changed for the current web UI task.

## Homepage

- Route entry: `app/home/page.tsx`.
- Page composition: `components/page-contents/home-content.tsx`.
- Main student homepage: `components/home/home-contents.tsx`.
- Homepage header: `components/home/home-top-bar.tsx`.
- ManaCampus-specific sections: `components/home/manacampus-home.tsx`.
- Supporting homepage files include `components/home/featured-carousel.tsx`, `components/home/volunteer-cta.tsx`, `components/home/customize-home.tsx`, `hooks/use-home-sections.ts`, and `lib/home-data.ts`.
- Shared homepage styling: `app/globals.css`, including `.mc-*` ManaCampus styles and existing `.ls-*` shell styles.
- Current homepage sections include a search bar, hero, opportunity categories for private jobs, campus placements, government jobs, internships, colleges/courses, scholarships, skills/learning, and career resources, latest opportunity sample cards, a Campus to Career banner, profile notice, and existing customizable sections.
- Current homepage topbar asset: `public/file_00000000490882119bfd983e06365328.png`, sized as a compact square image for the header.

## Shared headers and navigation

- Root shell and providers: `app/layout.tsx`.
- Mobile shell navigation: `components/layout/mobile-nav.tsx`.
- Global bottom navigation: `components/layout/global-bottom-nav.tsx`.
- Navigation destinations and labels: `lib/navigation.ts`.
- Home navigation currently defines Home, Explore, Community, Saved, and Profile destinations. Existing destination pages were not redesigned.
- Shared layout and navigation styles are in `app/globals.css`.

## Design tokens and brand assets

- ManaCampus colors used by the scoped UI: navy `#0B2F6B`, bright blue `#0879E8`, golden orange `#FFA500`, white `#FFFFFF`, light background `#F5F8FC`, primary text `#152238`.
- Typography is configured through `Inter` and `Noto_Sans_Telugu` in `app/layout.tsx`.
- Brand assets used by the scoped screens are the two supplied PNG files in `public/` and `public/android/res/drawable-land-hdpi/` listed above.
- Existing LokaSathi metadata, manifest, native app assets, and other shared branding were not changed in this scoped task and should be treated as unverified for a complete rebrand.

## Integrations and state

- Client auth/profile state is handled by `lib/auth-context.tsx` using session storage and a mock six-digit OTP flow. This was inspected; it is separate from the Supabase browser client.
- Supabase wrappers are in `lib/supabase/client.ts` and `lib/supabase/server.ts`.
- Database SQL is present in `supabase/migrations/001_initial_schema.sql`, `002_indexes.sql`, and `003_rls.sql`, covering profiles, colleges, institutes, posts, comments, indexes, and RLS.
- Location, smart updates, saved content, engagement, and home-section behavior use hooks under `hooks/`.
- No new backend functionality or persistence was added for the ManaCampus UI.

## Dependency and shared-file warnings

- `components/home/home-contents.tsx` is a shared entry point for the main homepage and imports the ManaCampus sections; changes there can affect the homepage broadly.
- `app/globals.css` is global and affects every route; keep ManaCampus selectors scoped to `.mc-*` or the intended homepage shell.
- `lib/navigation.ts` and `components/layout/global-bottom-nav.tsx` are shared navigation files; changing labels or destinations can affect multiple layouts.
- `components/entry/entry-flow.tsx` controls the first-run experience for the whole application.

## Implementation status

- **Complete:** Scoped ManaCampus splash UI, homepage UI, supplied logo asset usage, category grid, opportunity samples, Campus to Career banner, and home navigation labels.
- **In progress:** No active scoped implementation item recorded.
- **Pending:** Full product-wide LokaSathi-to-ManaCampus rebrand, metadata/manifest/native assets review, and any real opportunity data integration are outside the current scope.
- **Unverified:** Browser visual review, native Android rendering after the latest asset swap, and production Supabase deployment state.

## Known issues and verification

- The homepage opportunity cards are explicitly sample content and are not presented as live vacancies.
- The root route still redirects to `/feeds`, as in the existing architecture.
- Existing LokaSathi references remain in out-of-scope metadata, storage keys, and internal screens.
- `npm run build` was last verified successfully on 2026-10-15 after the ManaCampus UI and asset changes.

## Non-negotiable constraints

- Keep the scope limited to the splash screen, homepage, and their branding/assets unless explicitly expanded.
- Preserve existing routes, APIs, authentication, database, business logic, integrations, and internal pages.
- Prefer minimal changes to existing files and reuse current routes/data.
- Do not treat sample opportunity content as live data.

## Next planned task

- No implementation task is currently scheduled. The next task should begin by reading this map and the relevant changelog entry, then making the smallest requested scoped change.
