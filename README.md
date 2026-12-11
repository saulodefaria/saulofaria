# Saulo Faria

My personal website—a little about me, the work I have done, and the products I have built.

Astro builds the site to static HTML and CSS with Tailwind CSS v4. The portrait and project screenshots are optimized during the build. The page ships no client-side JavaScript.

## Run locally

Use Node.js 22.23.4 or later.

```sh
npm ci
npm run dev
```

Open [localhost:4321](http://localhost:4321).

## Verify the production build

```sh
npm run typecheck
npm run build
npm run preview
```

Open [localhost:8787](http://localhost:8787) to preview the generated `dist/` directory with Wrangler locally. Press Ctrl+C to stop.

## Hosting

`npm run deploy` builds and publishes the static assets to the `saulofaria` Cloudflare Worker at `www.saulofaria.com` (and the account’s `workers.dev` preview subdomain). A Cloudflare edge Redirect Rule redirects `saulofaria.com` and plain HTTP `www.saulofaria.com` to `https://www.saulofaria.com`. The production website URL in the social metadata is set in `astro.config.mjs`.

The files in `public/fonts/` use immutable caching. When replacing a font, give it a new filename and update its CSS declaration and preload link.

## Make it yours

Feel free to copy, adapt, or reuse the code and layout for your own website. Just replace my personal content, résumé, and images with yours.
