import Link from 'next/link';
import AquaWindow from '@/components/ui/aqua-window';

const highlights = [
  {
    role: 'Freelance Software Developer',
    company: 'ETHN Courts',
    period: 'Oct 2026 – Present',
    summary:
      'Owned development from client requirements to launch, replacing spreadsheet-based booking management with reservations, staff scheduling, and finance tracking.',
  },
  {
    role: 'Freelance Software Developer',
    company: 'CKGrounds',
    period: 'Oct 2026 – Present',
    summary:
      'Built a court booking system with admin tools, email notifications, and QR-based booking status tracking.',
  },
  {
    role: 'Full Stack Developer Trainee',
    company: 'Edufied Pte',
    period: 'May 2026 – Oct 2026',
    summary:
      'Contributed across requirements, development, deployment, and documentation, and helped onboard new interns.',
  },
];

export default function ExperienceSummary() {
  return (
    <div className="container mx-auto px-4 md:px-6">
      <h2 className="mb-8 text-3xl font-bold tracking-[-0.025em] text-foreground md:text-5xl">
        Professional Experience
      </h2>
      <AquaWindow title="Experience at a glance">
        <ul className="divide-y divide-aqua-hairline/25 px-6 md:px-8">
          {highlights.map((item) => (
            <li key={item.company} className="py-6 md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:gap-8">
              <div>
                <h3 className="font-headline text-lg font-bold text-foreground">
                  {item.role}
                </h3>
                <p className="mt-1 text-sm font-bold text-aqua-blue">{item.company}</p>
                <p className="mt-1 text-sm text-muted-foreground">{item.period}</p>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground md:mt-0">
                {item.summary}
              </p>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-3 border-t border-aqua-hairline/25 p-6 md:px-8">
          <Link href="/about" className="btn-aqua btn-aqua-primary inline-flex min-h-11 items-center justify-center px-5 text-sm font-bold">
            View full experience
          </Link>
          <a href="/resume.pdf" download className="btn-aqua btn-aqua-secondary inline-flex min-h-11 items-center justify-center px-5 text-sm font-bold">
            Download résumé
          </a>
        </div>
      </AquaWindow>
    </div>
  );
}
