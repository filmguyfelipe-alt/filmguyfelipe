# Cursor migration guide (Lovable.dev → local-first)

## Executive summary
This repo is a **Vite + React + TypeScript** single-page app (SPA) using **Tailwind CSS** and **shadcn-ui** components. It can run locally with plain Node/npm.

The only code-level Lovable coupling found in this codebase is:

- **`lovable-tagger`** (a dev-only Vite plugin) wired in `vite.config.ts`
- **Lovable branding/links** in `README.md` and metadata in `index.html`

There is **no Lovable runtime SDK** in `src/` (no API clients, hosted endpoints, auth, etc.) based on a repo-wide search for “lovable”.

---

## Codebase overview

### Tech stack
- **Build tool**: Vite (`vite.config.ts`)
- **UI**: React 18 + TypeScript
- **Routing**: `react-router-dom` (declared in `src/App.tsx`)
- **Styling**: Tailwind CSS (`tailwind.config.ts`, `src/index.css`)
- **UI primitives**: shadcn-ui/Radix (`src/components/ui/*`, `components.json`)
- **Animations**: `framer-motion`
- **Icons**: `lucide-react`
- **Data utilities**: TanStack Query is set up in `src/App.tsx` (even if your pages are mostly static right now)
- **Tests**: Vitest + Testing Library (`vitest.config.ts`, `src/test/*`)

### Project layout (high-level)
- **`index.html`**: HTML shell + social meta tags; mounts React at `#root`
- **`src/main.tsx`**: React entrypoint; renders `<App />`
- **`src/App.tsx`**: App shell (Toasters, TooltipProvider, QueryClientProvider) + router definitions
- **`src/pages/*`**: Route pages (Home, About, Portfolio, Services, Contact, Feed, Calendar, NotFound)
- **`src/components/*`**: Site components (Header/Footer/sections)
- **`src/components/ui/*`**: shadcn-ui components
- **`src/assets/*`**: Images referenced by pages/components (JPG/PNG)
- **`public/*`**: Static public assets (e.g. `public/placeholder.svg`)

### Routes (from `src/App.tsx`)
- `/` → `Index`
- `/about` → `About`
- `/portfolio` → `Portfolio`
- `/services` → `Services`
- `/contact` → `Contact`
- `/feed` → `ActivityFeed`
- `/calendar` → `CalendarPage`
- `*` → `NotFound`

---

## Lovable dependency audit (what was removed)

### 1) Dev-only tagger plugin
- Originally, `package.json` included **`lovable-tagger`** under `devDependencies`, and `vite.config.ts` imported `componentTagger` from `lovable-tagger` and enabled it in development.
- These references have now been **removed** so local dev does not depend on Lovable at all.

### 2) Lovable branding / metadata
- The previous Lovable-specific `README.md` has been replaced with a local-first README.
- `index.html` titles/metadata and OG/Twitter images have been updated to use FilmGuyFelipe branding and local assets instead of `lovable.dev`.

---

## Step-by-step plan: fully disconnect from Lovable (already applied in this repo)

### Step 0 — Confirm the app runs as-is locally (baseline)
From the repo root:

```bash
npm ci
npm run dev
```

- Dev server is configured for **port 5173** in `vite.config.ts`
- Open **`http://localhost:5173`**

If you prefer npm install (non-lockfile-clean), use `npm install` instead of `npm ci`.

### Step 1 — Remove `lovable-tagger` (the only real dependency)
- **Already done in this repo.** For future reference, the steps were:
  - Delete the `lovable-tagger` import and plugin usage from `vite.config.ts`.
  - Remove `lovable-tagger` from `devDependencies` in `package.json`.
  - Run `npm uninstall -D lovable-tagger` and then `npm install` to refresh the lockfile.
  - Run `npm run build` to verify everything still compiles.

### Step 2 — Remove Lovable branding + hosted metadata
- **Already done in this repo.** For future reference, the steps were:
  - Replace the Lovable-generated `README.md` with local development and deployment instructions.
  - Update `index.html` title, description, author, and social meta tags to use FilmGuyFelipe branding.
  - Point `og:image` and `twitter:image` at a local/public asset (`/placeholder.svg` initially).
  - Search the repo for “lovable” and remove any remaining non-historical references.

### Step 3 — Make local dev the “source of truth”
At this point, nothing in the codebase should depend on Lovable.

Recommended maintenance tweaks (optional):
- Rename `"name"` in `package.json` from the Lovable template (`vite_react_shadcn_ts`) to something project-specific.
- Decide on one package manager:
  - You currently have `package-lock.json` (npm) **and** `bun.lockb` (bun). If you’re standardizing, pick one and remove the other lockfile to avoid drift.

---

## Local development: how to run (after migration)

### Prereqs
- **Node.js 18+** (Node 20 LTS is a safe default)
- npm (bundled with Node)

### Commands
- **Install**: `npm ci` (preferred for consistency) or `npm install`
- **Dev server**: `npm run dev` → `http://localhost:5173`
- **Build**: `npm run build` → outputs `dist/`
- **Preview prod build**: `npm run preview`
- **Lint**: `npm run lint`
- **Test**: `npm test` (or `npm run test:watch`)

---

## Deployment notes (non-Lovable)
This is a Vite SPA; deployment is “static hosting” of `dist/`.

Key requirement for most hosts: **SPA fallback to `/index.html`** for client-side routes (so `/about` loads on refresh).

Common targets:
- **Netlify**: publish `dist/`, build `npm run build`, add SPA redirect rule (`/* /index.html 200`)
- **Vercel**: Vite build to `dist/`, ensure rewrites/fallback are configured for SPA routing
- **Cloudflare Pages / GitHub Pages**: same idea; ensure SPA routing fallback is handled

---

## Quick verification checklist (you’re fully decoupled)
- [ ] `npm run dev` starts successfully without `lovable-tagger`
- [ ] `npm run build` succeeds
- [ ] No `lovable` references remain in code/config (except any intentional historical note)
- [ ] `index.html` metadata no longer references `lovable.dev`
- [ ] The site routes (`/about`, `/portfolio`, etc.) work on refresh after you configure SPA fallback on your host

