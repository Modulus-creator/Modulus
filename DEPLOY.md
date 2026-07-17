# Deploying Modulus

This is a standard **Next.js 14** app. It builds to fully static pages, so it
hosts cheaply and fast on Vercel (recommended), Netlify, or Cloudflare Pages.

Verified: `npm run build` compiles clean, type-checks, and prerenders all pages.
Initial JS is ~148 KB; the 3D scenes are lazy-loaded so they never block first paint.

---

## Option A — Vercel via the CLI (fastest, no GitHub needed)

```bash
npm i -g vercel      # once
vercel               # from this folder: answer the prompts, get a preview URL
vercel --prod        # publish to your production URL
```

That's it. Vercel auto-detects Next.js — no config file required.

## Option B — Vercel via GitHub (best for ongoing updates)

1. Create an empty repo on GitHub (e.g. `modulus-site`), no README.
2. From this folder:
   ```bash
   git remote add origin https://github.com/<you>/modulus-site.git
   git push -u origin main
   ```
   (A local git repo with an initial commit is already set up for you.)
3. Go to <https://vercel.com/new>, "Import" the repo, click **Deploy**.
4. Every future `git push` to `main` redeploys automatically.

---

## Custom domain (e.g. modulus3d.ca)

In the Vercel project → **Settings → Domains** → add your domain and follow the
DNS instructions (usually one `A` record or a `CNAME`). HTTPS is automatic.

## Adding project photos before or after deploy

Drop images into `public/portfolio/` using the exact filenames in
`public/portfolio/README.md`. Commit + push (Option B) or re-run `vercel --prod`
(Option A) and they go live.

## Local development

```bash
npm install
npm run dev      # http://localhost:3000
```

## Contact details live in the code

Phone and email appear in the hero, CTA, and footer. To change them, search the
`components/sections/` folder for `647` and `info@modulus3d.ca`.
