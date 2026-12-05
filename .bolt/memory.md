# Project memory

## Product intent & audience

- Mobile-style Next.js web app: shared page shell wrapper, fixed bottom navigation, splash/onboarding entry flow before content.
- Student/community product with a blood-donation dimension: homepage now surfaces live blood requests sourced from feed posts; student pages, dashboards, forms, lists, settings, full-screen feed with scroll-snap.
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
- Blood donation homepage section (new): red-headed card below top updates bar; map ~40% of card height with markers per geotagged request (tap marker → details + link to full request); alert row per request showing blood group, units, urgency, hospital, time remaining, View button to blood donation page. Renders only when ≥1 active request exists — no empty space reserved otherwise. Contains no scroll-locking code by design.
- App shows a loading state during session restore so signed-in users never see the login screen flash.

## Decisions, constraints & rationale

- Blood requests are posts in the existing `posts` table (no separate requests table created). 8 optional columns added via migration (blood group, units, urgency, hospital, location, expiry, status). Real ARM Hospital B+ request (2 units, critical) filled with actual details + Visakhapatnam coordinates. Section auto-hides rows marked fulfilled/cancelled/expired via live updates, no reload.
- New homepage section deliberately avoids scroll-lock/position code so it cannot interfere with the single-scroll-owner architecture.
- Session persistence: check live Supabase session first (auto token refresh); fall back to durable cache for OTP logins; live listener syncs sign-outs across tab. Profile loads via scoped server route on restore.
- Onboarding reuses profile table: three fields added via migration (applied, verified); extended profile-save endpoint with strict validation; localStorage resume mid-flow; completion flag prevents repeat.
- Supabase env/config missing locally → production build fails on it; known config blocker, not a code issue. Typecheck + lint are verification gates (3 pre-existing image-tag warnings).

## Open questions & assumptions

- Assumption: splash/onboarding flow is intentional UX, not a bug to remove.
- Visual verification still needed by user: new blood map card (scroll, marker taps), refresh/login persistence, scroll behavior per route, modals, desktop + mobile; feed scroll-snap unverified (no browser access).
- Only one request has coordinates → only one map marker; camp post shows as alert row without marker. Future requests need location + structured details to appear on map.
- Unknown: why Supabase build config is missing locally (user setup vs. repo omission).
- Email-verification flag lives only in client cache for OTP users; real email flow is future work.
- Pre-existing security findings out of scope: permissive OTP-table policies; three admin tables with RLS but no policies — candidate future pass.