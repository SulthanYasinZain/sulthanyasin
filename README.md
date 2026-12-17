# Sulthan Yasin

Personal portfolio built with Astro and deployed as static assets on Cloudflare Workers (`sulthanyasin.dev`).

## Development

```sh
npm install
npm run dev
```

## Build and deploy

```sh
npm run build
npm run cf:dev
npm run deploy
```

- `npm run build` builds the static site into `dist/`.
- `npm run cf:dev` previews the built site locally with Wrangler.
- `npm run deploy` deploys static assets with Wrangler.
