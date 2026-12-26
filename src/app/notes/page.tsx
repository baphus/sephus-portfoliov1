import Link from 'next/link';
import PageHeading from '@/components/page-heading';
import SectionWrapper from '@/components/section-wrapper';
import AquaWindow from '@/components/ui/aqua-window';
import { formatNoteDate, notes } from '@/lib/notes-data';
import { createPageMetadata } from '@/lib/seo';

const description =
  'Pinned pages, favorite things, and dated writing from Josephus Kim Sarsonas — notes on building software, films, music, and life in Cebu.';

export const metadata = createPageMetadata({
  title: 'Notes',
  description,
  path: '/notes',
});

export default function NotesPage() {
  const pinned = notes.filter((note) => note.pinned);
  const dated = notes.filter((note) => !note.pinned).sort((a, b) => b.date.localeCompare(a.date));

  return (
    <SectionWrapper id="notes" className="pt-20 pb-16 md:pb-24">
      <div className="container mx-auto max-w-5xl px-4 md:px-6">
        <PageHeading title="Notes" description={description} />

        <AquaWindow
          title="Notes"
          statusBar={<span>{notes.length} notes · {pinned.length} pinned</span>}
        >
          <div className="space-y-8 p-4 md:p-6">
            <section aria-labelledby="pinned-notes">
              <h2 id="pinned-notes" className="mb-3 font-headline text-[13px] font-bold uppercase tracking-wider text-muted-foreground">
                Pinned
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {pinned.map((note) => (
                  <Link
                    key={note.slug}
                    href={`/notes/${note.slug}`}
                    className="aqua-hoverable flex items-start gap-3 rounded-control border border-aqua-hairline/25 bg-white/55 p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua-blue dark:bg-black/20"
                  >
                    <span className="text-xl leading-none" aria-hidden="true">{note.emoji}</span>
                    <span className="min-w-0 flex-1 space-y-1">
                      <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                        <strong className="font-headline text-lg font-bold text-foreground">{note.title}</strong>
                        <time dateTime={note.date} className="text-[11px] text-muted-foreground">{formatNoteDate(note.date)}</time>
                      </span>
                      <span className="block text-sm leading-relaxed text-muted-foreground">{note.summary}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </section>

            <section aria-labelledby="dated-notes">
              <h2 id="dated-notes" className="mb-2 font-headline text-[13px] font-bold uppercase tracking-wider text-muted-foreground">
                Writing
              </h2>
              <ul className="divide-y divide-aqua-hairline/20">
                {dated.map((note) => (
                  <li key={note.slug}>
                    <Link
                      href={`/notes/${note.slug}`}
                      className="group flex items-start gap-3 rounded-control px-3 py-3 transition-colors hover:bg-aqua-blue/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua-blue"
                    >
                      <span className="text-lg leading-none" aria-hidden="true">{note.emoji}</span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                          <strong className="font-headline text-[15px] font-bold text-foreground group-hover:text-aqua-blue">{note.title}</strong>
                          <time dateTime={note.date} className="text-[11px] text-muted-foreground">{formatNoteDate(note.date)}</time>
                        </span>
                        <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{note.summary}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </AquaWindow>
      </div>
    </SectionWrapper>
  );
}
