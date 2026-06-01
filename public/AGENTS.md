# Agent Instructions — Link Shortener

This is a **Next.js 16** link-shortener application. Before writing any code, read `node_modules/next/dist/docs/` for version-specific APIs — many conventions differ from older Next.js versions.

## Stack

| Layer         | Technology                                    |
| ------------- | --------------------------------------------- |
| Framework     | Next.js 16.2.6 — App Router, RSC-first        |
| Language      | TypeScript 5 (strict)                         |
| Styling       | Tailwind CSS v4 + shadcn/ui (base-luma style) |
| UI Primitives | `@base-ui/react`                              |
| Icons         | `lucide-react`                                |
| Auth          | Clerk v7 (`@clerk/nextjs`)                    |
| Database      | Neon (serverless PostgreSQL)                  |
| ORM           | Drizzle ORM                                   |

## ⚠️ MANDATORY: Read Docs Before Writing ANY Code

> **STOP. Before generating a single line of code, you MUST read the relevant file(s) in the `/docs` directory.**
> Skipping this step is not permitted. The docs define project-specific conventions that override general knowledge.

| Topic                     | File to read FIRST             |
| ------------------------- | ------------------------------ |
| Authentication / Clerk    | [`docs/auth.md`](docs/auth.md) |
| UI / Components / Styling | [`docs/ui.md`](docs/ui.md)     |

## Project Structure

```
app/              # Next.js App Router — pages, layouts, route handlers
  layout.tsx      # Root layout with ClerkProvider
  page.tsx        # Home page
  globals.css     # Tailwind v4 entrypoint
components/
  ui/             # shadcn/ui components (auto-generated — do not hand-edit)
db/
  index.ts        # Drizzle client (exported as `db`)
  schema.ts       # All table definitions
lib/
  utils.ts        # `cn()` helper
drizzle.config.ts # Drizzle Kit config
```

## Non-negotiable Rules

1. **Always `await` `params` and `searchParams`** — they are Promises in Next.js 15+.
2. **Import `useRouter` from `next/navigation`**, never `next/router`.
3. **Never use Pages Router APIs** (`getServerSideProps`, `getStaticProps`, etc.).
4. **Call `redirect()` outside `try/catch`** blocks — it throws internally.
5. **Server Components are the default** — only add `'use client'` when genuinely needed.
6. **Use `cn()` for all conditional class strings**.
7. **No raw SQL** — always use the Drizzle query builder via the `db` client.
8. **Never commit secrets** — use environment variables; `DATABASE_URL` and Clerk keys are required at runtime.
