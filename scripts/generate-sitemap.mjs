// Generates public/sitemap.xml from the site routes and concept project slugs.
// Runs automatically before `npm run build` (see "prebuild" in package.json).
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { CONCEPT_PROJECTS } from '../src/data/conceptProjects.js';
import { SITE_URL } from '../src/data/site.js';
import { REAL_PROJECTS } from '../src/data/realProjects.js';

const today = new Date().toISOString().slice(0, 10);
const urls = [
  { loc: '/', priority: '1.0', changefreq: 'monthly' },
  { loc: '/projects', priority: '0.8', changefreq: 'monthly' },
  ...REAL_PROJECTS.map((p) => ({ loc: `/projects/${p.slug}`, priority: '0.8', changefreq: 'monthly' })),
  ...CONCEPT_PROJECTS.map((p) => ({ loc: `/concepts/${p.slug}`, priority: '0.6', changefreq: 'yearly' })),
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${SITE_URL}${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;

const out = fileURLToPath(new URL('../public/sitemap.xml', import.meta.url));
writeFileSync(out, xml);
console.log(`sitemap.xml written with ${urls.length} URLs`);
