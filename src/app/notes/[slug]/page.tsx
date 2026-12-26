import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { NoteBody } from '@/components/notes-standalone';
import SectionWrapper from '@/components/section-wrapper';
import AquaWindow from '@/components/ui/aqua-window';
import { formatNoteDate, notes, type Note, type NoteBlock } from '@/lib/notes-data';
import { createPageMetadata } from '@/lib/seo';

type NotePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return notes.map((note) => ({ slug: note.slug }));
}

function coverImage(note: Note) {
  const block = note.blocks.find((item): item is Extract<NoteBlock, { kind: 'image' }> => item.kind === 'image');
  return block ? { url: block.src, alt: block.alt } : undefined;
}

export async function generateMetadata({ params }: NotePageProps): Promise<Metadata> {
  const { slug } = await params;
  const note = notes.find((item) => item.slug === slug);

  if (!note) {
    return { title: 'Note Not Found', robots: { index: false, follow: false } };
  }

  return createPageMetadata({
    title: note.title,
    description: note.summary,
    path: `/notes/${note.slug}`,
    image: coverImage(note),
  });
}

export default async function NotePage({ params }: NotePageProps) {
  const { slug } = await params;
  const note = notes.find((item) => item.slug === slug);

  if (!note) notFound();

  return (
    <SectionWrapper id={`note-${note.slug}`} className="pt-20 pb-16 md:pb-24">
      <div className="container mx-auto max-w-3xl px-4 md:px-6">
        <Link
          href="/notes"
          className="inline-flex items-center gap-2 text-sm font-bold text-aqua-blue hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua-blue"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All notes
        </Link>

        <AquaWindow
          className="mt-4"
          title={<span><span aria-hidden="true">{note.emoji}</span> {note.title}</span>}
          statusBar={<span>{note.pinned ? 'Pinned' : 'Note'} · {formatNoteDate(note.date)}</span>}
        >
          <article className="p-5 md:p-8">
            <header className="mb-6 space-y-3 border-b border-aqua-hairline/25 pb-5">
              <time dateTime={note.date} className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                {formatNoteDate(note.date)}
              </time>
              <h1 className="font-headline text-3xl font-bold tracking-[-0.025em] text-foreground md:text-5xl">
                <span aria-hidden="true">{note.emoji}</span> {note.title}
              </h1>
              <p className="text-base leading-relaxed text-muted-foreground md:text-lg">{note.summary}</p>
            </header>
            <NoteBody blocks={note.blocks} />
          </article>
        </AquaWindow>

        <div className="mt-6">
          <Link
            href="/notes"
            className="inline-flex items-center gap-2 text-sm font-bold text-aqua-blue hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua-blue"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All notes
          </Link>
        </div>
      </div>
    </SectionWrapper>
  );
}
