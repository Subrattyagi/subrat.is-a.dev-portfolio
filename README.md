# Subrat Tyagi — Portfolio

Personal portfolio built with React, TypeScript, Tailwind CSS, Framer Motion, and Lucide React.

Live URL: [https://subrat.is-a.dev](https://subrat.is-a.dev)

## Run locally

```bash
npm install
npm run dev
```

## Update content

All personal and professional copy lives in `src/data/portfolio.ts`.

- Resume file: `public/Subrat_Tyagi_Resume.pdf`
- Project GitHub and live links: set `githubUrl` and `liveUrl` on each project
- Social links: `socials`

## Scripts

- `npm run dev` — start the development server
- `npm run build` — type-check and build for production
- `npm run preview` — preview the production build

## Deploy

Pushes to `main` build the site and publish it with GitHub Pages.

1. Keep the repository public if you are using a free GitHub plan.
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. After the is-a.dev domain is approved, add `subrat.is-a.dev` as the custom domain and enable **Enforce HTTPS**.

The custom domain file is `public/CNAME`.
