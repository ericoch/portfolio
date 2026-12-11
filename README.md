# Personal website

A small Next.js site: a home page and a projects page, with two of the games hosted directly under `/play/`.

## Editing

| What | Where |
|---|---|
| Name, photo, footer links, nav | `app/site.ts` |
| Bio | `app/page.tsx` |
| Projects | `app/projects/projects.tsx` (logos in `public/projects/`) |
| Accent colour | `--accent` at the top of `app/global.css` |
| Hosted games | `public/play/superghost/`, `public/play/phylo/` — copies of the built `index.html` from each repo; re-copy when you update a game |

## Running locally

```
npm install
npm run dev        # http://localhost:3000
```

## Deploying

**Vercel (simplest):** push this folder to a new GitHub repo (e.g. `ericoch/portfolio`), then import it at vercel.com/new. No settings needed. Add a custom domain under the project's Domains tab, and update `url` in `app/site.ts`.

**GitHub Pages / any static host:** `STATIC_EXPORT=1 npm run build` writes a plain static site to `out/`.
