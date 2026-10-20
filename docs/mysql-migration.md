# MySQL Migration Plan

## Architecture Overview

```
Next.js UI Components
       ↓
  Application Types (lib/db/types.ts)
       ↓
  Repository Interfaces (lib/db/*.ts)
       ↓
  Supabase Implementation (current)  →  MySQL Implementation (future)
```

The key principle: UI components import from `lib/db/index.ts` and `lib/auth/index.ts`. These exports are stable function signatures returning `DbResult<T>`. Swapping the implementation behind those signatures is the entire migration.

## Step-by-Step Migration Path

### Step 1: Create MySQL Schema

Create `lib/db/mysql/schema.sql` with MySQL-equivalent DDL:

- Replace `uuid` with `CHAR(36)` or `BINARY(16)`
- Replace `text[]` with `JSON` column type
- Replace `timestamptz` with `DATETIME` or `TIMESTAMP`
- Replace `gen_random_uuid()` with `UUID()` or application-generated UUIDs
- Replace `auth.users` FK with your own users table
- Remove PostgreSQL triggers — handle `updated_at` in application code or MySQL triggers

### Step 2: Implement MySQL Repository

Create `lib/db/mysql/` with the same function signatures:

```
lib/db/mysql/
  client.ts     — MySQL connection pool (mysql2/promise)
  profiles.ts   — same exports as lib/db/profiles.ts
  colleges.ts   — same exports as lib/db/colleges.ts
  posts.ts      — same exports as lib/db/posts.ts
  comments.ts   — same exports as lib/db/comments.ts
  index.ts      — re-exports all
```

Each function runs SQL via `mysql2/promise` and returns the same `DbResult<T>` type. The mapping functions transform raw MySQL rows to the same application types in `lib/db/types.ts`.

### Step 3: Swap the Import Source

In `lib/db/index.ts`, change the re-export source:

```typescript
// Before:
export { getColleges, ... } from './colleges';
// After:
export { getColleges, ... } from './mysql/colleges';
```

No UI component changes required — they all import from `lib/db/index.ts`.

### Step 4: Replace Auth

Create `lib/auth/mysql-auth.ts` with the same exports:
- `getCurrentUser()` — query your users table + session management
- `signIn()` — verify password hash, create session
- `signUp()` — insert user, hash password
- `signOut()` — destroy session
- `onAuthStateChange()` — replace with your session event system

Swap `lib/auth/index.ts` to re-export from the MySQL implementation.

## Supabase-Specific Features to Replace

### 1. Supabase Auth
- **Current**: `supabase.auth.signInWithPassword()`, `signUp()`, `signOut()`, `getSession()`, `onAuthStateChange()`
- **MySQL replacement**: Custom auth with bcrypt for password hashing, JWT or session-based auth, your own users table
- **Affected files**: `lib/auth/index.ts` only

### 2. Supabase Storage (if used later)
- **Current**: `supabase.storage.from('bucket')`
- **MySQL replacement**: S3, Cloudflare R2, or local file storage with a `files` table tracking metadata
- **Affected files**: Add a `lib/storage/` abstraction layer

### 3. Realtime (if used later)
- **Current**: `supabase.channel('name').on('postgres_changes', ...)`
- **MySQL replacement**: WebSocket server (Socket.io, ws) or Server-Sent Events polling
- **Affected files**: Add a `lib/realtime/` abstraction layer

### 4. PostgreSQL-Specific SQL
- **`text[]` arrays**: Replace with `JSON` columns in MySQL. Application code maps `string[]` ↔ JSON.
- **`timestamptz`**: Replace with `DATETIME`. Handle timezone conversion in application code.
- **`gen_random_uuid()`**: Replace with `UUID()` or generate UUIDs in the application layer.
- **`ILIKE`**: MySQL `LIKE` is case-insensitive by default (depending on collation).
- **`auth.uid()`**: Remove — use application-level auth context to get the current user ID.
- **Triggers**: Replace `updated_at` triggers with application-level timestamp setting (already done in repository update functions).

### 5. Row Level Security
- **Current**: PostgreSQL RLS policies enforce access control at the database level.
- **MySQL replacement**: Enforce access control in the repository layer — check user ownership in each function before returning/modifying data. This is less secure than database-level RLS, so consider a middleware or service layer that validates ownership.

## What Does NOT Change

- All UI components, pages, routing, navigation, styling, animations
- `lib/db/types.ts` — application types are database-agnostic
- Function signatures in `lib/db/index.ts` and `lib/auth/index.ts`
- The `DbResult<T>` return type pattern
- Error handling structure (`DbError` type)

## Migration Checklist

- [ ] Create MySQL schema from PostgreSQL DDL
- [ ] Implement `lib/db/mysql/*.ts` with same exports
- [ ] Implement `lib/auth/mysql-auth.ts` with same exports
- [ ] Swap imports in `lib/db/index.ts` and `lib/auth/index.ts`
- [ ] Replace `text[]` mapping with JSON mapping
- [ ] Move RLS checks into repository layer
- [ ] Test all pages — no UI changes should be needed
- [ ] Remove Supabase dependencies from package.json
