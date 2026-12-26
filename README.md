# quality-at-scale

Personal site and Quality Engineering publication for [ektasharma.dev](https://ektasharma.dev).

**Source:** `main` branch · **Live site:** `gh-pages` branch (GitHub Pages)

## Prerequisites

- Node.js **20+**
- npm
- Git remote: `git@github.com-ekta:iamsharmaekta/quality-at-scale.git`
- SSH host `github.com-ekta` using Ekta Sharma's GitHub key

## Install

```bash
npm install
```

## Local development

```bash
npm start
```

Default: [http://localhost:3003](http://localhost:3003)

```bash
npm run build
npm run serve
npm run typecheck
```

## Deploy

```bash
npm run deploy
```

This builds the site and pushes `gh-pages` through the `github.com-ekta` SSH host as Ekta Sharma. Custom domain: `ektasharma.dev` (`static/CNAME`).

Insights and library files with `draft: true` stay visible in local `npm start`. Production `build` and `deploy` exclude them, and the build fails if any draft page, sitemap entry, search hit, or draft markup is present in the output.

## Site structure

| Path | Purpose |
| --- | --- |
| `src/pages/` | Home, About, Advisory, Quality Leadership (`/strategy`), Automation, AI Assurance |
| `docs/insights/` | Insights blog posts (`/insights`). Drafts (`draft: true`) are local-only and never published. |
| `static/CNAME` | Custom domain (`ektasharma.dev`) |
