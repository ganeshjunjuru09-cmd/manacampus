# Technical Architecture

_Last verified: 2026-10-15_

## Rendering and entry points

`app/layout.tsx` is the only verified App Router layout. It imports `app/globals.css`, configures Inter and Noto Sans Telugu, and wraps all route content in the provider and shell tree. `app/page.tsx` redirects `/` to `/feeds`. `app/loading.tsx` supplies root loading UI.

The provider/shell order in `app/layout.tsx` is:

`ThemeProvider → LanguageProvider → HapticsSettingsProvider → AuthProvider → WelcomeLoginProvider → EntryFlow → ExternalLinkProvider → app shell`

The shell includes `MobileNav`, `MainPaddingAdjuster`, `PullToRefreshWrapper`, `SwipeNavWrapper`, `AuthGate`, `Toaster`, `CommandPalette`, and `SWRegister`.

`EntryFlow` blocks child rendering during splash and welcome phases. Splash state is stored in session storage and then the existing welcome/auth flow continues.

## Routing and composition

Routes are file-based under `app/`; there are no verified route groups or nested layouts. Page files generally compose a feature/page-content component. Dynamic detail pages use `[id]` or `[feedId]`. The complete route table is in `PROJECT_MAP.md`.

The `/home` route composes `HomePageContent`, which uses `StudentHomeContent` from `components/home/home-contents.tsx`, location and smart-update hooks, an offline banner, and the smart-center notification. The homepage imports `HomeTopBar` and the ManaCampus-specific sections in `components/home/manacampus-home.tsx`.

Shared navigation has separate default, feeds, and home variants in `components/layout/global-bottom-nav.tsx`; destinations and labels are declared in `lib/navigation.ts`.

## Frontend-to-backend boundary

The application has no verified Next.js `route.ts` handlers or server actions. The repository layer in `lib/db/` calls `getSupabaseBrowserClient()` directly from the browser. Supabase RLS is therefore the principal database authorization boundary for those calls.

`lib/supabase/server.ts` creates a service-role client, but no caller was verified during the audit. It must not be imported into client code or exposed to the browser.

The repository files are:

- `lib/db/profiles.ts`
- `lib/db/colleges.ts`
- `lib/db/posts.ts`
- `lib/db/comments.ts`
- `lib/db/types.ts`
- `lib/db/index.ts`

Repositories return typed success/error results and wrap Supabase calls. The migration notes in `docs/database-architecture.md` and `docs/mysql-migration.md` describe the intended data boundary and migration considerations.

## Authentication and authorization

The active UI uses `lib/auth-context.tsx`. It persists an `AuthState` in `sessionStorage`, models logged-out/OTP/profile/role states, accepts any six-digit OTP after a local send step, and creates a client-generated fallback user ID. `requireAuth()` opens `components/auth/auth-gate.tsx`.

A separate `lib/auth/index.ts` and `lib/auth/auth-helpers.ts` expose Supabase email/password helpers and auth-state behavior. They were not observed in the root provider tree and should be treated as a separate, currently disconnected authentication path until usage is verified.

Database RLS is defined in `supabase/migrations/003_rls.sql`:

- `profiles` is owner-scoped by `auth.uid() = id`.
- `colleges` and `institutes` are publicly readable, but authenticated insert/update/delete policies use unconditional checks.
- `posts` and `comments` are publicly readable, with owner-scoped authenticated writes.

This creates a verified authorization risk: any authenticated user can mutate the education tables under the current SQL policy design.

## State management and fetching

State is primarily local React state, context, and browser storage rather than a centralized store. Contexts include theme, language, haptics, auth, welcome-login, and external-link confirmation. Hooks cover location, online state, home sections, smart updates, feed engagement, saved feeds, blood-donation profile, protected actions, sheet dragging, and toasts.

Static and fallback data modules in `lib/` include `home-data.ts`, `feeds-data.ts`, `student-data.ts`, `volunteer-data.ts`, `service-data.ts`, `education-data.ts`, `discussion-data.ts`, `smart-updates-data.ts`, `mock-data.ts`, `support-tickets.ts`, and `lokacore-chat.ts`.

## Forms, validation, errors, and notifications

React Hook Form, Zod, and resolver packages are installed. Profile and account-related pages are expected form consumers based on the source tree, but a full field-level form audit was not performed. Database repositories return typed errors and use try/catch. Some browser-storage errors are intentionally swallowed.

`sonner` is mounted through `Toaster` in the root layout. `hooks/use-toast.ts` supports local toast behavior. `ExternalLinkProvider` confirms outbound links. No upload or Supabase Storage implementation was found. No App Router `error.tsx` or `not-found.tsx` was found in the audited tree.

## Styling and assets

Global styles live in `app/globals.css`, with Tailwind configuration in `tailwind.config.ts`. Local primitives live in `components/ui/`. Global selectors and existing `.ls-*` selectors can affect every route; the scoped ManaCampus styles use `.mc-*` selectors.

The web/Android packaging boundary is configured by `next.config.js` and `capacitor.config.ts`. `NEXT_ANDROID=1` enables static export for Capacitor. Supplied ManaCampus assets are in `public/` and `public/android/res/drawable-land-hdpi/`. Native Android splash resources also exist under `android/app/src/main/res/`.

## PWA, Android, and deployment

- `public/manifest.json`, `public/sw.js`, `public/offline.html`, and `components/layout/sw-register.tsx` provide the observed PWA/offline layer.
- `android/` is the Capacitor Android project. `scripts/patch-fs-readdir.js` is loaded only by the Android build script.
- `netlify.toml` uses `npx next build` and publishes `.next` through `@netlify/plugin-nextjs`.
- `capacitor.config.ts` identifies the native app as `in.lokasathi.app` / `LokaSathi`; this is outside the current scoped ManaCampus UI work.

## Environment configuration

`.env` and `.env.example` exist. Code references Supabase URL/key variables for browser access and a service-role key for server access. Secret values were not inspected or copied. The exact deployment-time configuration is unverified.

## Quality and verification

Package scripts provide `lint`, `typecheck`, and `build`, but no `test` script or test runner was found. The last observed `npm run build` completed successfully on 2026-10-15. Lint/typecheck/test status was not run as part of this documentation-only task. Browser and device verification remain unverified.

## Technical decisions and risks

- The project keeps feature logic in route-adjacent components and shared `lib`/`hooks` modules rather than a separate service layer.
- The responsive shell is fluid on tablet and desktop, uses `100dvh` for mobile viewport stability, and applies safe-area insets to fixed surfaces and shared detail pages.
- Direct browser Supabase access keeps the client simple but places strong responsibility on RLS.
- The active mock OTP context and dormant-looking Supabase auth wrappers create an authentication split that should be resolved before security-sensitive expansion.
- The broad education-table write policies should be reviewed before trusting the data as operator-controlled.
- The existing root redirect to `/feeds` is an architectural behavior, not a bug to change during scoped homepage work.
