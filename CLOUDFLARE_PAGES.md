# Cloudflare Pages Setup

Use this when connecting the `TrainingJohnathan` GitHub repository to Cloudflare Pages.

- Framework preset: None / static site
- Build command: `npm run build`
- Build output directory: `website`
- Root directory: `website`

The build command refreshes `data/projects.json` from `content/projects/*.json`, then Cloudflare publishes the static portfolio.
