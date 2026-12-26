import { notes } from './notes-data';

export type ReadingItem = {
  label: string;
  href: string;
  detail?: string;
  /** Titles of the notes that mention this link. */
  from: string[];
};

/** Unique external links mentioned in Notes, in first-seen order. */
export function readingList(): ReadingItem[] {
  const items = new Map<string, ReadingItem>();
  for (const note of notes) {
    for (const block of note.blocks) {
      if (block.kind !== 'links') continue;
      for (const link of block.items) {
        if (!link.href || !/^https?:\/\//.test(link.href)) continue;
        const existing = items.get(link.href);
        if (existing) {
          if (!existing.from.includes(note.title)) existing.from.push(note.title);
          if (!existing.detail && link.detail) existing.detail = link.detail;
        } else {
          items.set(link.href, { label: link.label, href: link.href, detail: link.detail, from: [note.title] });
        }
      }
    }
  }
  return [...items.values()];
}

export function readingHost(href: string): string {
  try { return new URL(href).hostname.replace(/^www\./, ''); } catch { return href; }
}

/** Favicon URL for a saved link's hostname, resolved by Google's favicon service. */
export function readingFavicon(href: string, size = 64): string {
  return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(readingHost(href))}&sz=${size}`;
}

/** Filter saved links by the note they came from and a case-insensitive search term. */
export function filterReadingList(items: ReadingItem[], source: string, query = ''): ReadingItem[] {
  const term = query.trim().toLowerCase();
  return items.filter((item) => {
    if (source !== 'all' && !item.from.includes(source)) return false;
    if (!term) return true;
    return [item.label, item.href, readingHost(item.href), item.detail ?? '', ...item.from]
      .join(' ')
      .toLowerCase()
      .includes(term);
  });
}
