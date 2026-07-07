# Rox Auto Parts — Company Website

Marketing site for ROX International Corporation, a Taiwanese auto-parts trading company (since 1976). Shows overseas customers the brands and part categories ROX offers, with a contact form.

Live: https://stevenchiang88.github.io/roxauto/

## Tech stack

- Vite + React 18 + TypeScript (strict)
- Material UI v5 (light/dark mode)
- react-router v6
- i18next (English / Español, auto-detected & persisted)
- EmailJS contact form

## Development

```bash
npm install
cp .env.example .env   # fill in EmailJS credentials
npm run dev            # local dev server
npm run build          # typecheck + production build
npm run preview        # preview the build
```

## Branches & deployment (Vercel)

- `style/frosted-glass` — airy frosted-glass look: pastel backdrop, translucent blurred white surfaces
- `style/glassmorphism` — dark-first glassmorphism: vivid gradient mesh, glass cards, neon accents

Both share the same layout/components; the look is driven by `src/theme/theme.ts` + `src/components/BackgroundDecor.tsx`.

Connected to Vercel, every pushed branch gets its own Preview Deployment URL, so each style can be reviewed side by side. After choosing one, merge it into `main` (the Production branch) and update `SITE_URL` in `src/config/site.ts` plus the URLs in `index.html`, `public/robots.txt`, `public/sitemap.xml` if the domain changes.

## SEO

Per-page titles/descriptions/canonical/Open Graph, JSON-LD Organization schema, `sitemap.xml`, `robots.txt`, and a GitHub Pages SPA fallback (`404.html`).
