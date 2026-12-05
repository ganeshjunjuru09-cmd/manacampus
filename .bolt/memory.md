# Project memory

## Product intent & audience

- Mobile-style Next.js web app: shared page shell wrapper, fixed bottom navigation, splash/onboarding entry flow before content.
- Student/community product: student pages, dashboards, forms, lists, settings, full-screen feed with scroll-snap.
- Onboarding questionnaire targets signed-in, fully profile-complete users only; no private data sent for unauthenticated users.
- Auth: Supabase Auth is the sole authority — Google sign-in plus OTP login (durable local cache is display-layer fallback only).

## Brand personality & voice

- Not yet established beyond global instructions in `.bolt/prompt`.

## Visual design & UX direction

- Single scroll owner architecture: shell has definite full-viewport height; main content area (`flex-1`, min-height 0) scrolls vertically, horizontal hidden, `overscroll-contain`. No per-page scroll patches.
- All scroll locking goes through a shared coordinator: overlays register locks (never direct page-style writes); every route change sweeps stale locks from unmounted overlays. Preserve this in refactors — competing locks were the root cause of "scroll blocked after modal closes."
- Modals, alert dialogs, drawers, sheets: bounded height with internal independent scrolling so long forms aren't cut off; closing returns scroll to page.
- Bottom nav fixed to viewport, portaled outside the scroll container.
- Onboarding flow: single-question slides, six topics (purpose, opportunities, work interest, events, community, updates), animated transitions, progress bar, Back preserves answers, Skip, multi-select on updates question. Splash locks document scroll only while its full-screen stages are visible and explicitly restores scrolling on handoff.
- App shows a loading state during session restore so signed-in users never see the login screen flash on refresh.

## Decisions, constraints & rationale

- Session persistence rewritten: on startup, check live Supabase session first (with automatic token refresh); fall back to long-lived durable cache (migrated from old tab-only storage) for OTP logins; live session listener syncs sign-outs/revocations across the tab. Profile loads via scoped server route on restore (profile table not readable anonymously).
- Onboarding reuses existing user profile table: three onboarding fields added via migration (applied and verified; existing rows intact); extended existing profile-save endpoint with strict validation. Mid-flow progress resumes via localStorage; completion flag on profile prevents repeat.
- Scroll fixes centralized in shared shell wrapper + coordinator, not per-page. Removed conflicting CSS rule forcing min viewport heights on shell children; updates panel fills container instead of hard viewport height.
- Supabase env/config missing locally → production build fails on it; known config blocker, not a code issue. Typecheck + lint are the verification gates (lint has only two pre-existing image-tag warnings).

## Open questions & assumptions

- Assumption: splash/onboarding flow is intentional UX, not a bug to remove.
- Hands-on verification still needed by user: refresh/login persistence, browser restart, scroll behavior on every route, modals, desktop + mobile; full-screen feed scroll-snap and fixed floating widgets are visually unverified (no browser access).
- Unknown: whether any horizontal or nested scroll areas are needed; why Supabase build config is missing locally (user setup vs. repo omission).
- Email-verification flag lives only in client cache for OTP users; wiring to a real email flow is future work.
- Pre-existing security findings left out of scope: permissive policies on OTP table; three admin tables with RLS but no policies — candidate future pass.