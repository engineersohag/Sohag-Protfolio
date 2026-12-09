import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { CONCEPT_PROJECTS } from '../src/data/conceptProjects.js';
import { CONCEPT_PROJECTS_EXTRA } from '../src/data/conceptProjectsExtra.js';
import { REAL_PROJECTS } from '../src/data/realProjects.js';
import { FILTER_IDS, REAL_PROJECT_GROUPS, PROJECT_FILTERS } from '../src/data/projectGroups.js';
import { STATS, INDUSTRIES } from '../src/data/stats.js';
import { CONTACT } from '../src/data/site.js';

const root = new URL('../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');
const exists = (p) => existsSync(new URL(p, root));

test('brand logo assets exist and are wired into the page head', () => {
  for (const f of [
    'public/brand/logo-mark.svg', 'public/brand/logo-horizontal-light.svg', 'public/brand/logo-horizontal-dark.svg',
    'public/brand/logo-horizontal-light.png', 'public/brand/logo-horizontal-dark.png',
    'public/brand/icon-192.png', 'public/brand/icon-512.png', 'public/favicon.svg', 'public/favicon.ico',
    'public/apple-touch-icon.png', 'public/site.webmanifest', 'public/og-image.jpg',
  ]) assert.ok(exists(f), f);
  const html = read('index.html');
  for (const ref of ['/favicon.svg', '/favicon.ico', '/apple-touch-icon.png', '/site.webmanifest', 'og-image.jpg'])
    assert.ok(html.includes(ref), ref);
  assert.ok(!html.includes('portfolio-logo.png'), 'old favicon removed');
});

test('public email is sohag.devmail@gmail.com everywhere', () => {
  assert.equal(CONTACT.email, 'sohag.devmail@gmail.com');
  const walk = (dir) => readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
  const files = [...walk(new URL('src', root).pathname.replace(/^\/([A-Za-z]:)/, '$1')), 'index.html', 'README.md', '.env.example']
    .map((f) => (f.includes(':') || f.startsWith('/') ? f : new URL(f, root)));
  for (const f of files) {
    const text = readFileSync(f, 'utf8');
    assert.doesNotMatch(text, /engineer\.sohag\.cse@|arfanratul46@/, String(f));
  }
  assert.match(read('index.html'), /sohag\.devmail@gmail\.com/);
  assert.match(read('.env.example'), /CONTACT_RECEIVER_EMAIL=sohag\.devmail@gmail\.com/);
});

test('WhatsApp link uses the correct number and prefilled message', async () => {
  const { whatsappUrl } = await import('../src/lib/whatsapp.js');
  const url = new URL(whatsappUrl());
  assert.equal(url.origin + url.pathname, 'https://wa.me/8801750965595');
  assert.equal(url.searchParams.get('text'), 'Hello Sohag, I visited your portfolio and would like to discuss a project.');
});

test('18 new concepts cover trading, social and automation as requested', () => {
  assert.equal(CONCEPT_PROJECTS_EXTRA.length, 18);
  const count = (g) => CONCEPT_PROJECTS_EXTRA.filter((p) => p.groups[0] === g).length;
  assert.equal(count('fintech'), 5);
  assert.equal(count('social'), 5);
  assert.equal(CONCEPT_PROJECTS_EXTRA.filter((p) => p.groups.includes('ai') && p.groups[0] !== 'fintech' && p.groups[0] !== 'social').length, 8);
  for (const p of CONCEPT_PROJECTS_EXTRA) {
    assert.ok(p.ux && p.architecture?.length >= 3, `${p.slug} has UX + architecture`);
  }
  for (const p of CONCEPT_PROJECTS_EXTRA.filter((c) => c.groups[0] === 'fintech')) assert.ok(p.palette.dark, `${p.slug} uses dark trading UI`);
});

test('every project maps to valid filter groups and every filter has projects', () => {
  const all = [...CONCEPT_PROJECTS, ...REAL_PROJECTS];
  for (const p of all) {
    assert.ok(p.groups?.length, p.slug);
    for (const g of p.groups) assert.ok(FILTER_IDS.includes(g), `${p.slug}: ${g}`);
  }
  for (const groups of Object.values(REAL_PROJECT_GROUPS)) for (const g of groups) assert.ok(FILTER_IDS.includes(g));
  const labels = PROJECT_FILTERS.map((f) => f.label);
  assert.deepEqual(labels, ['All Projects', 'Web Applications', 'FinTech & Trading', 'AI & Automation', 'Social Platforms', 'E-commerce', 'Education']);
  for (const id of FILTER_IDS) {
    const n = all.filter((p) => p.groups.includes(id)).length + Object.values(REAL_PROJECT_GROUPS).filter((g) => g.includes(id)).length;
    assert.ok(n > 0, `${id} has projects`);
  }
});

test('Hi-Tech IT Institute is a real project with live, platform and planned features separated', () => {
  const p = REAL_PROJECTS.find((r) => r.slug === 'hi-tech-it-institute');
  assert.ok(p);
  assert.equal(p.url, 'https://hi-techit.institute/');
  assert.ok(p.live.length && p.platform.length && p.planned.length);
  assert.ok(p.planned.some((x) => /multi-branch/i.test(x)), 'multi-branch is listed as planned, not live');
  assert.ok(!p.live.some((x) => /multi-branch|mobile app|attendance/i.test(x)), 'unverified features are not listed as live');
  for (const g of p.gallery) assert.ok(exists(`public${g.src}`), g.src);
});

test('hero statistics match real portfolio data', () => {
  const json = JSON.parse(read('public/projects.json'));
  const byLabel = Object.fromEntries(STATS.map((s) => [s.label, s.value]));
  assert.equal(byLabel['Real projects & platforms in this portfolio'], json.length + REAL_PROJECTS.length);
  assert.equal(byLabel['Concept solutions documented'], CONCEPT_PROJECTS.length);
  assert.equal(byLabel['Industries delivered for'], INDUSTRIES.length);
});

test('sitemap lists every case study and concept page', () => {
  const xml = read('public/sitemap.xml');
  for (const p of REAL_PROJECTS) assert.ok(xml.includes(`/projects/${p.slug}<`), p.slug);
  for (const p of CONCEPT_PROJECTS) assert.ok(xml.includes(`/concepts/${p.slug}<`), p.slug);
});

test('website experience, résumé and contact details stay consistent', async () => {
  const { EXPERIENCE, EDUCATION } = await import('../src/data/experience.js');
  const resume = read('scripts/resume/resume.html').replace(/&amp;/g, '&');
  for (const job of EXPERIENCE) {
    assert.ok(resume.includes(job.company), `résumé lists ${job.company}`);
    assert.ok(resume.includes(job.period), `résumé has period ${job.period} for ${job.company}`);
  }
  assert.ok(resume.includes(EDUCATION.school));
  assert.ok(resume.includes('sohag.devmail@gmail.com'));
  assert.doesNotMatch(resume, /connectwithsohag@|engineer\.sohag\.cse@|plesk\.page/);
  assert.ok(resume.includes('https://wa.me/8801750965595'));
});
