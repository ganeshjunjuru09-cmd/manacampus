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
- Blood donation homepage section: red-headed card below top updates bar; map ~40% of card height with markers per geotagged request (tap marker → details panel with title, hospital, "View full request" link); alert row per request (blood group, units, urgency, hospital, time remaining). Renders only when ≥1 active request exists — empty-state removes card entirely. Card deliberately contains no scroll-locking code.
- App shows a loading state during session restore so signed-in users never see the login screen flash.

## Decisions, constraints & rationale

- Blood requests are posts in the existing `posts` table (no dedicated table — user previously couldn't find one, by design). 8 optional columns: `blood_group, units_needed, urgency, hospital, latitude, longitude, expires_at, status`. Real ARM Hospital B+ request (2 units, critical), Visakhapatnam coords (17.6898 / 83.2199), status `active`, expiry ~Dec 12. Homepage filter: status `active` + not expired; fulfilled/cancelled/expired auto-hide.
- **Recurring user complaint: blood donation card not visible on homepage.** Prior "done" report was retracted for claiming completion without visual proof. Lesson: never report success from typecheck/lint/DB checks alone; be explicit about what was and wasn't visually verified.
- Database-side checks (run against the connected Supabase instance) confirmed: migration applied, all 8 columns exist, ARM row passes filter, anon role has SELECT via read policy, `posts` enabled for Realtime. Homepage render path traced: `app/page.tsx` → `HomePageContent` (`components/page-contents/home-content.tsx`) → `StudentHomeContent` (`components/home/home-contents.tsx`); card imported/mounted below top updates bar, no feature flag/auth gate/CSS hiding, no runtime errors reported.
- **Key unresolved risk: env/project mismatch.** No `.env` in project folder — app relies on hosting-provided env vars; the exact Supabase project the deployed app talks to could not be confirmed and may differ from the one DB tools inspect. A browser-console Supabase error from the user is the fastest way to diagnose.
- Session persistence: live Supabase session first (auto token refresh); durable cache fallback for OTP logins; live listener syncs sign-outs across tabs.
- Onboarding reuses profile table (applied, verified fields via migration); extended profile-save endpoint with strict validation; localStorage resume mid-flow; completion flag prevents repeat.
- Typecheck + lint are verification gates only (3 pre-existing image-tag warnings); not sufficient as proof of feature completion.

## Open questions & assumptions

- **Top priority: why the card doesn't render for the user.** Suspected causes: (1) app pointed at a different/missing Supabase project via hosting env vars, (2) possible invalid expiry filter in web API query silently failing fetches. Await user's browser console errors / network responses.
- Assumption: splash/onboarding flow is intentional UX, not a bug to remove.
- Browser verification still outstanding: card + map render, marker tap panel, View link, free scrolling, Realtime update without refresh, empty-state collapse, refresh/login persistence, feed scroll-snap.
- Only one request has coordinates → one map marker; generic camp post (second active row) shows as alert row without marker. Future requests need location + structured details to appear on map.
- Unknown: why Supabase build config is missing locally (user setup vs. repo omission).
- Email-verification flag lives only in client cache for OTP users; real email flow is future work.
- Pre-existing security findings out of scope: permissive OTP-table policies; three admin tables with RLS but no policies — candidate future pass.