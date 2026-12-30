<img src="assets/icon.svg" width="64" height="64" alt="">

# Portfolio

Bilingual (Vietnamese/English) static portfolio built with Next.js, TypeScript,
Tailwind CSS and shadcn/ui, deployed to GitHub Pages.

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

1. Push this repository to GitHub.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Every push to `main` is tested and then published.

If GitHub's runners are unavailable, register a self-hosted runner and start the
workflow by hand with its label: `gh workflow run deploy.yml -f runner=<label>`.

Created in [T3 Code](https://t3.codes).
