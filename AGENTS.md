# FloodAtlas — Flood Risk Assessment and Response Planning

FloodAtlas helps government and NGO teams inspect flood risk, alerts, resources and reports. It is a planning application, not an official warning service. The repository name remains `flood-emergency-management`.

## Role

Work as a full-stack TypeScript engineer. Keep the distinction between sample data and operational information visible. Verify behaviour in the working tree before repeating a claim from the README or architecture diagram.

## Mandatory tech stack (do not deviate)

| Concern | Choice |
|---------|--------|
| Language | TypeScript across frontend and server |
| Frontend | Next.js 15 App Router, React 19 |
| Styling | Tailwind CSS and shared UI components |
| Maps | Leaflet and React Leaflet |
| API client | Axios, wrapped by the existing data hooks |
| Backend | Node.js and Express |
| Database | MongoDB through Mongoose |
| Authentication | JWT; enforce authorization on the server |
| Packaging | npm; separate frontend and backend manifests |
| Containers | Docker and Docker Compose |

- Do not introduce another map renderer just because a token appears in an environment example.

## Scope and priority

Use these priorities when work competes; they describe what to protect, not features already delivered.

- **P0 — trustworthy core:** login, authorized data access, flood zones and dashboard; distinguish mock, unavailable and live data.
- **P1 — reproducible integration:** validate API wiring, builds, database setup and the documented local startup path.
- **P2 — response workflows:** map interaction, alerts, resource allocation and reporting backed by verified endpoints.
- **P3 — extras:** visual polish and additional integrations after the underlying workflow works.

Cut from P3 first. Do not trade data provenance or access control for presentation.

Read the matching material before editing:

- Product and architecture: `README.md`, `docs/ARCHITECTURE.md`, `backend/README.md`.
- Containers: `docs/DOCKER.md`, then the root Compose file for the environment being changed.

UI/API rules that always apply:

- Browser components use the API or explicit mocks, never MongoDB directly.
- Client-side route guards are navigation aids, not authorization checks.
- Do not present seeded forecasts, alerts or statistics as current emergency information.

## Code standards

- Use the types in `frontend/src/types/` and reconcile API payloads with server models and enums when changing a contract.
- Serialize backend responses with `backend/src/utils/serializers.ts` (`_id`→`id`, GeoJSON Point→`{ lat, lng }`, `createdAt`→`timestamp`). Raw Mongoose documents do not satisfy the frontend contract.
- Keep shared UI in components, fetching in hooks/API clients, HTTP handling in routes/controllers, and persistence in models.
- Keep loading, empty and error states distinct. A failed request is not evidence that there are zero alerts.
- Use the server logger; never log tokens, credentials or full authentication payloads.
- Verify the smallest affected workflow and document which data source was used.

## Project structure

```
frontend/
  src/                      # App Router, components, API client, hooks and types
  public/                   # frontend static assets
  package.json              # frontend scripts and dependencies
  package-lock.json         # frontend dependency lockfile
  Dockerfile*               # frontend production and development images
  frontend.env.example      # browser-side configuration template
backend/
  src/index.ts              # middleware, route registration, database startup
  src/routes/               # user and flood-zone routers currently present
  src/controllers/          # HTTP handlers
  src/middleware/           # authentication and validation
  src/models/               # MongoDB schemas
  src/types/                # domain enums
  src/utils/                 # logger, seeder and response serializers
  package.json              # backend scripts and dependencies
  backend.env.example       # server configuration template
docs/                       # architecture and Docker guides
README.md  AGENTS.md         # root project guidance
Dockerfile orchestration: docker-compose*.yml at the repository root
```

## Functional rules (verify against the implementation)

