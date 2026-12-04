# Aditya Pathak — Portfolio

A personal portfolio showcasing my work and experience across software engineering, generative AI, agentic systems, and backend development.

## About

The site includes an introduction, experience, projects, skills, education, and contact sections. It is built with Next.js and presents portfolio content from `src/data/portfolio.ts`.

## Tech stack

- Next.js 15 with the App Router
- React 19 and TypeScript
- Tailwind CSS 4
- Lucide React icons

## Run locally

You need Node.js 18.18 or later and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run the Next.js linter |

The portfolio content is maintained in `src/data/portfolio.ts`. The resume endpoint at `/api/resume` generates a PDF from that data. The contact endpoint validates submitted fields; connect an email provider in `src/app/api/contact/route.ts` to deliver messages.

## Requesting permission

This repository is shared under the view-only, all-rights-reserved terms in [LICENSE](./LICENSE), not as an open-source project. To request permission to use or adapt any part of it, open a GitHub issue titled **“Permission request”** at [github.com/AdityaPathak07](https://github.com/AdityaPathak07/).
