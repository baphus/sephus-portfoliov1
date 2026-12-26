import Link from 'next/link';
import AquaWindow from '@/components/ui/aqua-window';

const highlights = [
  {
    role: 'Freelance Software Developer',
    company: 'ETHN Courts',
    period: 'Nov 2026 – Dec 2026',
    summary:
      'Delivered a live booking and business-management system replacing spreadsheet operations, translating client booking rules, rates, schedules, reservations, and staff workflows into product requirements.',
  },
  {
    role: 'Freelance Software Developer',
    company: 'CKGrounds',
    period: 'Oct 2026 – Nov 2026',
    summary:
      'Built a court booking and management app with email notifications, internal staff tools, and serverless API routes backed by PostgreSQL dashboards.',
  },
  {
    role: 'Full Stack Developer Trainee',
    company: 'Edufied Pte',
    period: 'May 2026 – Oct 2026',
    summary:
      'Developed full-stack features across a multi-repo startup product — frontend UI/UX, backend RESTful APIs, and MongoDB — through QA, demo, production, and intern onboarding.',
  },
];

export default function ExperienceSummary() {
  return (
    <div className="container mx-auto px-4 md:px-6">
      <h2 className="mb-8 text-3xl font-bold tracking-[-0.025em] text-foreground md:text-5xl">
        Professional Experience
      </h2>
      <AquaWindow title="Experience at a glance">
        <ol className="px-6 py-8 md:px-8" aria-label="Professional experience, most recent first">
          {highlights.map((item) => (
            <li key={item.company} className="relative ml-1 border-l-2 border-aqua-hairline/40 pb-8 pl-6 last:border-transparent last:pb-0 md:pl-8">
              <span aria-hidden="true" className="absolute -left-[7px] top-1 h-3 w-3 rounded-full border-2 border-background bg-aqua-blue" />
              <div className="md:grid md:grid-cols-[11rem_minmax(0,1fr)] md:gap-6">
                <p className="text-sm leading-6 text-muted-foreground">{item.period}</p>
                <div>
                  <h3 className="mt-1 font-headline text-lg font-bold text-foreground md:mt-0">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-sm font-bold text-aqua-blue">{item.company}</p>
                  <p className="mt-3 max-w-[70ch] text-[15px] leading-relaxed text-muted-foreground">
                    {item.summary}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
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
