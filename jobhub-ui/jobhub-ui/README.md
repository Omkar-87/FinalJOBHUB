# JOBHUB AI frontend

React + Vite frontend for the Spring Boot API in this repository.

## Run locally

1. Configure the backend environment variables from the repository-root `BACKEND_SETUP.md` and start Spring Boot on port 8080.
2. From this directory, run:

```bash
npm install
npm run dev
```

Vite forwards `/api/*` requests to `http://localhost:8080` during local development. The frontend stores the JWT returned by the backend and sends it as a bearer token.

## Deploy the frontend

The backend must be deployed separately from the Vercel frontend. Set this Vercel environment variable for the frontend project:

- `VITE_API_BASE_URL`: the public base URL of the deployed Spring Boot backend, with no trailing slash (for example, `https://your-backend.example.com`).

Set it for Preview and Production as needed, then redeploy. Without it, production API calls use the frontend's own domain and return Vercel 404s because Vercel does not host the Spring Boot API routes.

On the backend host, set `FRONTEND_URL` to the deployed Vercel frontend origin so browser requests pass CORS checks. Use the frontend's actual deployed origin, not a path such as `/login`.

## Sign in

The backend authenticates by username. Registration asks for a username; use the same username on the login screen. The backend roles `EMPLOYEE` and `EMPLOYER` are presented as candidate and recruiter in the UI.

## Connected screens

The frontend calls the existing authentication, company directory, candidate dashboard/profile/resume, job listing and management, application, saved-job, recruiter stats, and AI chat APIs. AI conversation history is backed by authenticated read-only routes under `/api/ai/conversations`.

The UI adapts Spring response DTOs to the shapes used by its screens in `src/lib/api.js`; route mappings are in `src/lib/endpoints.js`.

## Backend limitations reflected in the UI

- The candidate dashboard job list uses the public open-jobs endpoint; the backend does not currently calculate personalized recommendations.
- Recruiter candidate cards are derived from applicants to the recruiter's jobs; there is no global candidate search or AI match score endpoint.
- Recruiter analytics can show aggregate status counts, but the backend does not return date-based trends or applications grouped by job.
- The backend supports `OPEN` and `CLOSED` job states; it does not store a separate draft state.

Other routes marked “Coming soon” in the UI do not have screens yet.

## Routes

| Path | Screen |
| --- | --- |
| `/login`, `/register` | Authentication |
| `/companies` | Public companies directory |
| `/candidate/dashboard`, `applications`, `profile`, `resume`, `assistant` | Candidate workspace |
| `/recruiter/dashboard`, `post-job`, `jobs`, `applications`, `candidates`, `analytics`, `company` | Recruiter workspace |

## Source layout

- `src/pages/**` — screens
- `src/lib/endpoints.js` — backend route map and API base URL
- `src/lib/api.js` — HTTP client and DTO adapters
- `src/context/AuthContext.jsx` — authentication and persisted user
- `src/data/mock.js` — offline fallback data
