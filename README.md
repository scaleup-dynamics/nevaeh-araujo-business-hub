# Nevaeh Araujo Business Hub

Unified digital flagship for every Nevaeh Araujo brand: order chamoy candy from DamGudSweets, book Houston hair services, design Eternal Bouquets, and shop lip gloss. One hub instead of four separate destinations.

## Structure

```
Nevaeh-Araujo-business-hub/
├── Nevaeh.jpg              # source portraits
├── Nevaeh-portrait.jpg
└── nevaeh-araujo-site/     # the site: Vite + React + TypeScript + Tailwind
    ├── index.html
    ├── package.json
    ├── public/assets/      # images
    └── src/
        ├── components/     # Hero, Navigation, Hair/Gloss/Flowers/Sweets modules, CollabForm
        ├── data/           # storefront data
        └── lib/            # storefront logic + tests
```

## Run locally

Prerequisites: Node.js

```
cd nevaeh-araujo-site
npm install
```

Set `GEMINI_API_KEY` in `.env.local` (copy from `.env.example`) if you need the Gemini-powered features.

```
npm run dev        # local server on port 3000
npm run build      # production build to dist/
npm run lint       # type check
```

## Deploy to Vercel

The site lives in a subfolder, so set this in your Vercel project:

| Setting | Value |
|---|---|
| **Root Directory** | `nevaeh-araujo-site` |
| Framework Preset | Vite (auto-detected) |
| Build Command | `npm run build` |
| Output Directory | `dist` |

If the app uses Gemini features at runtime, add `GEMINI_API_KEY` under **Settings → Environment Variables**.

---

Demo purpose only, 100% customizable · Developed by **Arbab**
