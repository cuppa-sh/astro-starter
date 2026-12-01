# Cuppa Astro Starter

Minimal static blog and landing-page site powered by [Cuppa](https://cuppa.ai).
Articles and pages you publish in Cuppa are pulled in at build time by the
[`@cuppa-ai/astro`](https://www.npmjs.com/package/@cuppa-ai/astro) content loader.

## Environment variables

| Variable           | Value                                               |
| ------------------ | --------------------------------------------------- |
| `CUPPA_SITE_ID`    | Your Cuppa brand (site) id                          |
| `CUPPA_SITE_TOKEN` | Site read token from Cuppa, starts with `CPA_SITE_` |
| `CUPPA_API_URL`    | Optional. Defaults to `https://app.cuppa.ai`        |

The site token can only read published content for its linked brand.

If the site is linked to a Vercel project or a Cloudflare Worker or Pages
project in Cuppa, these are set on the host project for you when you save the
Astro integration.

## Deploy on Vercel

1. In Cuppa, connect Vercel and Astro under Team settings, Integrations.
2. Click **Deploy to Vercel** in the Astro tile. It clones this repo.
3. Deploy. Publishing or unpublishing in Cuppa triggers a rebuild.

## Deploy on Cloudflare

1. Fork or clone this repo and connect it to a Cloudflare Worker or Pages
   project with Git builds (build command `npm run build`, output `dist`).
2. In Cuppa, connect Cloudflare under Team settings, Integrations, and link the
   project to your brand.
3. Save the Astro integration for the brand. Cuppa writes the env vars into the
   project's build settings and rebuilds it on every publish.

## Add Cuppa to an existing Astro site

Requires Astro 5 or later.

```bash
npm i @cuppa-ai/astro
```

```ts
// src/content.config.ts
import { cuppaArticlesLoader, cuppaPagesLoader } from '@cuppa-ai/astro';
import { defineCollection } from 'astro:content';

export const collections = {
  articles: defineCollection({ loader: cuppaArticlesLoader() }),
  pages: defineCollection({ loader: cuppaPagesLoader() }),
};
```

Then add a route per collection. See `src/pages/blog/[...slug].astro` and
`src/pages/[...slug].astro` in this repo.

Article entries expose `slug`, `title`, `html`, `excerpt`, `published_at`,
`image`, `target_keyword` and `language` on `entry.data`. `render(entry)`
returns the article HTML as `<Content />`.

The loader runs at build time, so new content appears after the rebuild that
Cuppa triggers on publish.

## Local development

```bash
npm install
CUPPA_SITE_ID=... CUPPA_SITE_TOKEN=CPA_SITE_... npm run dev
```
