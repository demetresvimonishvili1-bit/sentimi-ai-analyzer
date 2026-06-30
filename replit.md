# სენტიმი AI (Sentimi AI)

A Georgian-language B2B SaaS dashboard for AI-powered customer review sentiment analysis — helping businesses automatically classify reviews and generate professional replies.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- Frontend: `artifacts/sentimi/src/` — React + Vite app (Georgian UI)
- API routes: `artifacts/api-server/src/routes/reviews.ts` + `dashboard.ts`
- Sentiment engine: `artifacts/api-server/src/lib/sentiment.ts`
- DB schema: `lib/db/src/schema/reviews.ts`
- API contract: `lib/api-spec/openapi.yaml`
- Theme: `artifacts/sentimi/src/index.css`

## Architecture decisions

- Sentiment analysis is rule-based (keyword matching, Georgian + English) — no external AI dependency required
- Auth is MVP client-side only (any email/password works, state in React context)
- Reviews are persisted to PostgreSQL; dashboard stats are computed live from DB aggregates
- All UI text is in Georgian (ka); Noto Sans Georgian + Inter fonts

## Product

- Login → dark premium auth screen
- Dashboard → KPI cards (total reviews, AI efficiency, automation %) + sentiment distribution bars
- AI Analyzer → paste review, pick tone, get instant sentiment classification + suggested reply, save to history
- History & Logs → full table of all processed reviews with delete
- Pricing → 3 tiers (Standard $29, Business $79, Enterprise $149)

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

_Populate as you build — sharp edges, "always run X before Y" rules._

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
