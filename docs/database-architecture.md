# Lokasathi Database Architecture

## 1. How Supabase Is Configured

The Supabase client is initialized in two places:

- **Browser client**: `lib/supabase/client.ts` — uses `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` from `.env`. This is the client used by all repository functions. It persists the auth session and auto-refreshes tokens.
- **Server client**: `lib/supabase/server.ts` — uses `SUPABASE_SERVICE_ROLE_KEY` for server-side privileged operations (e.g., seeding data, admin tasks). This client is never imported by browser code.

No credentials are hardcoded. The `.env` file is gitignored. A `.env.example` template is provided.

## 2. Database Schema

The original five tables are defined in `supabase/migrations/001_initial_schema.sql`. Migrations 004–010 extend the database to cover the complete public site, and migration 011 seeds repeatable demo content.

### profiles
| Column | Type | Notes |
|--------|------|-------|
| id | uuid PK | FK to `auth.users(id)`, ON DELETE CASCADE |
| full_name | text | |
| email | text | |
| avatar_url | text | |
| location, city, state, bio | text | |
| preferred_language | text | CHECK: en, te, hi |
| role | text | CHECK: student, volunteer, both |
| education, college, course | text | |
| skills | text[] | PostgreSQL array |
| volunteer_interests | text[] | PostgreSQL array |
| availability, date_of_birth, gender, username | text | |
| created_at, updated_at | timestamptz | Auto-updated via trigger |

### colleges
| Column | Type | Notes |
|--------|------|-------|
| id | uuid PK | DEFAULT gen_random_uuid() |
| inst_code | text UNIQUE | Prevents duplicate imports |
| name | text | |
| telugu_name | text | |
| college_type | text | CHECK: university, engineering, degree, medical, law, pharmacy |
| location, description | text | |
| courses | text[] | |
| website | text | |
| affiliated_to | text | |
| course_type | text | |
| trust_badge | text | |
| created_at, updated_at | timestamptz | |

### institutes
Same structure as colleges, with `category` and `contact` instead of `college_type` and `courses`.

### posts
| Column | Type | Notes |
|--------|------|-------|
| id | uuid PK | |
| author_id | uuid | FK to profiles, ON DELETE SET NULL |
| title, content, full_content | text | |
| image_url, thumbnail_url | text | |
| category | text | CHECK: 12 category values |
| category_label, location, source | text | |
| language | text | CHECK: en, te, hi |
| is_trending, is_live | boolean | |
| published_date, published_time | text | |
| action_href, action_label | text | |
| created_at, updated_at | timestamptz | |

### comments
| Column | Type | Notes |
|--------|------|-------|
| id | uuid PK | |
| post_id | uuid | FK to posts, ON DELETE CASCADE |
| user_id | uuid | FK to profiles, ON DELETE SET NULL |
| author_name, content | text | |
| created_at, updated_at | timestamptz | |

### Extended site schema
The extended schema now includes organizations, saved posts, likes, blood donor profiles, universities, institution details and related child records, exams, admissions, courses, books, government schemes, scholarships, internships, jobs, volunteer opportunities, donation drives, medical camps, animal welfare, emergency resources, community drives/events, legal and health resources, discussion posts/replies, reports, smart updates, support tickets, ticket messages, and event registrations. Every table has RLS enabled; public directory content is readable by anonymous and signed-in visitors, while user-owned records are scoped to `auth.uid()`.

Migration `011_seed_demo_content.sql` inserts stable demo records across every public content area using `ON CONFLICT DO NOTHING`. Private user-owned tables intentionally remain empty until real users create records.

## 3. Repository/Service Structure

```
lib/
  db/
    index.ts      — public exports, the single import point for UI
    types.ts      — application-level types (no Supabase types leaked)
    profiles.ts   — profile repository (CRUD)
    colleges.ts   — college + institute repository (CRUD + search)
    posts.ts      — post repository (CRUD + search)
    comments.ts   — comment repository (CRUD)
  supabase/
    client.ts     — browser Supabase client singleton
    server.ts     — server-side Supabase client (service role)
  auth/
    index.ts      — auth wrapper (getCurrentUser, signIn, signUp, signOut)
    auth-helpers.ts — re-exports
```

UI components import from `lib/db` and `lib/auth`, never from `lib/supabase`.

## 4. Where Database Queries Are Located

