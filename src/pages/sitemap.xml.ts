import { getCollection } from 'astro:content';
export async function GET({ site }: any) {
  const posts = await getCollection('blog');
  const urls = ['', 'blog/', ...posts.map((p: any) => `blog/${p.id}/`)];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${new URL(u, site).href}</loc></url>`).join('\n')}\n</urlset>`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
