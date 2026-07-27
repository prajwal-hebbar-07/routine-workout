# Routine Workout

Local-first daily workout application with a Next.js frontend, a NestJS backend,
and a profile-aware Ollama coach through the local Ollama daemon.

## Apps

- `apps/web` — daily plan, guided sessions, readiness check-ins, weekly progress,
  nutrition guidance, and local browser persistence on `http://routine.hebbars.in`
- `apps/api` — NestJS API and personalized Ollama coach on
  `http://routine.hebbars.in/api`

The API talks to Ollama at `http://localhost:11434`, defaults to the
`minimax-m3:cloud` model, and grounds coaching responses in the user's profile,
equipment, goals, recovery constraints, and current session context.

## Workout knowledge

- `knowledge/workout-source-catalog.md` — searchable extraction of the local
  workout PDFs, including their daily schedules
- `knowledge/researched-exercise-library.md` — evidence-informed exercise
  library for strength, visible abs, aerobic fitness, and flexibility
- `knowledge/home-bodyweight-5kg-dumbbells.md` — no-buy exercise menu and home
  templates using only bodyweight and 5 kg dumbbells
- `knowledge/personalized-plan-2026.md` — personalized training, walking,
  mobility, recovery, and vegetarian-nutrition plan through December 2026
- `knowledge/vegetarian-nutrition-framework.md` — dairy-and-egg vegetarian meal
  structure supporting the personalized plan and protein target

## Prerequisites

- Node.js 20.9 or newer
- pnpm 10
- [Ollama](https://ollama.com/) installed and signed in for cloud access

## Start locally

```bash
pnpm install
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env.local
ollama signin
ollama pull minimax-m3:cloud
pnpm dev
```

Open `http://routine.hebbars.in`. The frontend calls the NestJS endpoint at
`POST http://routine.hebbars.in/api/chat`.

Open `http://routine.hebbars.in/test` for the interactive test lab. It provides
video playback checks, pass/fail tracking, API health verification, application
smoke tests, notes, and a copyable QA report without changing workout history.

These uncommon ports are the project defaults. If either is ever occupied, set
`WEB_PORT` for the frontend and update `PORT`, `WEB_ORIGIN`, and
`NEXT_PUBLIC_API_URL` in the copied environment files to use another matching
pair.

## Daily use

- Open the app and log sleep, energy, and stiffness before training.
- Follow the highlighted day; Strength A/B alternates automatically and training
  volume progresses after the foundation weeks.
- Check movements off directly or use the guided player and rest timer.
- Use **Watch** beside any movement for a vetted demonstration video, numbered
  setup instructions, common form errors, and an easier variation. Videos use
  YouTube's privacy-enhanced embed and require an internet connection; the
  written guidance remains available without playback.
- Completion history, check-ins, and streaks are kept in browser local storage.
- Use Routine Coach for context-aware adjustments when recovery, stiffness, or
  scheduling changes. Ollama must be running for coaching; the plan and tracker
  continue to work without it.

## Useful commands

```bash
pnpm build
pnpm lint
pnpm test
pnpm test:videos
pnpm typecheck
```

See [the testing guide](docs/TESTING.md) for the video acceptance checklist,
mobile/offline checks, application regression cases, and release test record.
