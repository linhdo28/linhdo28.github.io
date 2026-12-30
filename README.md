<img src="assets/icon.svg" width="64" height="64" alt="">

# Portfolio

Bilingual (Vietnamese/English) static portfolio built with Next.js, TypeScript,
Tailwind CSS and shadcn/ui, published to GitHub Pages.

## Develop

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

## Check

```bash
pnpm lint && pnpm typecheck && pnpm test
pnpm build        # static site in out/
pnpm exec playwright install chromium   # once
pnpm test:e2e
```

## Edit the content

- `src/content/profile.ts`: name, links, email
- `src/content/vi.ts` and `src/content/en.ts`: all page text and projects

## Deploy

```bash
pnpm site:publish   # check, build and push out/ to the gh-pages branch
```

GitHub Pages serves the `gh-pages` branch. Commit and push `main` separately.

GitHub Actions is turned off for this repository because its jobs stayed queued
and never started. `.github/workflows/deploy.yml` is ready if that is resolved:
enable Actions, then set **Settings → Pages → Source** to **GitHub Actions**.

Created in [T3 Code](https://t3.codes).
