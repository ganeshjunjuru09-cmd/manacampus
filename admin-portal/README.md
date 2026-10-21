# Admin Portal — Portable Package

This folder contains a self-contained copy of the admin dashboard code that can be separated into its own project later.

## Structure

```
admin-portal/
  pages/          — Admin page components (Overview, APIs, Users, Content, Home, Login)
  components/     — Admin-specific providers and shared components
  lib/            — Admin auth context (login, 2FA/TOTP verification, session management)
  migrations/     — Database migrations for admin_users table
  README.md       — This file
```

## What It Controls

- **API Routes**: Create, enable/disable, and test dynamic JSON API endpoints
- **Users**: Search, edit roles, change preferences, delete accounts
- **Content**: Create/edit/delete posts, events, scholarships, jobs, organizations
- **Home Features**: Control home screen sections, cards, and CTAs
- **Platform Overview**: Live stats dashboard

## Security

- Login page at `/admin/login` with username + password + 2FA (TOTP)
- All `/admin/*` routes are guarded — unauthenticated users are redirected to login
- Session expires after 4 hours
- 2FA uses standard TOTP (RFC 6238) — compatible with Google Authenticator, Authy, etc.

## Default Credentials

- Username: `admin`
- Password: `Admin@2026`
- 2FA Secret: `JVQXG5LTMF2HKZ3F` (add to any authenticator app)

## How to Separate Into Its Own Project

1. Copy this folder to a new repository
2. Set up a Next.js project with the same dependencies (see parent `package.json`)
3. Copy the `supabase/migrations/017_admin_auth.sql` and `supabase/migrations/016_admin_api_routes.sql` migrations
4. Configure Supabase environment variables
5. The dynamic API handler at `app/api/dynamic/[path]/route.ts` is also required

## Sync Mechanism

When new features are added to the main app, the admin dashboard automatically supports them through:
- The `api_routes` table — any new database table can be exposed as an API from the dashboard
- The content manager — dynamically loads table schemas from Supabase
- The home features manager — reads/writes the `home_features` table

To add admin control for a new feature:
1. Create the database table via a Supabase migration
2. Go to Admin > API Routes > Create New API
3. Select the new table, choose columns, and save
4. The API is instantly live at `/api/dynamic/<your-path>`
