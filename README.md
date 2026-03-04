# FilmGuyFelipe portfolio (Vite + React)

This repo contains the FilmGuyFelipe portfolio site, built with **Vite**, **React**, **TypeScript**, **Tailwind CSS**, and **shadcn-ui**.

For a detailed architecture overview and migration notes from Lovable.dev, see **`cursor-migration.md`** in the project root.

## Tech stack

- Vite + React 18 + TypeScript
- Tailwind CSS + shadcn-ui (Radix-based UI components)
- React Router (`react-router-dom`)
- TanStack Query
- Framer Motion

## Getting started (local development)

### Prerequisites

- Node.js 18+ (Node 20 LTS recommended)
- npm

### Install dependencies

```sh
npm ci
```

If you prefer, you can use:

```sh
npm install
```

### Start the dev server

```sh
npm run dev
```

Then open `http://localhost:5173` in your browser.

## Scripts

- `npm run dev` – start the Vite dev server
- `npm run build` – create a production build in `dist/`
- `npm run preview` – preview the production build locally
- `npm run lint` – run ESLint
- `npm test` / `npm run test:watch` – run Vitest tests

## Deployment

This is a client-side rendered SPA. To deploy:

1. Run `npm run build`
2. Deploy the `dist/` folder to your static host (Netlify, Vercel, Cloudflare Pages, etc.)
3. Configure a **SPA fallback** so that all routes serve `index.html` (e.g. `/* /index.html 200` on Netlify)
