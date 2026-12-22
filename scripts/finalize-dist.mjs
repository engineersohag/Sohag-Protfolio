// Copies Apache rewrites into dist/ and writes the root sitemap index.
// Runs at the end of `npm run build`, after the landing and /bd builds.
import { copyFileSync, existsSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = `${root}/dist`;

if (!existsSync(`${dist}/index.html`) || !existsSync(`${dist}/bd/index.html`)) {
  console.error('Expected dist/index.html (landing) and dist/bd/index.html (portfolio).');
  process.exit(1);
}

copyFileSync(`${root}/deploy/root.htaccess`, `${dist}/.htaccess`);

const today = new Date().toISOString().slice(0, 10);
writeFileSync(
  `${dist}/sitemap-landing.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://sohagops.com/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
${['support', 'terms', 'privacy', 'refund-policy']
  .map(
    (slug) => `  <url>
    <loc>https://sohagops.com/${slug}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.3</priority>
  </url>
`,
  )
  .join('')}</urlset>
`,
);

writeFileSync(
  `${dist}/sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>https://sohagops.com/sitemap-landing.xml</loc>
    <lastmod>${today}</lastmod>
  </sitemap>
  <sitemap>
    <loc>https://sohagops.com/bd/sitemap.xml</loc>
    <lastmod>${today}</lastmod>
  </sitemap>
</sitemapindex>
`,
);

console.log('dist/.htaccess and root sitemap index written');
