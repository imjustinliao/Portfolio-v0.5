# Portfolio v0.5 · Justin Liao (archived)

My portfolio from 2025–2026, kept online as an archive. I designed it in Figma and built it with React, TypeScript, Vite, and Tailwind CSS.

**Live archive:** [imjustinliao.github.io/Portfolio-v0.5](https://imjustinliao.github.io/Portfolio-v0.5/)

## What changed when it was archived

The original site ran on AWS (CloudFront, WAF, Lambda, DynamoDB), with an AI chat persona ("EDOM") powered by OpenAI, a quote form on Formspree, Google Analytics, and images on Cloudflare R2.

For the archive, all of that was removed. It is now a fully static site: every image and sound lives in this repo, and it is hosted for free on GitHub Pages. The EDOM chat interface is kept as an offline demo: it looks and animates as before, but replies with a fixed message instead of calling an AI. The old backend and infrastructure code is still in the git history.

## Run it locally

```bash
cd frontend
npm install
npm run dev
```

## Deploy

Every push to `main` builds `frontend/` and publishes it through [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).
