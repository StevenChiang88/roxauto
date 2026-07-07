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

## Branches

- `style/clean` — bright corporate look (blue accent, light-first)
- `style/industrial` — modern industrial look (safety orange, dark-first)

## SEO

Per-page titles/descriptions/canonical/Open Graph, JSON-LD Organization schema, `sitemap.xml`, `robots.txt`, and a GitHub Pages SPA fallback (`404.html`).
