import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PROJECTS, SERVICES, SKILLS, BRAND } from '../landing/src/content.js';
import {
  collectionFromBody,
  firstFieldError,
  normalizeCollection,
  normalizeProject,
  normalizeService,
  normalizeSkill,
  resolveApiBase,
} from '../landing/src/contract.js';
import { withBase } from '../src/lib/withBase.js';

test('API base is an origin without a trailing slash', () => {
  assert.equal(resolveApiBase(''), '');
  assert.equal(resolveApiBase('  https://api.sohagops.com/  '), 'https://api.sohagops.com');
  assert.equal(resolveApiBase(undefined), '');
});

test('collections accept a bare array or a Laravel data envelope', () => {
  assert.deepEqual(collectionFromBody([{ id: 1 }]), [{ id: 1 }]);
  assert.deepEqual(collectionFromBody({ data: [{ id: 2 }], links: {}, meta: {} }), [{ id: 2 }]);
  assert.equal(collectionFromBody({ message: 'nope' }), null);
});

test('services normalize strings, future flags, and sort_order', () => {
  const items = normalizeCollection(
    [
      { title: 'Second', sort_order: 2, items: ['Plain item'] },
      { title: 'First', sort_order: 1, slug: 'first', number: 1, items: [{ label: 'Later', future: true }] },
      { summary: 'missing title' },
    ],
    normalizeService,
  );
  assert.equal(items.length, 2);
  assert.equal(items[0].slug, 'first');
  assert.equal(items[0].number, '01');
  assert.deepEqual(items[0].items, [{ label: 'Later', future: true }]);
  assert.deepEqual(items[1].items, [{ label: 'Plain item', future: false }]);
});

test('projects and skills drop incomplete records', () => {
  const projects = normalizeCollection(
    [{ title: 'Only a title' }, { title: 'Kept', description: 'From the API', portfolio_path: '/bd/projects/kept' }],
    normalizeProject,
  );
  assert.equal(projects.length, 1);
  assert.equal(projects[0].summary, 'From the API');
  assert.equal(projects[0].href, '/bd/projects/kept');

  const skills = normalizeCollection([{ name: 'CRM integration', summary: 'HubSpot.' }, { name: 'No summary' }], normalizeSkill);
  assert.equal(skills.length, 1);
});

test('Laravel field errors can be a string or a list', () => {
  assert.equal(firstFieldError({ email: ['Enter a valid email address.'] }, 'email'), 'Enter a valid email address.');
  assert.equal(firstFieldError({ name: 'Enter your name.' }, 'name'), 'Enter your name.');
  assert.equal(firstFieldError({}, 'message'), '');
});

test('bundled landing content covers the four services and the portfolio link', () => {
  assert.equal(SERVICES.length, 4);
  assert.deepEqual(
    SERVICES.map((service) => service.slug),
    ['workflow-integration', 'business-process-automation', 'systems-optimization', 'custom-business-solutions'],
  );
  assert.ok(SERVICES[3].items.some((item) => item.future));
  assert.ok(PROJECTS.length >= 3);
  assert.ok(SKILLS.length >= 4);
  assert.equal(BRAND.email, 'hello@sohagops.com');
  // The landing site links to its own founder page, never to /bd or sohag.sohagops.com.
  assert.equal(BRAND.portfolioUrl, '/founder');
  assert.ok(PROJECTS.every((project) => !project.href.startsWith('/bd')));
  assert.match(BRAND.positioning, /growing digital marketing agencies/);
  assert.equal(BRAND.tagline, 'Better Systems. Smarter Operations.');
});

test('public asset paths pick up the /bd base without touching absolute URLs', () => {
  assert.equal(withBase('/bd/', '/sohag.webp'), '/bd/sohag.webp');
  assert.equal(withBase('/bd/', 'projects.json'), '/bd/projects.json');
  assert.equal(withBase('/', '/resume.pdf'), '/resume.pdf');
  assert.equal(withBase('/bd/', 'https://i.postimg.cc/example.png'), 'https://i.postimg.cc/example.png');
  assert.equal(withBase('/bd/', ''), '');
});

test('Apache rules keep /bd on the portfolio app and move old portfolio URLs', () => {
  const htaccess = readFileSync(new URL('../deploy/root.htaccess', import.meta.url), 'utf8');
  assert.match(htaccess, /RewriteRule \^bd\/ bd\/index\.html \[L\]/);
  assert.match(htaccess, /RewriteRule \^\(projects\|concepts\)/);
  assert.match(htaccess, /RewriteRule \^\(projects\|concepts\)\(\/\.\*\)\?\$ \/founder \[R=301,L\]/);
  assert.doesNotMatch(htaccess, /sohag\.sohagops\.com/);
  assert.match(htaccess, /RewriteRule \^ index\.html \[L\]/);
});

test('landing requests site=main and the portfolio requests site=bd', () => {
  const landing = readFileSync(new URL('../landing/src/api.js', import.meta.url), 'utf8');
  const portfolio = readFileSync(new URL('../src/lib/siteApi.js', import.meta.url), 'utf8');
  const app = readFileSync(new URL('../landing/src/App.jsx', import.meta.url), 'utf8');
  assert.match(landing, /withSite\(path, 'main'\)/);
  assert.match(landing, /site: 'main'/);
  assert.match(app, /site=main/);
  assert.match(portfolio, /site', 'bd'/);
});

test('Netlify redirects send /bd deep links to the portfolio app, not the landing page', () => {
  const toml = readFileSync(new URL('../netlify.toml', import.meta.url), 'utf8');
  const portfolio = toml.indexOf('from = "/bd/*"');
  const landing = toml.lastIndexOf('from = "/*"');
  assert.ok(portfolio > 0 && landing > portfolio, '/bd/* must be listed before the landing catch-all');
  assert.match(toml, /to = "\/bd\/index\.html"/);
  assert.match(toml, /from = "\/projects\/\*"/);
});

test('testimonials from the admin api are normalised into review and video cards', async () => {
  const { normalizeTestimonial } = await import('../landing/src/contract.js');
  const review = normalizeTestimonial({ type: 'text', name: 'Jane', quote: 'Great work.', rating: 9, photo_url: 'https://api.sohagops.com/storage/a.jpg' });
  assert.equal(review.type, 'text');
  assert.equal(review.rating, 5);
  assert.equal(review.photo, 'https://api.sohagops.com/storage/a.jpg');

  const video = normalizeTestimonial({ type: 'video', name: 'Sam', youtube_id: 'dQw4w9WgXcQ' });
  assert.equal(video.type, 'video');
  assert.equal(video.youtubeId, 'dQw4w9WgXcQ');

  assert.equal(normalizeTestimonial({ type: 'text', name: 'No words' }), null);
  assert.equal(normalizeTestimonial({ type: 'video', name: 'Bad', youtube_id: 'x' }), null);
});
