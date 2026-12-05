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
- Blood donation homepage section: red-headed card below top updates bar; map ~40% of card height with markers per geotagged request (tap marker → details panel with title, hospital, "View full request" link → blood donation page); alert row per request showing blood group, units, urgency, hospital, time remaining. Renders only when ≥1 active request exists — empty-state removes card entirely. Card deliberately contains no scroll-locking code.
- App shows a loading state during session restore so signed-in users never see the login screen flash.

## Decisions, constraints & rationale

- Blood requests are posts in the existing `posts` table. 8 optional columns (blood group, units, urgency, hospital, location, expiry, status). Real ARM Hospital B+ request (2 units, critical) with Visakhapatnam coordinates (17.6898 / 83.2199), status `active`, expiry ~Dec 12. Homepage filter: status `active` + not expired; fulfilled/cancelled/expired rows auto-hide.
- **Realtime is now enabled for the `posts` table** (added to Realtime publication, database-level change only — no data/policy changes). Previously missing, so live homepage updates would not have fired without reload. Verified at DB level; socket delivery not yet observed in browser.
- Homepage section avoids scroll-lock/position code to protect the single-scroll-owner architecture.
- Session persistence: live Supabase session first (auto token refresh); durable cache fallback for OTP logins; live listener syncs sign-outs across tabs.
- Onboarding reuses profile table (applied, verified fields via migration); extended profile-save endpoint with strict validation; localStorage resume mid-flow; completion flag prevents repeat.
- Supabase env/config missing locally → production build fails on it; known config blocker, not a code issue. Typecheck + lint are verification gates (3 pre-existing image-tag warnings).
- User instruction honored in verification pass: no fake requests created, existing real request untouched.

## Open questions & assumptions

- Assumption: splash/onboarding flow is intentional UX, not a bug to remove.
- DB/query/render-code checks pass, but **browser verification still needed by user**: card + map render, marker tap panel, View link, free scrolling, Realtime update without refresh (suggest: edit status in Supabase dashboard from a second tab and watch first tab update), empty-state collapse, refresh/login persistence, feed scroll-snap.
- Only one request has coordinates → one map marker; generic camp post (second active row) shows as alert row without marker. Future requests need location + structured details to appear on map.
- Unknown: why Supabase build config is missing locally (user setup vs. repo omission).
- Email-verification flag lives only in client cache for OTP users; real email flow is future work.
- Pre-existing security findings out of scope: permissive OTP-table policies; three admin tables with RLS but no policies — candidate future pass.