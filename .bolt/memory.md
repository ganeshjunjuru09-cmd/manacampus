# Project memory

## Product intent & audience

- Mobile-style Next.js web app: shared page shell wrapper, fixed bottom navigation, splash/onboarding entry flow before content.
- Student/community product with a blood-donation dimension: homepage surfaces live blood requests sourced from feed posts; student pages, dashboards, forms, lists, settings, full-screen feed with scroll-snap.
- Community appears to be Visakhapatnam-based (real request data geotagged there).
- Onboarding questionnaire targets signed-in, fully profile-complete users only.
- Auth: Supabase Auth is the sole authority — Google sign-in plus OTP login (durable local cache is display-layer fallback only).

## Brand personality & voice

- Not yet established beyond global instructions in `.bolt/prompt`.

## Visual design & UX direction

- Single scroll owner architecture: shell has definite full-viewport height; main content area (`flex-1`, min-height 0) scrolls vertically, horizontal hidden, `overscroll-contain`. No per-page scroll patches.
- All scroll locking goes through a shared coordinator: overlays register locks (never direct page-style writes); every route change sweeps stale locks. Preserve in refactors — competing locks caused "scroll blocked after modal closes."
- Modals/dialogs/drawers/sheets: bounded height with internal scrolling; closing returns scroll to page.
- Bottom nav fixed to viewport, portaled outside the scroll container.
- Onboarding: single-question slides, six topics, animated transitions, progress bar, Back preserves answers, Skip, multi-select on updates question.
- Blood donation homepage section: red-headed card below top updates bar; map ~40% of card height with markers per geotagged request (tap marker → details panel with title, hospital, "View full request" link); alert row per request (blood group, units, urgency, hospital, time remaining). Renders only when ≥1 active request exists — empty-state removes card entirely. Card contains no scroll-locking code.
- New failure state: DB fetch errors show a visible amber notice ("Blood requests could not be loaded: …") instead of silently hiding the card; notice to be removed during cleanup once user confirms render.
- App shows a loading state during session restore so signed-in users never see the login screen flash.

## Decisions, constraints & rationale

- Blood requests are posts in the existing `posts` table (no dedicated table). 8 optional columns: `blood_group, units_needed, urgency, hospital, latitude, longitude, expires_at, status`. ARM Hospital B+ request (2 units, critical), Visakhapatnam coords (17.6898 / 83.2199), status `active`, expiry ~Dec 12. Filter: `category=eq.blood-request`, `status=eq.active`, expiry null-or-future; fulfilled/cancelled/expired auto-hide.
- **Root cause of "card not visible" bug (user-diagnosed via network trace):** the homepage PostgREST filter used `expires_at.gt.now()` — PostgREST rejects `now()` (SQL syntax, not a URL filter value), returning HTTP 400. Code had swallowed the error as an empty list. Fix: generate an ISO 8601 timestamp at runtime via `new Date().toISOString()` (e.g. `expires_at.gt.2026-12-05T14:30:00.000Z`); logic unchanged. Corrected query verified to return both rows including ARM Hospital. Lesson: silent error-to-empty-list handling masked real DB failures; also never report success without visual/browser proof.
- Error handling policy: database errors are logged to console and surfaced in the UI during development, never swallowed.
- Database-side checks confirmed: migration applied, all 8 columns exist, ARM row passes filter, anon SELECT via read policy, `posts` enabled for Realtime. Render path: `app/page.tsx` → `HomePageContent` (`components/page-contents/home-content.tsx`) → `StudentHomeContent` (`components/home/home-contents.tsx`).
- **Resolved risk:** env/project mismatch was the leading suspicion; actual cause was the invalid filter. Exact Supabase project still unconfirmed locally (no `.env`; hosting-provided env vars).
- Session persistence: live Supabase session first (auto token refresh); durable cache fallback for OTP logins; live listener syncs sign-outs across tabs.
- Onboarding reuses profile table; extended profile-save endpoint with strict validation; localStorage resume mid-flow; completion flag prevents repeat.
- Typecheck + lint are verification gates only (3 pre-existing image-tag warnings); not sufficient as proof of feature completion.

## Open questions & assumptions

- **Awaiting user confirmation:** homepage now shows the card with map marker, alert rows, and no amber error notice. If notice appears, its text diagnoses the next issue.
- Assumption: splash/onboarding flow is intentional UX, not a bug to remove.
- Browser verification still outstanding: marker tap panel, View link, free scrolling, Realtime update without refresh, empty-state collapse, refresh/login persistence, feed scroll-snap.
- Only one request has coordinates → one map marker; generic camp post shows as alert row without marker. Future requests need location + structured details to appear on map.
- Unknown: why Supabase build config is missing locally.
- Email-verification flag lives only in client cache for OTP users; real email flow is future work.
- Pre-existing security findings out of scope: permissive OTP-table policies; three admin tables with RLS but no policies — candidate future pass.