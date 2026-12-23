// Copies Apache rewrites into dist/ and writes the root sitemap index.
// Runs at the end of `npm run build`, after the landing and /bd builds.
import { copyFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = `${root}/dist`;

if (!existsSync(`${dist}/index.html`) || !existsSync(`${dist}/bd/index.html`)) {
  console.error('Expected dist/index.html (landing) and dist/bd/index.html (portfolio).');
  process.exit(1);
}

copyFileSync(`${root}/deploy/root.htaccess`, `${dist}/.htaccess`);

// One HTML file per landing route, so crawlers get the route's own title,
// description and canonical URL without running JavaScript.
const { ROUTE_META, routeUrl } = await import(`${root}/landing/src/seo.js`);
const html = readFileSync(`${dist}/index.html`, 'utf8');
const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const replaceTag = (source, pattern, replacement, slug) => {
  if (!pattern.test(source)) {
    console.error(`finalize-dist: ${pattern} not found while writing ${slug}.html`);
    process.exit(1);
  }
  return source.replace(pattern, replacement);
};
for (const [slug, meta] of Object.entries(ROUTE_META)) {
  const url = routeUrl(slug);
  const title = escape(meta.title);
  const description = escape(meta.description);
  let page = html;
  page = replaceTag(page, /<title>[^<]*<\/title>/, `<title>${title}</title>`, slug);
  page = replaceTag(page, /(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${description}$2`, slug);
  page = replaceTag(page, /(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`, slug);
  page = replaceTag(page, /(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`, slug);
  page = replaceTag(page, /(<meta property="og:title" content=")[^"]*(")/, `$1${title}$2`, slug);
  page = replaceTag(page, /(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${description}$2`, slug);
  page = replaceTag(page, /(<meta name="twitter:title" content=")[^"]*(")/, `$1${title}$2`, slug);
  page = replaceTag(page, /(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${description}$2`, slug);
  writeFileSync(`${dist}/${slug}.html`, page);
}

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
${['book', 'founder', 'support', 'terms', 'privacy', 'refund-policy']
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
</sitemapindex>
`,
);

console.log('dist/.htaccess and root sitemap index written');
