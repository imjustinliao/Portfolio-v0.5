# Portfolio v0.5 · Justin Liao

My personal portfolio from 2025–2026, now kept online as an archive.

**Live archive:** [imjustinliao.github.io/Portfolio-v0.5](https://imjustinliao.github.io/Portfolio-v0.5/)

![Home page](docs/screenshots/home.webp)

## About

I designed the whole interface from scratch in Figma and built it with React, TypeScript, Vite, and Tailwind CSS. It was a home for my work and my philosophy: projects, art I've made since childhood, my thinking and writings, and EDOM, a digital version of me that visitors could talk to.

The site still looks and behaves the way it did. Only the parts that depended on paid services were retired (see [What changed](#what-changed-when-it-was-archived)).

## Screenshots

| | |
|---|---|
| ![Projects on the About page](docs/screenshots/about-projects.webp) | ![Thinking page](docs/screenshots/thinking.webp) |
| **About:** projects in four categories, on frosted-glass cards | **Thinking:** philosophy, life principles, writings, inspirations |
| ![Art gallery](docs/screenshots/arts-gallery.webp) | ![EDOM chat](docs/screenshots/edom-chat.webp) |
| **Arts:** a gallery of 71 pieces, from childhood to now | **EDOM:** the chat with my digital twin (now an offline demo) |

## Features

- **Pages:** Home, About (Leadership, Intuitive Arts, Technical Projects, Content Creation), Arts, Thinking, and long-form writings.
- **Liquid-glass cards** that stay frosted until you hover, then reveal the image with a glowing border.
- **Settings panel** with a live clock and focus timer, a custom theme color, and the EDOM chat.
- **Sound design:** a background music playlist and interaction sound effects (made with ElevenLabs), with a mute toggle.
- **Details:** a custom cursor, image and audio preloading, slideshows, and a responsive layout from phone to desktop.

## How it originally worked

From 2025 to 2026 the site ran as a serverless full-stack app on AWS, defined with AWS CDK:

```mermaid
flowchart LR
  V[Visitor] --> CF[CloudFront + WAF]
  CF --> S3[S3: the website]
  CF -- "/api/chat + secret header" --> L[Lambda]
  L --> AI[OpenAI]
  L --> DB[(DynamoDB: chat history)]
```

- **One front door.** All traffic went through CloudFront, with AWS WAF handling rate limiting and managed security rules.
- **A hidden API.** The chat Lambda answered only requests carrying a secret header that CloudFront added, so nobody could call it directly.
- **EDOM** used OpenAI (`gpt-4o-mini`) with a long persona prompt about my background and philosophy, and saved each conversation in DynamoDB so it could remember context.
- **Other services:** project images on Cloudflare R2, a quote-submission form on Formspree, and Google Analytics.

The full-stack version of the code is preserved at commit [`b91ea3f`](https://github.com/imjustinliao/Portfolio-v0.5/tree/b91ea3f).

## What changed when it was archived

In December 2026 I moved on to a new site, so this one became a free, static archive:

- **Hosting:** GitHub Pages, deployed by [GitHub Actions](.github/workflows/deploy.yml) on every push to `main`. No servers and no bills.
- **EDOM:** the same interface, but it now replies with a fixed message instead of calling an AI.
- **Removed:** the AWS backend and infrastructure, OpenAI, the Formspree quote form, and Google Analytics.
- **Images:** moved from Cloudflare R2 into the repo and resized for the web (900 MB → 65 MB).

## Tech stack

React 19 · TypeScript · Vite 7 · Tailwind CSS 3 · React Router · react-markdown · GitHub Actions + GitHub Pages

*Originally also:* AWS CDK · Lambda (Node.js 22) · DynamoDB · CloudFront · WAF · S3 · OpenAI API

## Run it locally

```bash
cd frontend
npm install
npm run dev
```

## Project structure

```
frontend/
  src/pages/        Home, About, Arts, Thinking, writings
  src/components/   Navbar, Hero, ProjectCard, SettingsOverlay, EdomChat, ...
  src/data/         projects.ts and artworks.ts (all site content)
  public/           images, audio, and UI icons
docs/screenshots/   images used in this README
```
