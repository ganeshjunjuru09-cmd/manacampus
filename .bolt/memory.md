# Project memory

## Product intent & audience

- Mobile-style web app built with Next.js: every route shares a common page wrapper, fixed bottom navigation, and a splash/"app ready" entry screen before content appears.
- Audience/end-user expectations unknown; inferred to be a mobile-first product app given bottom nav pattern.

## Brand personality & voice

- Not yet established beyond global instructions in `.bolt/prompt`.

## Visual design & UX direction

- Layout: single vertical scroll container for main content; bottom navigation fixed to viewport bottom.
- Splash screen pattern: locks document scroll (`overflow: hidden`) while visible; must explicitly restore vertical scrolling once "app ready" state is set — this lock/restore lifecycle is the confirmed root cause of earlier site-wide scroll breakage and should be preserved in any refactor of the entry screen.
- Avoid inline `style`/`class` attributes on server-rendered root elements (see `.bolt/prompt` hydration constraint).

## Decisions, constraints & rationale

- Scrolling fixes are centralized in the shared wrapper + splash-screen overflow handling, not per-page patches.
- Build uses Supabase configuration that is currently missing locally; production build fails on it. Treat Supabase env/config absence as a known blocker unrelated to UI work.
- Type checking passes and is used as the verification step before/after changes.

## Open questions & assumptions

- Assumption: splash screen is intentional UX, not a bug to remove.
- Unknown: whether horizontal scroll or nested scroll areas are needed anywhere.
- Unknown: why Supabase build config is missing locally (user setup vs. repo omission).