# ByteBraniacs — Hackathon Operating System

A registration-first platform for the ByteBraniacs national hackathon. Built on **Next.js 15 (App Router) · TypeScript · Tailwind · Supabase**.

This is the **core foundation** build: authentication, registration (solo + team-of-3 with unique IDs), participant dashboards, a ByteCoins ledger + leaderboard, and an admin console with one-click Excel export. It is designed to be extended phase by phase (judging, submissions, workshops, notifications, analytics).

---

## 1. Prerequisites

- Node.js 18.18+ (Node 20+ recommended)
- A free [Supabase](https://supabase.com) project

## 2. Install

```bash
npm install
```

## 3. Configure Supabase

1. Create a project at supabase.com.
2. Copy `.env.local.example` → `.env.local` and fill in:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (Project Settings → API)
3. Run the schema: open the Supabase **SQL Editor**, paste the contents of
   `supabase/migrations/0001_init.sql`, and run it. This creates all tables,
   triggers (auto profile creation, ByteCoins ledger → balance), and RLS policies.
4. (Optional) Enable **Google** as an OAuth provider under Authentication → Providers,
   and add `http://localhost:3000/callback` to the redirect allow-list.

### Make yourself an admin

After signing up once, run this in the SQL Editor:

```sql
update profiles set role = 'admin' where email = 'you@example.com';
```

## 4. Run

```bash
npm run dev
```

Open http://localhost:3000.

## 5. Project map

```
app/
  page.tsx                 Redesigned landing (registration-first)
  (auth)/login,register    Email + Google auth
  (auth)/callback          OAuth code exchange
  (dashboard)/
    dashboard              Participant home
    register-team          Solo / Team-of-3 registration form
    team                   Team overview + unique ID
    wallet                 ByteCoins balance + ledger
    leaderboard            Live team ranking
    admin/                 Stats · registrations · solo pool · ByteCoins console
  api/
    register-team          Creates team + members + unique BB2026-XXXXX id
    bytecoins/award        Admin award/deduct (writes ledger)
    admin/registrations/*  Approve / reject
    admin/export           One-click XLSX export
components/                UI primitives, landing sections, feature components
lib/supabase               Browser / server / middleware clients
lib/types/database.ts      Typed row interfaces
lib/validations.ts         Zod schemas
supabase/migrations        SQL schema
```

## 6. Roles

`participant` (default) · `core_team` · `admin` · `judge` · `mentor`.
Route protection lives in `middleware.ts`; `/admin/*` requires `admin` or `core_team`.

## 7. What's next (not in this foundation)

Submission portal, judging/rubrics, workshops + attendance, FCM/notifications,
sponsors/mentors CRUD, project gallery, analytics snapshots. The schema and design
system are structured so these slot in without rework.
