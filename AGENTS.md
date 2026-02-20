# AGENTS.md

This document provides guidance for AI agents working on this project.

## Tech Stack

- **Monorepo**: pnpm + Turborepo
- **Framework**: Next.js 16 (App Router), React 19
- **Language**: TypeScript 5.9 (strict mode)
- **Database**: PostgreSQL + Prisma 7
- **API**: Hono (apps/api)
- **UI**: Tailwind CSS 4, shadcn/ui (Radix), @tanstack/react-table
- **Validation**: Zod 4
- **Data Fetching**: SWR (admin), Server Components
- **Linter/Formatter**: Biome (extends ultracite)
- **Node**: >= 22

## Project Structure

```
apps/
  admin/       # Admin dashboard (Next.js, port 3000)
  api/         # Public API (Hono, port 3002)
  www/         # Marketing website (Next.js, port 3001)
packages/
  db/          # Prisma schema, migrations, seed
  services/    # Business logic layer
  ui/          # Shared UI components (shadcn/ui + custom)
  lib/         # Shared utilities (action, error, lang)
  i18n/        # Internationalization
  seo/         # SEO metadata
  next-config/ # Shared Next.js config
  next-form/   # Form utilities
```

## Architecture Patterns

### Service Layer (`packages/services/haivivi/<module>/`)

Each module follows this structure:

```
module/
├── service.ts   # Business logic (list, get, create, update, delete, count, group)
├── types.ts     # Types (Entity, Filter, Query, GroupField)
├── errors.ts    # Error codes
└── index.ts     # Public exports
```

- Services encapsulate **complete business logic** as **pure functions**.
- All apps (`admin`, `api`, `www`) call the same service functions and get consistent results.
- Services do **NOT** handle: authentication, session, authorization, i18n, or any request-context concerns.
- Use `buildWhereClause` helper for filter construction.
- Pagination: `page`, `size` → `skip`, `take`.
- Faceted search via `group*` functions.
- Generic includes: `SongWithIncludes<{ albums: true }>`.

### Page Structure (`apps/admin/app/(authenticated)/`)

```
route/
├── page.tsx           # Server Component: fetch data, parse searchParams
├── schema.ts          # Zod schemas for search/form validation
└── components/
    ├── data-table.tsx             # Main table (client component)
    ├── data-table-columns.tsx     # Column definitions
    ├── data-table-toolbar.tsx     # Toolbar with filters
    └── data-table-row-actions.tsx # Row actions
```

- `page.tsx` is always a **Server Component**.
- Client components use `"use client"` directive only when needed.
- Route groups: `(authenticated)`, `(unauthenticated)`.

### Server Actions

Use `makeAction` wrapper from `@repo/lib/action`:

```typescript
import { makeAction } from "@repo/lib/action";
import { deleteSong } from "@repo/services/haivivi";

export const deleteSongAction = makeAction(deleteSong);
```

Returns `ActionResult<T>`: `{ success: true, data: T } | { success: false, error: ActionError }`.

### Error Handling

- Services throw `ServiceError` (from `@repo/lib/error`) with `code`, `message`, `details`.
- `makeAction` catches errors and converts to `ActionResult<T>`.

## Conventions

### Naming

- Files: `kebab-case` (e.g. `data-table-columns.tsx`)
- Components: `PascalCase` (e.g. `SongsDataTable`)
- Functions: `camelCase` (e.g. `listSongs`)
- Types: `PascalCase` (e.g. `SongFilter`)

### Database

- IDs: CUID for string IDs
- Timestamps: `createdAt`, `updatedAt` on all models
- Enums: `ShelfStatus` (put/remove)
- Tags: PostgreSQL `String[]` arrays

### Imports (Biome)

```
// 1. Node modules
import path from "node:path";

// 2. External packages
import { z } from "zod";

// 3. Aliases (@repo/*)
import { db } from "@repo/db";

// 4. Relative paths
import { columns } from "./data-table-columns";
```

## Commands

```bash
pnpm dev          # Start all apps in dev mode
pnpm build        # Build all packages
pnpm db:push      # Push Prisma schema to database
pnpm db:migrate   # Run database migrations
pnpm db:seed      # Seed database
pnpm lint         # Lint with Biome
pnpm format       # Format with Biome
```
