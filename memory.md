# Memory — FloodAtlas project guide & milestones

Last updated: 2026-12-03 (IST)

## What was built

1. **Adapted AGENTS.md** for FloodAtlas (PR #1 merged).
2. **Organized documentation into `docs/`** (PR #3 merged).
3. **Restructured repository into `frontend/` and `backend/`** (PR #4 merged).
4. **Backend startup & route clarity** (PR #6 merged).
5. **Unified live/mock data mode** under `NEXT_PUBLIC_USE_MOCK_API` with `<DataModeNotice />` (PR #7 merged).
6. **Cleaned up `flood-emergency-management`** and ported TypeScript config/type fixes (`next.config.ts`, `tailwind.config.ts`, `tsconfig.json`, `alerts/page.tsx`, `resources/page.tsx`, `useApi.ts`, `.gitignore`) (PR #8 merged).
7. **Cleared frontend build blockers**: typed `get`/`post`/`put` calls in `useApi.ts`, typed login response, removed leftover `frontend/src/lib/api/server/index.ts` (PR #9 merged).
8. **Mounted FloodMap on `/map`** with layer toggles, loading/empty/error states; updated `AGENTS.md` map rule (PR #10 merged).
9. **Mounted all six missing backend API route groups** (infrastructure, resources, alerts, weather, reports, stats) in `backend/src/app.ts` with controllers, route modules, auth-protected tests, and updated `backend/README.md` + `AGENTS.md` rule 5 (PR #11 merged).
10. **P1 reproducible local startup validation** (verification only, no code): env copy works, `npm run build --prefix frontend` passes, `npm run build --prefix backend` passes, `npm test --prefix backend` passes 10/10, `docker compose config` valid for all three Compose files, `node --check start.js` passes. MongoDB NOT available locally → database-backed service startup and live service requests remain unverified (documented gap per AGENTS.md rule 6).
11. **Fixed all 54 ESLint errors in frontend** (commit `4250019` to master directly).
12. **Distinguished error states from empty states in frontend data pages** (commit `bee734d` to master directly).
13. **Added data source banner and retry-with-backoff to frontend** (commit `87da35d` to master directly):
    - Enhanced `DataModeNotice.tsx` to show both mock mode (amber banner) and live API mode (green banner)
    - Added retry-with-backoff (3 attempts, 1s/2s/4s delays) to `useApi` hook
    - Frontend build passes; ESLint passes with 0 errors

## Decisions made

- Work only in `flood-emergency-management` from updated `master` going forward; no extra worktrees.
- Target `master` for all pull requests and leave merges to the author.
- Default to live API mode (`false`); mock data is explicit opt-in with a visible demo banner.
- New backend routes are protected by `authenticate`; mutations require `authorize` for Command Center/Admin where appropriate.
- Docker image build not retried (registry blocked `node:18-alpine` earlier); `docker compose up` not run (needs MongoDB).
- Error state uses existing `error` and `refresh` from `useApi` hooks — no new hook APIs needed.
- Retry logic uses 3 attempts with exponential backoff (1s, 2s, 4s delays).

## Current state

- `flood-emergency-management` is on clean `master` (commit `87da35d`).
- All verified checks pass: frontend build, frontend ESLint (0 errors), backend build, backend tests 10/10, Compose configs valid, frontend mock mode end-to-end (all 7 pages return HTTP 200).
- `memory.md` is session handoff only (untracked).

## Next session starts with

- Work only in `flood-emergency-management` from updated `master`.
- Next candidates: verify `/map` against live backend data when MongoDB is available, implement remaining P2/P3 response workflows (map interaction, alerts UI, resource allocation, reporting backed by verified endpoints).
