# Small Nest DIY — blog

Renter-friendly small apartment DIY. Tagline: "Small home, easy DIY, no damage."
Pinterest: https://www.pinterest.com/smallnestdiy/ (@smallnestdiy)

Astro static site. Homepage + categories from `src/data/site.json`,
blog posts are Markdown files in `src/content/blog/`.

## Publish a post (3 ways)
1. **Tell Kai** — topic or draft, Kai writes, builds and deploys.
2. **Admin panel** — `/admin` (Sveltia CMS). Needs the GitHub repo
   `khannabeelahmad1-commits/small-nest-diy` created and this code pushed;
   login with a GitHub personal access token, same as the SEO expert site.
   Until the repo exists, admin login will not work.
3. **Directly** — add a `.md` file in `src/content/blog/` with frontmatter
   (title, description, date, category, image, tags), put images in
   `public/images/`, then `npm run build` and deploy `dist/`.

## Change homepage text/images
Edit `src/data/site.json` (or use /admin → Site Settings once repo exists).
Images live in `public/images/`, referenced as `/images/name.webp`.

## Pinterest
Every post page has a "Save to Pinterest" button. Pin destination links
should point to the matching post URL, e.g.
`https://small-nest-diy.vercel.app/blog/painted-arch-rental-no-damage/`
(update domain after final deploy).

## Develop / build
```bash
npm install
npm run dev
npm run build   # outputs dist/
```

## Deploy notes
- `astro.config.mjs` site is a placeholder: https://small-nest-diy.vercel.app
  Update it (and public/robots.txt) to the real URL after first deploy.
- Free hosting: Vercel. Connect the GitHub repo for auto-deploy on commit.
