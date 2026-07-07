# StageMap

A production-quality web application for home staging companies to manage properties,
inventory, crews, trucks, and jobs on an interactive Google Map.

## Monorepo Structure

```
stagemap/
├── frontend/   → React + TypeScript + Vite (deploys to Vercel)
├── backend/    → Node.js + Express + TypeScript (deploys to Render)
└── README.md
```

We use a **monorepo** (one Git repo, two independent apps) instead of two separate repos
because:

1. Frontend and backend evolve together — a single PR can update an API route and the
   React code that calls it, reviewed as one change.
2. Shared documentation, issue tracking, and CI history live in one place.
3. Vercel and Render both support "root directory" settings, so each platform only
   builds the folder it cares about — you don't pay any deployment cost for the monorepo
   structure.

## Phase 1 status: Project Setup ✅

- [x] Folder structure
- [x] Frontend scaffold (Vite + React + TypeScript + Tailwind + ESLint + Prettier)
- [x] Backend scaffold (Express + TypeScript + ESLint + Prettier)
- [x] Environment variable templates for Supabase and Google Maps
- [ ] Git repository initialized (you'll do this locally — instructions below)
- [ ] Dependencies installed (you'll do this locally — instructions below)

## Getting Started Locally

```bash
# 1. Initialize git (run this once, at the stagemap/ root)
git init
git add .
git commit -m "Phase 1: project scaffold"

# 2. Install frontend dependencies
cd frontend
npm install

# 3. Install backend dependencies
cd ../backend
npm install

# 4. Copy env templates and fill in real values
cp frontend/.env.example frontend/.env
cp backend/.env.example backend/.env
```

You'll need:
- A **Supabase** project (free tier is fine) — project URL + anon key
- A **Google Maps JavaScript API** key (with Maps JavaScript API, Places API, and
  Directions API enabled in Google Cloud Console)
