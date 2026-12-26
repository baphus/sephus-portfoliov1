// Run: node --import tsx --test src/lib/reading-list.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { notes } from './notes-data';
import { filterReadingList, readingFavicon, readingHost, readingList } from './reading-list';

test('reading list collects unique external links from notes', () => {
  const items = readingList();
  const hrefs = items.map((item) => item.href);

  assert.ok(items.length > 0);
  assert.equal(new Set(hrefs).size, hrefs.length);
  for (const item of items) {
    assert.match(item.href, /^https:\/\//);
    assert.ok(item.label.length > 0);
    assert.ok(item.from.length > 0);
  }

  const github = items.find((item) => item.href === 'https://github.com/baphus');
  assert.ok(github);
  assert.ok(github.from.length >= 2, 'duplicate links merge their source notes');
  assert.equal(items.some((item) => item.href.startsWith('mailto:')), false);

  for (const note of notes) {
    for (const block of note.blocks) {
      if (block.kind !== 'links') continue;
      for (const link of block.items) {
        if (link.href?.startsWith('http')) assert.ok(hrefs.includes(link.href), `${link.href} is missing from the reading list`);
      }
    }
  }
});

test('readingHost shows a clean hostname', () => {
  assert.equal(readingHost('https://www.pinterest.com/'), 'pinterest.com');
  assert.equal(readingHost('https://github.com/baphus'), 'github.com');
  assert.equal(readingHost('not a url'), 'not a url');
});

test('readingFavicon requests the clean hostname at the requested size', () => {
  assert.equal(
    readingFavicon('https://www.pinterest.com/some/page', 64),
    'https://www.google.com/s2/favicons?domain=pinterest.com&sz=64',
  );
  assert.equal(
    readingFavicon('https://github.com/baphus'),
    'https://www.google.com/s2/favicons?domain=github.com&sz=64',
  );
});

test('filterReadingList narrows by source note and search term', () => {
  const items = readingList();
  const films = filterReadingList(items, 'favorite films');
  assert.deepEqual(films.map((item) => item.label), ['Letterboxd']);

  const github = filterReadingList(items, 'all', '  GITHUB ');
  assert.ok(github.length > 0);
  assert.ok(github.every((item) => `${item.label} ${item.href} ${item.from.join(' ')}`.toLowerCase().includes('github')));

  assert.equal(filterReadingList(items, 'all', '').length, items.length);
  assert.equal(filterReadingList(items, 'favorite films', 'github').length, 0);
});
