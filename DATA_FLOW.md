# Data and Integration Map

_Last verified: 2026-10-15_

## High-level request flow

```mermaid
flowchart TD
  Browser[Browser or Capacitor WebView] --> Layout[app/layout.tsx]
  Layout --> Providers[Theme, language, haptics, auth, entry, link confirmation]
  Providers --> Page[App Router page]
  Page --> Components[Feature/page components]
  Components --> Hooks[Client hooks and local state]
  Components --> Repositories[lib/db repositories]
  Repositories --> Supabase[Supabase browser client]
  Supabase --> RLS[Postgres RLS policies]
```

There are no verified Next.js route handlers or server actions in the audited tree. The normal data boundary is therefore browser component → repository → Supabase browser client → RLS.

## Entry and authentication flow

```mermaid
sequenceDiagram
  participant U as User
  participant E as EntryFlow
  participant S as SplashScreen
  participant W as Welcome/Auth UI
  participant A as AuthContext
  participant SS as sessionStorage

  U->>E: Open application
  E->>SS: Read splash/welcome/auth state
  E->>S: Show splash unless session flag exists
  S-->>E: Timer completes
  E->>W: Show welcome unless skipped/logged in
  W->>A: Send and verify local OTP/profile actions
  A->>SS: Persist AuthState
  E-->>U: Render route children
```

The active `AuthContext` accepts any six-digit OTP after the local send step and does not verify a server identity. A separate Supabase email/password auth wrapper exists under `lib/auth/` but was not observed in the provider tree.

## Page and component flow

- `app/layout.tsx` mounts the global providers and shell.
- `app/home/page.tsx` renders `HomePageContent`.
- `components/page-contents/home-content.tsx` reads auth/location and renders `StudentHomeContent`, `OfflineBanner`, and smart update notification UI.
- `StudentHomeContent` renders `HomeTopBar`, ManaCampus sections from `components/home/manacampus-home.tsx`, existing home sections, and `CustomizeHome`.
- Feature pages follow the same general page → page-content/feature component → local data or repository pattern, but not every page dependency was traced individually.

## Database reads and writes

```mermaid
flowchart LR
  UI[Client component or hook] --> Repo[lib/db/*.ts]
  Repo --> BrowserClient[lib/supabase/client.ts]
  BrowserClient --> Tables[(profiles, colleges, institutes, posts, comments, and extended site tables)]
  Tables --> Policies[003_rls.sql policies]
  Policies --> Result[typed data/error result]
  Result --> UI
```

Verified migration entities:

- `profiles`: user profile data linked to `auth.users`.
- `colleges`: education institution data.
- `institutes`: institute data.
- `posts`: feed/news content.
- `comments`: post comments.
- Extended public content tables: organizations, education resources, opportunities, services, community content, smart updates, support, and event registration records.
- `011_seed_demo_content.sql` provides repeatable database-backed demonstration content for public sections.

`002_indexes.sql` adds indexes; `001_initial_schema.sql` adds `updated_at` triggers. `lib/db/` wraps Supabase operations in typed results. Exact call sites for every repository method were not exhaustively traced.

## Authorization flow

- Profiles use `auth.uid() = id` in the migration policies.
- Posts insert/update/delete policies are owner-scoped by `author_id`.
- Comments insert/delete policies are scoped by `user_id`; public reads are enabled.
- Colleges/institutes are publicly readable and currently allow authenticated writes with unconditional checks.

The final item is an authorization risk, not a recommended design. No admin or moderator permission layer was verified.

## Homepage data flow

- Location comes from `hooks/use-location.ts`.
- Auth/profile completion comes from `lib/auth-context.tsx`.
- Static/fallback opportunity and category data comes from `lib/home-data.ts` and related student/education data modules.
- Smart updates come through `hooks/use-smart-updates.ts`, `lib/smart-updates-data.ts`, and the smart-center components.
- Home section visibility/order uses `hooks/use-home-sections.ts` and `CustomizeHome`.
- The scoped ManaCampus sample opportunity cards are UI sample data; they do not establish a live jobs API.

## Feeds, comments, saves, and sharing

```mermaid
flowchart TD
  FeedPage[Feeds page] --> FeedCards[Feed card router and card variants]
  FeedCards --> Engagement[like/comment/save/share/report handlers]
  Engagement --> Hooks[use-feed-engagement / use-saved-feeds]
  Engagement --> Repo[posts/comments repositories where connected]
  FeedCards --> External[ExternalLinkProvider]
  External --> Confirm[Outbound link confirmation]
```

Feed-specific persistence and fallback data are split between `lib/feeds-data.ts`, feed components, hooks, and Supabase repositories. The exact path for each card variant should be checked before changing a specific interaction.

## Notifications and offline behavior

- `Toaster` is mounted in `app/layout.tsx` using Sonner.
- Local toast helpers live in `hooks/use-toast.ts`.
- Smart updates are rendered through `components/smart-updates/` and `SmartCenterNotification`.
- `public/sw.js`, `public/offline.html`, and `SWRegister` provide the observed service-worker/offline path.
- No scheduled worker, push provider, email provider, or SMS provider was found.

## File uploads and external services

No file-upload handler, Supabase Storage usage, storage bucket migration, payment integration, analytics SDK, or external email/SMS integration was found in the audited tree. If later added, document its request, authentication, failure path, and secret configuration here.

## Failure paths and unverified relationships

- Repository calls expose typed errors; UI handling is feature-specific and was not exhaustively traced.
- Browser storage parsing/storage failures are generally swallowed by existing contexts/hooks.
- No App Router `error.tsx` or `not-found.tsx` was found.
- `lib/supabase/server.ts` uses a service-role key but no server caller was verified.
- `lib/auth/` Supabase Auth wrappers are present but their active usage was not verified.
- Runtime production database state, external API availability, and device-specific behavior are unverified.
