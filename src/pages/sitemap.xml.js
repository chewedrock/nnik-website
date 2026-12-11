// nikhilnagaraj.in/sitemap.xml: every page search engines should know about, rebuilt on each deploy
// (new projects in src/content/work show up here by themselves)
import { getProjects } from '../data/projects.js';
import { SITE } from '../data/site.js';

export async function GET() {
  const projects = await getProjects();
  const urls = [
    { loc: `${SITE}/`, priority: '1.0' },
    { loc: `${SITE}/bio`, priority: '0.8' },
    { loc: `${SITE}/contact`, priority: '0.5' },
    ...projects.map((p) => ({ loc: `${SITE}/works/${p.id}`, priority: '0.7' })),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u.loc}</loc><priority>${u.priority}</priority></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
