# Dripnex marketing

Public site for [dripnex.app](https://dripnex.app). The hackable AI note taker.
Next.js static export on Cloudflare Pages.

Docs live in [`dripnex/docs-site`](https://github.com/dripnex/docs-site).

## Develop

```bash
pnpm install
pnpm dev
```

What’s New files live in `content/releases/vX.Y.Z.md`.

## Deploy

```bash
NEXT_PUBLIC_SITE_URL=https://dripnex.app \
NEXT_PUBLIC_DOCS_URL=https://docs.dripnex.app \
pnpm deploy
```

Pages project: `dripnex-marketing` serves https://dripnex.app and https://www.dripnex.app (preview: https://dripnex-marketing.pages.dev).

`/docs` redirects to the docs site. Apex and www are attached to this project.
