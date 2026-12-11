// nikhilnagaraj.in/sitemap.xml: every page search engines should know about, rebuilt on each deploy
// (new projects in src/content/work show up here by themselves)
import { getProjects } from '../data/projects.js';
import { SITE } from '../data/site.js';

export async function GET() {
  const projects = await getProjects();
  const urls = [
    { loc: `${SITE}/`, priority: '1.0' },
    // the portrait, so image searches for the name can find it
    { loc: `${SITE}/bio`, priority: '0.8', image: `${SITE}/media/about/nikhil-nagaraj.webp` },
    { loc: `${SITE}/contact`, priority: '0.5' },
    ...projects.map((p) => ({ loc: `${SITE}/works/${p.id}`, priority: '0.7' })),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.map((u) => `  <url><loc>${u.loc}</loc>${u.image ? `<image:image><image:loc>${u.image}</image:loc></image:image>` : ''}<priority>${u.priority}</priority></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
