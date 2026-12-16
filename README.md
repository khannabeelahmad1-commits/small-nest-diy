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

## Affiliate links (Amazon Associates)
- The affiliate tag lives in ONE place: `affiliateTag` in
  `src/data/site.json` (also editable in /admin → Site Settings).
  It is the real Associates Store ID `smallnestdiy-20` (account created
  16 Dec 2026; 3 qualifying sales needed within 180 days).
- To change it later, replace that one value, rebuild and redeploy. Every
  affiliate link on the homepage and in posts updates automatically —
  links are built as `https://www.amazon.com/s?k=<search>&tag=<affiliateTag>`.
- Per-post products: add a `shop:` list in the post frontmatter
  (label / search / note), or use /admin → Blog Posts → "Shop the look".
  Links are Amazon *searches*, not specific products, so no prices or
  ratings are promised. They render with
  `rel="nofollow sponsored noopener"` and a disclosure line at the top
  of the post. Homepage favourites come from `shopFavourites` in site.json.
- Disclosure page: `/affiliate-disclosure/` (linked in the footer).
  Amazon requires the Associates disclosure on the site — keep it live.
- Rules to stay safe:
  - Pins should link to the BLOG POST, not directly to Amazon.
    Direct Amazon affiliate links in Pins/emails/offline material can
    break Amazon's rules; the blog post carries the disclosure.
  - Never click your own affiliate links or ask friends/family to buy
    through them — Amazon can close the account.
  - Do not state prices, discounts or ratings from Amazon in posts
    (they change; Amazon restricts this). Our posts use estimates only.
  - Amazon usually requires 3 qualifying sales within 180 days of
    signup, so apply once the blog + Pinterest traffic is flowing.