1. **Authentication:** login and data hooks share an explicit environment switch (`NEXT_PUBLIC_USE_MOCK_API`). Default is `false` (live API). Mock login uses demo credentials locally; live login calls `POST /api/users/login` and stores `user` and `token`.
2. **Access:** every authenticated page uses `ProtectedRoute`; `login` stays public. Client-side guards are navigation aids, not authorization — verify server permissions independently of page visibility.
3. **Data selection:** `frontend/src/lib/utils/dataMode.ts` exports `USE_MOCK_API` derived from `NEXT_PUBLIC_USE_MOCK_API === 'true'`. Live API is the default. When mock mode is enabled, a visible demo banner is displayed.
4. **Map:** `frontend/src/components/maps/FloodMap.tsx` implements the Leaflet renderer. The map page mounts it and renders flood zones, infrastructure, and resources; verify rendering before calling the map functional.
5. **API coverage:** all route groups are mounted in `backend/src/app.ts` (users, flood zones, infrastructure, resources, alerts, weather, reports, stats). Requests to mounted routes require a valid JWT; requests to unknown paths return 404.
6. **Startup:** `backend/src/index.ts` listens only after MongoDB connects. An in-process app test does not prove the MongoDB-backed service starts; verify startup separately when a database is available.
7. **Seeding:** the seed Compose stack uses its own volume. Do not assume accounts or sample records exist in the development or production volume. Never reseed an existing database without approval.
8. **Verification:** exercise a real request before describing a workflow as integrated. Record what was tested and any blocker; do not silently fall back to mock results. Unit/in-process HTTP tests do not replace a request against a running service and database.

## Config (environment file shape)

```dotenv
# frontend/.env.local — copy frontend/frontend.env.example
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_USE_MOCK_API=false

# backend/.env — copy backend/backend.env.example
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/flood-emergency
JWT_SECRET=<generate-a-private-local-secret>
```

Keep secrets out of version control and `NEXT_PUBLIC_*`. Next.js embeds public values at build time: use an API address reachable from the user's browser, not a Compose service hostname. Inspect explicit Compose environment values before assuming a local env file overrides them.

## Skills

Check the task first; invoke a skill for its matching purpose.

- `/architect` — agree on a plan before non-trivial work.
- `/review` — verify a completed feature against the plan and architecture.
- `/recover` — diagnose a failure when the fix is not obvious.
- `/remember` — restore context at session start and save progress at session end.

## Deliverables checklist

Keep these current as the work progresses; do not leave them for the end.

- `README.md` — setup, entry points, data mode and verified limitations.
- `docs/ARCHITECTURE.md` — update component boundaries and data flows when they change.
- `backend/README.md` — document implemented endpoints and authentication separately from planned ones.
- `docs/DOCKER.md` and environment examples — match actual filenames, build contexts, ports and volumes.
- Verification notes — name the command, page or endpoint checked, data mode and result. The frontend package declares no `test` script. The backend has its own lockfile for reproducible installs and production Docker builds.
- **Git:** keep each change focused and route it through author review using the workflow below.

### Git workflow (every change, no exceptions)

`master` is the integration branch. Never commit or push feature work directly to `master`, and never merge your own PR. The author reviews and merges.

1. **Start from fresh master:** on a clean checkout, `git switch master && git pull --ff-only`, then create one focused branch (`feature/flood-zone-map`, `fix/...`, `docs/...`, `test/...`, `ci/...`, `chore/...`). On a dirty checkout, inspect status first. Do not pull, discard or stash someone else's work; agree on a safe starting point.
2. **Commit logical units when authorized.** Stage only task-owned changes; inspect the entire index before committing. Use imperative messages such as `docs: describe flood zone data sources`.
3. **No co-author or tool attribution in commits or PRs.** Do not add attribution trailers or bypass hooks with `--no-verify`.
4. **Complete, verify, test before the PR:** for frontend changes check the affected page and scripts from `frontend/`; for backend changes run the applicable build and tests from `backend/`. For documentation validate paths, commands and claims. Use `/review` for non-trivial features. Report blockers and check configured PR checks before claiming readiness.
5. **Raise the PR to `master` when authorized:** push the topic branch and use `gh pr create --base master` or provide the author a compare link. Explain what changed, why, how it was tested and what remains unverified.
6. **Stop and wait.** The author merges. Start the next feature only after confirmation, from an updated `master`.

## Session continuity

REQUIRED — do not skip, do not wait to be asked:

- **First action of every session:** run `/remember restore`. If `memory.md` is absent, recover state from Git and files; do not invent previous decisions.
- **Last action of every session:** run `/remember save` before closing. Keep secrets out of the handoff and obtain confirmation before replacing existing memory.
