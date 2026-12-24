# Nevaeh Araujo Business Hub

Unified digital flagship for every Nevaeh Araujo brand: order chamoy candy from DamGudSweets, book Houston hair services, design Eternal Bouquets, and shop lip gloss. One hub instead of four separate destinations.

Built as a Vite + React + TypeScript + Tailwind app (originally created in [Google AI Studio](https://ai.studio/apps/15f44054-89ab-478e-9ad4-8f06d6afe6b4)).

## Structure

```
├── index.html          # Vite entry
├── package.json
├── vite.config.ts
├── vercel.json         # framework + build command + output dir + SPA rewrite
├── metadata.json       # project name + description
├── public/assets/      # images served at runtime
├── src/
│   ├── components/     # Hero, Navigation, Hair/Gloss/Flowers/Sweets, Story & Reviews, FAQ, Founder Dashboard, CollabForm
│   ├── data/           # storefront data
│   ├── store/          # demo store state
│   ├── i18n/           # language context
│   ├── lib/            # storefront logic + tests
│   └── assets/images/  # source images (copied into build)
├── Nevaeh.jpg          # source portraits
└── Nevaeh-portrait.jpg
```

## Run locally

Prerequisites: Node.js

```
npm install
```

Set `GEMINI_API_KEY` in `.env.local` (copy from `.env.example`) if you need the Gemini-powered features.

```
npm run dev        # local server on port 3000
npm run build      # production build to dist/
npm run lint       # type check
```

## Deploy to Vercel

The project sits at the repo root, so a plain import works with default settings:

| Setting | Value |
|---|---|
| Framework Preset | Vite (auto-detected) |
| Build Command | `npm run build` |
| Output Directory | `dist` |

If the app uses Gemini features at runtime, add `GEMINI_API_KEY` under **Settings → Environment Variables**.

---

Demo purpose only, 100% customizable · Developed by **Arbab**
