# Project memory

## Product intent & audience

- ManaCampus: Next.js web app (shared page shell, fixed bottom nav, splash/onboarding) plus an Expo mobile app in `apps/mobile`.
- Student/community product with a blood-donation dimension: homepage surfaces live blood requests from feed posts; student pages, dashboards, forms, lists, settings, full-screen feed with scroll-snap.
- Community appears Visakhapatnam-based (geotagged request data).
- Onboarding questionnaire targets signed-in, fully profile-complete users only.
- Auth: Supabase Auth is the sole authority — Google sign-in plus OTP login (durable local cache is display-layer fallback only).

## Brand personality & voice

- Not yet established beyond global instructions in `.bolt/prompt`.

## Visual design & UX direction

- Single scroll owner architecture: shell has definite full-viewport height; main content area (`flex-1`, min-height 0) scrolls vertically, horizontal hidden, `overscroll-contain`. No per-page scroll patches.
- All scroll locking via a shared coordinator: overlays register locks (never direct page-style writes); every route change sweeps stale locks. Preserve in refactors — competing locks caused "scroll blocked after modal closes."
- Modals/dialogs/drawers/sheets: bounded height with internal scrolling; closing returns scroll to page.
- Bottom nav fixed to viewport, portaled outside the scroll container.
- Onboarding: single-question slides, six topics, animated transitions, progress bar, Back preserves answers, Skip, multi-select updates question.
- Blood donation homepage section: red-headed card below top updates bar; map ~40% of card height with markers per geotagged request (tap marker → details panel with title, hospital, "View full request" link); alert row per request (blood group, units, urgency, hospital, time remaining). Renders only when ≥1 active request exists — empty-state removes card entirely. No scroll-locking code in card.
- DB fetch errors show a visible amber notice ("Blood requests could not be loaded: …") instead of silently hiding the card; remove during cleanup once user confirms render.
- Loading state during session restore so signed-in users never see the login screen flash.

## Decisions, constraints & rationale

- Blood requests are posts in the existing `posts` table (no dedicated table). 8 optional columns: `blood_group, units_needed, urgency, hospital, latitude, longitude, expires_at, status`. Filter: `category=eq.blood-request`, `status=eq.active`, expiry null-or-future. ARM Hospital B+ request (2 units, critical), Visakhapatnam coords (17.6898 / 83.2199).
- **PostgREST pitfall (fixed):** `expires_at.gt.now()` returns HTTP 400 (`now()` is SQL, not a URL filter). Generate ISO 8601 at runtime via `new Date().toISOString()`. Lesson: silent error-to-empty-list handling masked real DB failures; never report success without visual/browser proof.
- Error handling policy: DB errors are logged to console and surfaced in UI during development, never swallowed.
- Render path: `app/page.tsx` → `HomePageContent` (`components/page-contents/home-content.tsx`) → `StudentHomeContent` (`components/home/home-contents.tsx`).
- Exact Supabase project still unconfirmed locally (no `.env`; hosting-provided env vars).
- Session persistence: live Supabase session first (auto token refresh); durable cache fallback for OTP logins; live listener syncs sign-outs across tabs.
- Onboarding reuses profile table; extended profile-save endpoint with strict validation; localStorage resume mid-flow; completion flag prevents repeat.
- Typecheck + lint are verification gates only (3 pre-existing image-tag warnings); not sufficient proof of feature completion.
- **Expo/EAS (apps/mobile):** config solely in `app.json` (no app.config.js/ts). Invalid placeholder `extra.eas.projectId: "manacampus"` removed; `expo config --json` programmatically verified `extra.eas: null`; slug/name/package untouched. Terminal `eas-cli whoami` = not logged in — no Expo session token in sandbox.
- **EAS blocker is server-side:** Expo's servers hold a malformed project record for slug `manacampus` (invalid-UUID ID), causing "Project already linked" before local config is read. Fix requires user: delete the broken project at expo.dev, or contact Expo support for server-side deletion. Then `eas-cli login` + `eas-cli init --non-interactive --account ganeshjunjuru` locally (init writes the real UUID), or provide an access token for this terminal. Build command: `EAS_NO_VCS=1 npx eas-cli build -p android --profile preview --non-interactive`. Verify UUID format before building; never invent a UUID or reuse the slug.
- Bolt's terminal lacks grep/cut/head — use Node.js scripts for inspection.

## Open questions & assumptions

- **Awaiting user confirmation:** homepage shows the blood-request card with map marker, alert rows, and no amber notice.
- Awaiting user: deletion of the stale `manacampus` project on Expo's servers (dashboard/support), then local `eas init` or an access token. Slug link does not imply a valid UUID.
- Outstanding browser verification: marker tap panel, View link, free scrolling, Realtime update without refresh, empty-state collapse, refresh/login persistence, feed scroll-snap.
- Only one request has coordinates → one map marker; other posts appear as alert rows only. Future requests need location + structured details for map.
- Unknown: why Supabase build config is missing locally.
- Email-verification flag lives only in client cache for OTP users; real email flow is future work.
- Pre-existing security findings out of scope: permissive OTP-table policies; three admin tables with RLS but no policies — candidate future pass.