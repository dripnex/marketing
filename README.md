# Dripnex marketing

Public marketing site for [dripnex.app](https://dripnex.app). Next.js App Router, static export (`output: 'export'` in `next.config.mjs`), hosted on Cloudflare Pages.

This repo is the site, not the desktop app. Product docs: [`dripnex/docs-site`](https://github.com/dripnex/docs-site).

## Run locally

Requires [pnpm](https://pnpm.io) (`packageManager` in `package.json`). Node 22 is what CI uses.

```bash
pnpm install
pnpm dev
```

Optional env (see `.env.example`): `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_DOCS_URL`.

| Script | Command |
| --- | --- |
| `pnpm dev` | Next.js dev server |
| `pnpm typecheck` | `tsc --noEmit` |
| `pnpm build` | static export to `out/` (`prebuild` writes `public/_redirects`) |
| `pnpm start` | `next start` |
| `pnpm deploy` | build, then Wrangler deploy to Pages project `dripnex-marketing` |

What’s New copy: `content/releases/vX.Y.Z.md`.

Desktop chrome in `components/desktop/` is copied from the desktop app. Do not restyle or rename classes there; sync from desktop when the chrome changes.

## Contribute

Open a pull request against `main`. CI runs `pnpm typecheck` and `pnpm build`.

Keep marketing copy accurate. Do not invent Dripnex product claims or desktop app features.

## Deploy

Production deploy is from `main` (see `.github/workflows/deploy.yml`). Manual:

```bash
NEXT_PUBLIC_SITE_URL=https://dripnex.app \
NEXT_PUBLIC_DOCS_URL=https://dripnex-docs.pages.dev \
pnpm deploy
```

Pages project `dripnex-marketing` serves https://dripnex.app and https://www.dripnex.app (preview: https://dripnex-marketing.pages.dev). `/docs` redirects to the docs site.
