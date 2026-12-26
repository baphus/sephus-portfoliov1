// Run: node --import tsx --test src/lib/notes-data.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { noteDateGroup, notes } from './notes-data';
import { noteHref } from './notes-links';
import { projectById } from './projects-data';

const APP_IDS = new Set(['notes', 'about', 'projects', 'gallery', 'experience', 'skills', 'education', 'contact', 'resume', 'profile', 'settings']);

test('notes have unique slugs and valid ISO dates', () => {
  const slugs = notes.map((note) => note.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const note of notes) {
    assert.match(note.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.match(note.date, /^\d{4}-\d{2}-\d{2}$/);
    const [year, month, day] = note.date.split('-').map(Number);
    const date = new Date(Date.UTC(year, month - 1, day));
    assert.equal(date.getUTCFullYear(), year);
    assert.equal(date.getUTCMonth() + 1, month);
    assert.equal(date.getUTCDate(), day);
  }
});

test('dated notes fall into the right sidebar groups', () => {
  const now = new Date(2026, 11, 26, 15, 30);
  assert.equal(noteDateGroup('2026-12-26', now), 'Today');
  assert.equal(noteDateGroup('2026-12-25', now), 'Yesterday');
  assert.equal(noteDateGroup('2026-12-19', now), 'Previous 7 Days');
  assert.equal(noteDateGroup('2026-12-18', now), 'Previous 30 Days');
  assert.equal(noteDateGroup('2026-11-26', now), 'Previous 30 Days');
  assert.equal(noteDateGroup('2026-11-25', now), 'Older');
});

test('note images exist in public and have alt text', () => {
  for (const note of notes) {
    for (const block of note.blocks) {
      if (block.kind !== 'image') continue;
      assert.ok(block.alt, `${note.slug}: image missing alt text`);
      assert.ok(existsSync(join(process.cwd(), 'public', block.src)), `${note.slug}: missing ${block.src}`);
    }
  }
});

test('note link actions point at real apps, projects and notes', () => {
  const slugs = new Set(notes.map((note) => note.slug));
  for (const note of notes) {
    for (const block of note.blocks) {
      if (block.kind !== 'links') continue;
      for (const link of block.items) {
        assert.ok(link.href || link.action, `${note.slug}: link "${link.label}" has no target`);
        assert.ok(!(link.href && link.action), `${note.slug}: link "${link.label}" has two targets`);
        if (!link.action) continue;
        if (link.action.kind === 'app') assert.ok(APP_IDS.has(link.action.id), `${note.slug}: unknown app "${link.action.id}"`);
        else if (link.action.kind === 'project') assert.ok(projectById(link.action.id), `${note.slug}: unknown project "${link.action.id}"`);
        else assert.ok(slugs.has(link.action.id), `${note.slug}: unknown note "${link.action.id}"`);
      }
    }
  }
});

test('note actions resolve to standalone routes', () => {
  assert.equal(noteHref({ kind: 'note', id: 'now' }), '/notes/now');
  assert.equal(noteHref({ kind: 'project', id: 'worksphase' }), '/portfolio/worksphase');
  assert.equal(noteHref({ kind: 'app', id: 'profile' }), '/about');
  assert.equal(noteHref({ kind: 'app', id: 'contact' }), '/contact');
  for (const note of notes) {
    for (const block of note.blocks) {
      if (block.kind !== 'links') continue;
      for (const link of block.items) {
        if (link.action) assert.match(noteHref(link.action), /^\//, `${note.slug}: "${link.label}" has no route`);
      }
    }
  }
});
