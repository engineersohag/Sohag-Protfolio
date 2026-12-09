import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { CONCEPT_PROJECTS } from '../src/data/conceptProjects.js';

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

// SHA-256 of public/projects.json (LF line endings) as it was before the
// redesign. If this fails, an existing project was modified.
const ORIGINAL_PROJECTS_HASH = '399a524eafa4ee978ed718d386ac3c8c7acc225368af3a6f45ca412f0f330d74';

test('existing projects.json is byte-for-byte unchanged', () => {
  const content = read('public/projects.json').replace(/\r\n/g, '\n');
  const hash = createHash('sha256').update(content).digest('hex');
  assert.equal(hash, ORIGINAL_PROJECTS_HASH);
});

test('existing projects are all present with their images', () => {
  const projects = JSON.parse(read('public/projects.json'));
  assert.equal(projects.length, 8);
  assert.deepEqual(projects.map((p) => p.id), [1, 2, 3, 4, 5, 6, 7, 8]);
  for (const p of projects) {
    if (p.image.startsWith('/')) assert.ok(existsSync(new URL(`../public${p.image}`, import.meta.url)), p.image);
  }
});

test('all 28 concept projects (10 original + 18 new) have complete content', () => {
  assert.equal(CONCEPT_PROJECTS.length, 28);
  const slugs = new Set();
  const visuals = new Set();
  for (const p of CONCEPT_PROJECTS) {
    for (const key of ['slug', 'name', 'title', 'category', 'visual', 'tagline', 'problem', 'solution', 'relatedService']) {
      assert.ok(typeof p[key] === 'string' && p[key].length > 0, `${p.slug}: ${key}`);
    }
    for (const key of ['features', 'tech', 'value']) {
      assert.ok(Array.isArray(p[key]) && p[key].length >= 3, `${p.slug}: ${key}`);
    }
    assert.match(p.slug, /^[a-z0-9-]+$/);
    assert.ok(p.palette?.primary && p.palette?.secondary && p.palette?.surface, `${p.slug}: palette`);
    slugs.add(p.slug);
    visuals.add(p.visual);
  }
  assert.equal(slugs.size, 28, 'slugs are unique');
  assert.equal(visuals.size, 28, 'each concept has its own visual layout');
});

test('concept projects make no numeric performance claims', () => {
  const text = JSON.stringify(CONCEPT_PROJECTS);
  assert.doesNotMatch(text, /\d+\s?%/, 'no percentages');
  assert.doesNotMatch(text, /\$\s?\d/, 'no revenue figures');
  assert.doesNotMatch(text, /\b\d{2,}[,\d]*\+?\s+(clients|customers|users|orders|leads)\b/i, 'no customer counts');
});

test('concept related services match a contact form project type', async () => {
  const { PROJECT_TYPES } = await import('../shared/contactValidation.js');
  for (const p of CONCEPT_PROJECTS) assert.ok(PROJECT_TYPES.includes(p.relatedService), p.relatedService);
  const { SERVICES } = await import('../src/data/services.js');
  for (const s of SERVICES) assert.ok(PROJECT_TYPES.includes(s.projectType), s.projectType);
});
