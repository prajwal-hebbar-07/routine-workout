# Routine Workout

Local-first Turborepo scaffold with a Next.js frontend, a NestJS backend, and
Ollama Cloud access through the local Ollama daemon.

## Apps

- `apps/web` — Next.js frontend on `http://localhost:3000`
- `apps/api` — NestJS API on `http://localhost:3001/api`

The API talks to Ollama at `http://localhost:11434` and defaults to the
`minimax-m3:cloud` model.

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

Open `http://localhost:3000`. The frontend calls the NestJS endpoint at
`POST http://localhost:3001/api/chat`.

## Useful commands

```bash
pnpm build
pnpm lint
pnpm test
pnpm typecheck
```
