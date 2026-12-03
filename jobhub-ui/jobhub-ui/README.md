# JOBHUB AI — React + Vite frontend

Built from your Stitch export ("Obsidian Editorial" design system), 15 screens, with animated page transitions.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
```

`vite.config.js` proxies `/api/*` to `http://localhost:8080` (your Spring Boot app), so no CORS setup is needed in dev.

## Connect your backend — one file

Open **`src/lib/endpoints.js`** and paste each URL next to its `// TODO`. Every entry documents the HTTP method,
what the UI sends and what it expects back. While an endpoint is `''`, that screen keeps using the mock data in
`src/data/mock.js`, so you can wire things up one endpoint at a time.

- JWT: after login the token is stored and sent as `Authorization: Bearer <token>` (see `src/lib/api.js`).
- Roles: login response `user.role` = `CANDIDATE` | `RECRUITER` (the `ROLE_` prefix is stripped automatically).
- **Demo mode** (login endpoint empty): any credentials work. An email containing `recruit` opens the recruiter side.

## Routes

| Path | Screen |
| --- | --- |
| `/login`, `/register` | Auth |
| `/companies` | Public companies directory |
| `/candidate/dashboard` `applications` `profile` `resume` `assistant` | Candidate workspace |
| `/recruiter/dashboard` `post-job` `jobs` `applications` `candidates` `analytics` `company` | Recruiter workspace |
| `/candidate/{jobs,saved,recommendations,settings}`, `/recruiter/settings` | "Coming soon" placeholders (no screen in the export) |

## Page transitions

`src/components/AnimatedOutlet.jsx` (fade + slide, edit the `variants`), `RouteProgress.jsx` (top bar),
and the sliding sidebar highlight in `CandidateLayout.jsx` / `RecruiterLayout.jsx`.

## Where things live

- `src/pages/**` — one file per screen. The comment block at the top of each component says which endpoint it reads and the shape it expects.
- `src/data/mock.js` — mock data; the **shape** of each export is the shape your API should return.
- `src/context/AuthContext.jsx` — login / register / logout + persisted user.