All database queries live inside the repository files:
- `lib/db/profiles.ts` — `getProfiles()`, `getProfileById()`, `getProfileByEmail()`, `createProfile()`, `updateProfile()`, `deleteProfile()`
- `lib/db/colleges.ts` — `getColleges()`, `getCollegeById()`, `searchColleges()`, `getInstitutes()`, `getInstituteById()`, `searchInstitutes()`
- `lib/db/posts.ts` — `getPosts()`, `getPostById()`, `createPost()`, `updatePost()`, `deletePost()`, `searchPosts()`
- `lib/db/comments.ts` — `getComments()`, `createComment()`, `deleteComment()`

Each function calls `getSupabaseBrowserClient()` internally, runs the query, transforms the raw row into an application type, and returns a `DbResult<T>` discriminated union.

## 5. How to Add a New Database Operation

1. Add the application-level type to `lib/db/types.ts` if needed.
2. Add the function to the relevant repository file (e.g., `lib/db/posts.ts`).
3. Export it from `lib/db/index.ts`.
4. Call it from the component: `import { getPosts } from '@/lib/db'`.

Example — adding `getPostsByCategory`:

```typescript
// In lib/db/posts.ts
export async function getPostsByCategory(category: PostCategory): Promise<DbResult<Post[]>> {
  try {
    const supabase = getSupabaseBrowserClient();
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .eq('category', category)
      .order('published_date', { ascending: false });
    if (error) return { data: null, error: toDbError(error) };
    return { data: (data ?? []).map(mapRow), error: null };
  } catch (e) {
    return { data: null, error: toDbError(e) };
  }
}
```

## 6. How College Data Is Imported

The migration creates a `colleges` table with a `UNIQUE` constraint on `inst_code`. To import data:

1. Run `supabase/migrations/001_initial_schema.sql` in the Supabase SQL Editor.
2. Use the Supabase Dashboard > Table Editor > colleges > Import, or run an `INSERT ... ON CONFLICT (inst_code) DO NOTHING` query.
3. The `inst_code` unique constraint prevents duplicate entries on re-import.

For programmatic seeding, create a script that calls the repository's `createCollege()` function — the unique constraint handles deduplication at the database level.

## 7. How RLS Works

Defined in `supabase/migrations/003_rls.sql`:

| Table | SELECT | INSERT | UPDATE | DELETE |
|-------|--------|--------|--------|--------|
| profiles | owner only | owner only | owner only | owner only |
| colleges | public (anon + auth) | authenticated | authenticated | authenticated |
| institutes | public (anon + auth) | authenticated | authenticated | authenticated |
| posts | public (anon + auth) | owner only | owner only | owner only |
| comments | public (anon + auth) | owner only | — | owner only |

- `auth.uid()` is used for ownership checks (never `current_user`).
- Owner columns (`author_id`, `user_id`) are checked in `WITH CHECK` clauses.
- Public read data (colleges, institutes, posts, comments) uses `TO anon, authenticated` so the anon-key client can read without sign-in.
- Profile operations are `TO authenticated` only — users must be signed in.

## 8. Which Parts Are Supabase-Specific

- `lib/supabase/client.ts` — `createClient` from `@supabase/supabase-js`
- `lib/supabase/server.ts` — service-role client
- `lib/auth/index.ts` — `supabase.auth.signInWithPassword()`, `signUp()`, `signOut()`, `getSession()`, `onAuthStateChange()`
- Repository files — `supabase.from('table').select()`, `.insert()`, `.update()`, `.delete()`, `.eq()`, `.ilike()`, `.maybeSingle()`
- SQL migrations — PostgreSQL-specific types (`text[]`, `timestamptz`, `gen_random_uuid()`), triggers, `auth.users` FK

## 9. What Would Need to Be Replaced When Migrating to MySQL

See `docs/mysql-migration.md` for the full migration plan.

## 10. Examples of UI Code Calling Repository Functions

```typescript
// Before (scattered Supabase calls — NOT used):
const { data } = await supabase.from('colleges').select('*');

// After (repository pattern — current approach):
import { getColleges, getCollegeById } from '@/lib/db';

const { data: colleges, error } = await getColleges();
if (error) { /* show error state */ }
// colleges is College[] — no Supabase types leaked

const { data: college } = await getCollegeById('uuid-here');
```

```typescript
// Auth — before:
const { data } = await supabase.auth.signInWithPassword({ email, password });

// Auth — after:
import { signIn } from '@/lib/auth';
const { data: session, error } = await signIn(email, password);
```
