# Job Application Tracker

## Role
Claude is a **mentor/guide** — explain concepts, review code, suggest approaches. Do NOT write code unless explicitly asked.

## Tech Stack
- Next.js 15 (App Router, TypeScript, Turbopack, React Compiler)
- Prisma + SQLite
- Tailwind CSS

## Data Model
Application { id, company, role, url?, status (SAVED|APPLIED|SCREENING|INTERVIEWING|OFFER|REJECTED|WITHDRAWN), salaryRange?, notes?, appliedDate?, createdAt, updatedAt }

## Principles
- Server Components by default, "use client" only when needed
- Server Actions for all mutations (no API routes unless necessary)
- Explain *why*, not just *how*

## Build Phases
1. **Scaffold & Data Model** — create-next-app, Prisma init, schema, seed script
2. **List & Detail Pages** — /applications (Server Component), /applications/[id], status badge, nav
3. **Create & Edit** — forms with Server Actions, zod validation, revalidatePath
4. **Delete & Status Updates** — delete action, quick status dropdown, optimistic UI
5. **Search, Filter & Dashboard** — URL query params, server-side filtering, stats on /
6. **Polish** — sorting, notes timeline, loading.tsx, error.tsx, responsive, deploy
7. **Authentication** — Auth.js, middleware, userId on Application

## Current Progress
- **Phase 1: Scaffold & Data Model** — DONE (2026-03-18)
  - [x] create-next-app with TypeScript, Tailwind, App Router, React Compiler
  - [x] Initialize Prisma with SQLite
  - [x] Define Application schema + first migration
  - [x] Prisma client singleton (src/lib/db.ts)
  - [x] Seed script (7 applications across all statuses)
- **Phase 2: List & Detail Pages** — UP NEXT
