import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import type { NoteBlock } from '@/lib/notes-data';
import { noteHref } from '@/lib/notes-links';

/** The reading view for a note on the standalone site. */
export function NoteBody({ blocks }: { blocks: NoteBlock[] }) {
  return (
    <div className="space-y-5 text-[15px] leading-relaxed text-foreground">
      {blocks.map((block, index) => {
        if (block.kind === 'paragraph') return <p key={index} className="text-foreground/90">{block.text}</p>;
        if (block.kind === 'heading') {
          return (
            <h2 key={index} className="pt-2 font-headline text-xl font-bold tracking-[-0.01em] text-foreground md:text-2xl">
              {block.text}
            </h2>
          );
        }
        if (block.kind === 'quote') {
          return (
            <blockquote key={index} className="border-l-[3px] border-aqua-hairline/40 pl-4 text-muted-foreground italic">
              {block.text}
            </blockquote>
          );
        }
        if (block.kind === 'list') {
          return (
            <ul key={index} className="list-disc space-y-1.5 pl-5 marker:text-muted-foreground">
              {block.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          );
        }
        if (block.kind === 'image') {
          return (
            <figure key={index}>
              <div
                className={`relative w-full overflow-hidden rounded-control border border-aqua-hairline/30 bg-black/[0.04] dark:bg-black/40 ${
                  block.portrait ? 'aspect-[4/3] max-h-[460px]' : 'aspect-video'
                }`}
              >
                <Image
                  src={block.src}
                  alt={block.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 760px"
                  className={`object-cover ${block.position ? '' : 'object-top'}`}
                  style={block.position ? { objectPosition: block.position } : undefined}
                />
              </div>
              {block.caption && <figcaption className="mt-2 text-xs text-muted-foreground">{block.caption}</figcaption>}
            </figure>
          );
        }
        return (
          <ul key={index} className="space-y-2">
            {block.items.map((link) => {
              const href = link.href ?? (link.action ? noteHref(link.action) : '#');
              const newTab = link.href?.startsWith('http');
              return (
                <li key={link.label} className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-2">
                  {link.href ? (
                    <a
                      href={href}
                      target={newTab ? '_blank' : undefined}
                      rel={newTab ? 'noopener noreferrer' : undefined}
                      className="inline-flex w-fit items-center gap-1 font-bold text-aqua-blue hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua-blue"
                    >
                      {link.label}
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      href={href}
                      className="w-fit font-bold text-aqua-blue hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua-blue"
                    >
                      {link.label}
                    </Link>
                  )}
                  {link.detail && <span className="text-sm text-muted-foreground">{link.detail}</span>}
                </li>
              );
            })}
          </ul>
        );
      })}
    </div>
  );
}
