# KarmaOps Landing Page

Marketing site for [karmaops.co](https://karmaops.co), built with Next.js (static export) for Cloudflare Pages.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
```

Static files are written to `out/` — that folder is what Cloudflare Pages should serve.

## Cloudflare Pages

| Setting | Value |
|--------|--------|
| Build command | `npm run build` |
| Build output directory | `out` |
| Root directory | `/` (repo root) |
| Node version | 20+ |

After the first deploy, attach custom domains `karmaops.co` and `www.karmaops.co` in the Pages project, then add the DNS records Cloudflare shows in your KarmaOps Cloudflare zone.
