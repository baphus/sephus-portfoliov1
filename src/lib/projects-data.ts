/**
 * Single source for the projects list.
 *
 * This array used to live inside portfolio.tsx, which meant the grid was the
 * only thing that could read it. The detail modal needs the same data, so it
 * moved here.
 *
 * Everything in `detail` is sourced from the résumé in public/resume.pdf or
 * from the card blurbs already on the site. Where neither says anything, the
 * gap is recorded in `todos` — never filled with plausible-sounding invention.
 * `todos` is deliberately not rendered anywhere.
 */

import imageData from '@/app/lib/placeholder-images.json';

export type Category = 'capstone' | 'client' | 'personal' | 'hackathon' | 'coursework';

export interface ProjectShot {
  src: string;
  /** Omitted when the filename doesn't tell us what the screen actually is. */
  caption?: string;
}

export interface ProjectLesson {
  skill: string;
  note: string;
}

export interface ProjectFact {
  label: string;
  value: string;
}

export interface ProjectResource {
  kind: 'video' | 'slides' | 'certificate';
  title: string;
  description: string;
  href: string;
  preview?: string;
  meta?: string;
}

export interface ProjectDetail {
  /** Longer prose. The card shows a clamped version of `description`. */
  overview: string;
  role: string;
  shots: {
    desktop: ProjectShot[];
    /** Tall scroll captures of the whole page. Not mobile viewports. */
    fullPage: ProjectShot[];
    /** Genuine phone-viewport captures only. */
    mobile: ProjectShot[];
  };
  lessons: ProjectLesson[];
  /** Structured context and attached media for projects with more than screenshots. */
  facts?: ProjectFact[];
  resources?: ProjectResource[];
  /** Content gaps for the owner to fill. Never rendered. */
  todos?: string[];
}

export interface Project {
  id: string;
  /** Optional public URL segment when the internal id would be unclear. */
  slug?: string;
  title: string;
  monogram: string;
  category: Category;
  categoryLabel: string;
  featured: boolean;
  description: string;
  /** Verified at-a-glance lines for the desktop preview. Grounded in the blurb or detail facts. */
  highlights?: string[];
  image?: string;
  hint?: string;
  tech: string[];
  link?: string;
  linkKind?: 'demo' | 'github';
  detail?: ProjectDetail;
}

const image = (id: string) => imageData.projects.find((p) => p.id === id);

/**
 * Descriptions are deliberately uneven in length and opening. Eight blurbs of
 * matching shape reads as generated even when every fact is true.
 */
export const projects: Project[] = [
  {
    id: 'ethn-courts',
    title: 'ETHN Courts — Pickleball Booking & Court Management',
    monogram: 'EC',
    category: 'client',
    categoryLabel: 'Client work',
    featured: true,
    description:
      'A live client booking system built to replace spreadsheet-based court management, with customer reservations, a staff calendar, and finance tracking. Launched November 29, 2026, with ongoing customer support.',
    highlights: [
      'Launched November 29, 2026',
      'Replaces spreadsheet-based court management',
      'Active client and customer booking use with ongoing support',
    ],
    image: '/portfolio/ethn-courts/home-desktop.png',
    tech: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'SQL', 'Supabase', 'Tailwind CSS', 'Base UI', 'Vercel'],
    link: 'https://ethncourts.vercel.app',
    linkKind: 'demo',
    detail: {
      overview:
        'ETHN Courts needed a pickleball booking and court management system in place of manual spreadsheets, including finance tracking that was missing from the previous workflow. I worked with a partner project manager, interviewed the client, and translated their business rules into customer booking and staff management workflows. Customers can check court availability and track reservations; staff can review bookings, manage schedules and court rates, and track recorded receipts, sales, and expenses. The client and customers actively use the site for bookings, and I continue to provide customer support after launch. The application uses Next.js, React, and TypeScript with PostgreSQL accessed through node-postgres. Supabase handles authentication and private file storage. Booking services use SQL transactions, row locks, and idempotency keys; staff review payment proof rather than relying on an automated payment gateway.',
      role: 'Sole developer, working with a partner project manager — November 2026–December 2026. Client interviews, requirements gathering, development, and ongoing customer support.',
      facts: [
        { label: 'Launched', value: 'November 29, 2026' },
        { label: 'Previous workflow', value: 'Manual spreadsheet booking management' },
        { label: 'Status', value: 'Active client and customer booking use; ongoing support' },
        { label: 'Screenshots', value: 'Public pages captured on mobile; private dashboard details redacted' },
        { label: 'Database approach', value: 'Direct PostgreSQL queries and transactions; SQL-first migrations managed with Drizzle Kit' },
        { label: 'Staff interface', value: 'Base UI components, TanStack Table, Recharts, and XLSX exports' },
        { label: 'Verification tooling', value: 'Node.js test runner and disposable PostgreSQL integration tests' },
      ],
      shots: {
        desktop: [
          { src: '/portfolio/ethn-courts/dashboard.webp', caption: 'Staff dashboard — booking review and reporting; private financial figures redacted' },
          { src: '/portfolio/ethn-courts/calendar.webp', caption: 'Daily court calendar — customer identities redacted' },
          { src: '/portfolio/ethn-courts/bookings-grid.webp', caption: 'Booking management — customer details, tracking codes, and totals redacted' },
          { src: '/portfolio/ethn-courts/court-setup.webp', caption: 'Court setup — weekly operating windows and hourly rates' },
          { src: '/portfolio/ethn-courts/finance.webp', caption: 'Finance — receipts, sales, and expenses; private financial data redacted' },
          { src: '/portfolio/ethn-courts/activity-log.webp', caption: 'Activity log — booking workflow history with identities redacted' },
          { src: '/portfolio/ethn-courts/schedule.webp', caption: 'Upcoming schedule — customer identities redacted' },
          { src: '/portfolio/ethn-courts/bookings-table.webp', caption: 'Booking table — customer details, tracking codes, and totals redacted' },
        ],
        fullPage: [],
        mobile: [
          { src: '/portfolio/ethn-courts/home-mobile.png', caption: 'Public landing page' },
          { src: '/portfolio/ethn-courts/booking-mobile.png', caption: 'Court availability and time selection' },
          { src: '/portfolio/ethn-courts/tracking-mobile.png', caption: 'Reservation tracking' },
        ],
      },
      lessons: [
        { skill: 'Client requirements', note: 'Interviewed the client and gathered the booking rules and management requirements with a partner project manager.' },
        { skill: 'Court operations', note: 'Translated operating hours, per-window rates, and booking availability into customer and staff workflows.' },
        { skill: 'Finance visibility', note: 'Brought recorded booking receipts, other sales, expenses, and spreadsheet exports into the staff workflow.' },
        { skill: 'Transactional backend logic', note: 'Used parameterized SQL, row locks, and idempotency keys for booking holds and retry-safe checkout operations.' },
        { skill: 'Access control & private files', note: 'Integrated Supabase authentication and private storage with server-side staff authorization.' },
        { skill: 'Testing & migrations', note: 'Used Node.js tests, disposable PostgreSQL integration-test infrastructure, and SQL-first migration history.' },
        { skill: 'Post-launch support', note: 'Continue to support the client after the November 29 launch.' },
      ],
      todos: [],
    },
  },
  {
    id: 'ckgrounds',
    title: 'CKGrounds Pickleball Booking System',
    monogram: 'CG',
    category: 'client',
    categoryLabel: 'Client work',
    featured: true,
    description:
      'Booking and management system for pickleball courts with email notifications and internal staff tools for rentals, courts, and bookings. Serverless API routes and PostgreSQL dashboards, deployed on Vercel. QR code scanning to booking status tracker.',
    highlights: [
      'Booking and management system for pickleball courts',
      'Email notifications and internal staff tools',
      'QR code scanning to booking status tracker',
    ],
    image: image('ckgrounds')?.url,
    hint: image('ckgrounds')?.hint,
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Tailwind CSS', 'Vercel'],
    link: 'https://ckgrounds.vercel.app',
    linkKind: 'demo',
    detail: {
      overview:
        'CKGrounds Pickleball Booking System: a court booking and management application with email notifications and internal staff tools for rentals, courts, and bookings. Serverless API routes and PostgreSQL data access power the internal dashboards, deployed on Vercel. QR code scanning feeds the booking status tracker.',
      role: 'Freelance Software Developer — sole developer, Oct 2026–Nov 2026',
      shots: {
        desktop: [
          { src: '/portfolio/ckgrounds/ckgrounds.png' },
          { src: '/portfolio/ckgrounds/ckgrounds1.png', caption: 'Admin dashboard — revenue, bookings and pending approvals' },
          { src: '/portfolio/ckgrounds/ckgrounds2.png', caption: 'Bookings — search, filter and approve requests' },
          { src: '/portfolio/ckgrounds/ckgrounds3.png', caption: 'Booking calendar — monthly view' },
          { src: '/portfolio/ckgrounds/ckgrounds4.png', caption: 'Booking calendar — weekly schedule of approved bookings' },
          { src: '/portfolio/ckgrounds/ckgrounds5.png', caption: 'Revenue — date ranges, totals and monthly chart' },
          { src: '/portfolio/ckgrounds/ckgrounds6.png', caption: 'Activity log — every submission and approval, audit-logged' },
          { src: '/portfolio/ckgrounds/ckgrounds7.png', caption: 'Courts & pricing — per-court weekday and weekend rates' },
          { src: '/portfolio/ckgrounds/ckgrounds8.png', caption: 'Hours & closures — operating hours and scheduled closures' },
        ],
        fullPage: [],
        mobile: [
          { src: '/portfolio/ckgrounds/ckgrounds-mobile-1.png' },
          { src: '/portfolio/ckgrounds/ckgrounds-mobile-2.png' },
          { src: '/portfolio/ckgrounds/ckgrounds-mobile-3.png' },
          { src: '/portfolio/ckgrounds/ckgrounds-mobile-4.png' },
        ],
      },
      lessons: [
        {
          skill: 'Serverless functions',
          note: 'Serverless API routes and PostgreSQL data access for internal dashboards, deployed on Vercel.',
        },
        {
          skill: 'QR status tracking',
          note: 'QR code scanning to update booking status tracker.',
        },
        {
          skill: 'Admin tooling',
          note: 'Admin tools for managing rentals, courts, and bookings.',
        },
      ],
      todos: [],
    },
  },
  {
    id: 'tulai',
    title: 'Tul.AI — Scholarship Opportunity Bridge',
    monogram: 'TA',
    category: 'hackathon',
    categoryLabel: 'Hackathon',
    featured: false,
    description:
      'My first hackathon project, built with Team “HAHAHA” for Can You HackIT: The IBPAP Challenge (Cebu). Tul means bridge in Bisaya: the prototype helps Filipino students find scholarships they qualify for, check requirements and deadlines, and get AI explanations grounded in verified sources. It supports guidance in Bisaya, Tagalog and English.',
    highlights: [
      'Can You HackIT: The IBPAP Challenge (Cebu), August 17, 2026',
      'Team “HAHAHA” — my first hackathon',
      'Guidance in Bisaya, Tagalog and English',
    ],
    image: image('tulai')?.url,
    hint: image('tulai')?.hint,
    tech: [
      'AI-assisted research',
      'Structured eligibility data',
      'Responsive web app',
      'Multilingual UX',
    ],
    link: '/portfolio/tulai/tulai-demo.mp4',
    linkKind: 'demo',
    detail: {
      overview:
        'Tul.AI is a scholarship discovery prototype for Filipino students. “Tul” means bridge in Bisaya: the product is designed to bridge students to funding opportunities that already exist but can be difficult to find. Students create a profile, receive scholarship matches based on structured eligibility data, check requirements and deadlines, and continue to the provider’s official application page. Eligibility matching is deterministic; the AI explains results from verified source material rather than deciding who qualifies.',
      role: 'Team member on Team “HAHAHA”. Tul.AI was our entry for Can You HackIT: The IBPAP Challenge (Cebu), and this was the first hackathon I attended.',
      shots: {
        desktop: [],
        fullPage: [],
        mobile: [],
      },
      facts: [
        {
          label: 'Event',
          value: 'Can You HackIT: The IBPAP Challenge (Cebu)',
        },
        {
          label: 'Date',
          value: 'August 17, 2026',
        },
        {
          label: 'Venue',
          value: 'Cebu Institute of Technology – University (CIT-U)',
        },
        {
          label: 'Team',
          value: 'Team “HAHAHA”',
        },
        {
          label: 'Milestone',
          value: 'My first hackathon',
        },
        {
          label: 'Recognition',
          value: 'Certificate of Participation',
        },
      ],
      resources: [
        {
          kind: 'video',
          title: 'Product demo and marketing video',
          description:
            'A 3-minute, 13-second walkthrough of the student profile, ranked scholarship matches, verified-source AI assistance, saved opportunities and responsive experience.',
          href: '/portfolio/tulai/tulai-demo.mp4',
          preview: '/portfolio/tulai/tulai-demo-poster.jpg',
          meta: '3:13 · 1080p',
        },
        {
          kind: 'slides',
          title: 'Tul.AI pitch deck',
          description:
            'The 12-slide hackathon deck covering the funding and discovery gap, the product workflow, target users, competitive position and roadmap.',
          href: '/portfolio/tulai/tulai-pitch-deck.html',
          preview: '/portfolio/tulai/tulai-pitch-deck-preview.png',
          meta: '12 slides · Interactive HTML',
        },
        {
          kind: 'certificate',
          title: 'Can You HackIT certificate',
          description:
            'Certificate of Participation issued to Josephus Kim L. Sarsonas of Team “HAHAHA” by IBPAP for the Cebu challenge.',
          href: '/portfolio/tulai/can-you-hackit-certificate.pdf',
          preview: '/portfolio/tulai/can-you-hackit-certificate-preview.jpg',
          meta: 'Certificate of Participation · PDF',
        },
      ],
      lessons: [
        {
          skill: 'Building under hackathon constraints',
          note: 'My first hackathon forced the team to turn a broad student-access problem into a focused prototype, a clear product story and a working demonstration in one event.',
        },
        {
          skill: 'Keeping eligibility explainable',
          note: 'Structured rules decide whether a scholarship matches. AI is used to explain the published information and cite the verified source, not to make the eligibility decision.',
        },
        {
          skill: 'Designing for local context',
          note: 'The experience supports guidance in Bisaya, Tagalog and English, and begins with students and scholarship providers in Cebu.',
        },
        {
          skill: 'Pitching the problem before the product',
          note: 'The deck starts with the funding and discovery gap, then introduces Tul.AI as the bridge. That sequence made the product easier to understand than opening with a feature list.',
        },
      ],
      todos: [
        'Add the exact implementation stack once the team confirms the framework, data store and AI provider used in the prototype.',
        'Add a public live-demo URL if the prototype is deployed later.',
      ],
    },
  },
  {
    id: 'owbap',
    title: 'OWBAP — One Window Bayanihan Assistance Program',
    monogram: 'OW',
    category: 'capstone',
    categoryLabel: 'Capstone',
    featured: true,
    description:
      "The Department of Migrant Workers needed a single entry point for distressed OFW cases that several agencies could work from together. I led a team of four as lead developer, team leader and systems analyst: I designed the architecture, analysed the core business processes, and built the case tracking and referral workflows. Authentication was the hard part, so it got email OTP, TOTP multi-factor, role-based access control, audit logging and rate limiting. I also wrote the technical documentation covering architecture, API contracts, deployment and CI/CD. The system spans 21 modules, is covered by 276 automated tests with CI and security checks, and runs in Docker containers on AWS Lightsail.",
    highlights: [
      'Capstone for the Department of Migrant Workers',
      '21 modules covered by 276 automated tests',
      'Runs in Docker containers on AWS Lightsail',
    ],
    image: image('bayanihan')?.url,
    hint: image('bayanihan')?.hint,
    tech: ['Laravel 13', 'React', 'Inertia.js', 'PostgreSQL', 'Redis', 'S3', 'Cloudflare R2', 'Docker', 'AWS'],
    link: 'https://dmw7.owbap.app/',
    linkKind: 'demo',
    detail: {
      overview:
        "The Department of Migrant Workers needed a single entry point for distressed OFW cases that several agencies could work from together. Case tracking and referral workflows are centralised across multiple government agencies, so a case raised in one office is visible and actionable in another instead of being re-filed. Laravel 13 and React are wired together through Inertia.js, with PostgreSQL behind it, Redis for caching and queues, and S3-compatible object storage (Cloudflare R2) for case file attachments. It ships as Docker containers on AWS Lightsail, with 276 automated tests and CI/security checks across its 21 modules; delivery included coordinating the DICT assessment.",
      role: 'Capstone lead developer, team leader and systems analyst, for a team of four. I designed the system architecture and analysed the core business processes, coordinated the DICT assessment, then authored the technical documentation covering architecture, API contracts, deployment and CI/CD.',
      shots: {
        desktop: [{ src: '/portfolio/owbap/bayanihan.png' }],
        fullPage: [],
        mobile: [
          { src: '/portfolio/owbap/owbap-mobile-1.png' },
          { src: '/portfolio/owbap/owbap-mobile-2.png' },
          { src: '/portfolio/owbap/owbap-mobile-3.png' },
          { src: '/portfolio/owbap/owbap-mobile-4.png' },
        ],
      },
      lessons: [
        {
          skill: 'System analysis & design',
          note: 'Analysing the core business processes across several agencies came before any code — that analysis is what the case tracking and referral workflows were built from.',
        },
        {
          skill: 'Authentication & access control',
          note: 'Email OTP, TOTP multi-factor, role-based access control, audit logging and rate limiting on one system. Security here was a set of layers, not a single gate.',
        },
        {
          skill: 'Leading a team',
          note: 'Leading four people meant the architecture had to be legible to someone other than me before it was worth anything.',
        },
        {
          skill: 'Technical documentation',
          note: 'Writing the architecture, API contract, deployment and CI/CD docs forced decisions I had been leaving implicit.',
        },
      ],
      resources: [
        {
          kind: 'video',
          title: 'OWBAP explainer video',
          description:
            'An explainer video on how the One Window Bayanihan Assistance Program brings distressed OFW cases and the agencies handling them into one system.',
          href: '/portfolio/owbap/owbap-explainer.m4v',
          preview: '/portfolio/owbap/bayanihan.png',
        },
      ],
      todos: [
        'Add 3-4 more desktop screenshots: case intake, referral view, audit log, admin dashboard.',
        'Caption owbap-mobile-1 through -4 once you confirm which screen each one is.',
      ],
    },
  },
  {
    id: 'oec-verify',
    title: 'OEC Verify',
    monogram: 'OV',
    category: 'personal',
    categoryLabel: 'Independent',
    featured: true,
    description:
      'Verification platform for application intake and evaluator review, built for Department of Migrant Workers – Region 7, automating document verification with QR codes and email notifications. Access is enforced with role-based permissions and Postgres row-level security, and receipts carry encrypted tokens that verify by QR scan.',
    highlights: [
      'Application intake and evaluator review for DMW – Region 7',
      'Role-based permissions and Postgres row-level security',
      'Encrypted receipt tokens verify by QR scan',
    ],
    image: image('oec-verify')?.url,
    hint: image('oec-verify')?.hint,
    tech: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS'],
    link: 'https://oec-verifier.vercel.app/',
    linkKind: 'demo',
    detail: {
      overview:
        'A full-stack verification platform covering two sides of the same process: secure application intake, and the evaluator workflow that reviews what comes in. Access is enforced with role-based permissions and Postgres row-level security through Supabase. Receipts carry encrypted tokens, so a receipt can be checked by QR scan.',
      role: 'Independent project — sole developer.',
      shots: {
        desktop: [{ src: '/portfolio/oec-verify/landing.png' }],
        fullPage: [],
        mobile: [],
      },
      lessons: [
        {
          skill: 'Row-level security',
          note: 'Pushing access rules down into Postgres RLS means the database enforces them, not just the application layer sitting in front of it.',
        },
        {
          skill: 'Encrypted tokens & QR verification',
          note: 'Receipt tokens are encrypted and verify by QR scan, so a receipt can be confirmed as genuine without the scanner needing access to the record behind it.',
        },
        {
          skill: 'Role-based access control',
          note: 'Applicant intake and evaluator review are two different workflows running on one permission model.',
        },
      ],
      todos: [
        'landing.png was named placeholder.png until now — confirm it is the current UI.',
        'Add screenshots of the evaluator review workflow and the QR verification result screen.',
        'Add mobile screenshots — QR scanning is likely to happen on a phone.',
      ],
    },
  },
  {
    id: 'normalite',
    title: 'Normalite EDGE — Everyday Guide to Excellence',
    monogram: 'NE',
    category: 'client',
    categoryLabel: 'Client work',
    featured: true,
    description:
      "A reviewer system for Cebu Normal University's BLEPT department. Admin / student / reviewer roles. Students get mock exams, flashcards, score analytics and scheduling; staff get exam import and export, including Excel template upload for automated batch upload of flashcard + mock-exam resources. Gamified student features (daily streaks, achievements) keep engagement high. I translated the department's requirements into the workflows the system runs on. The API uses JWT security and rate limits, the app keeps offline storage, and 157 automated tests cover it.",
    highlights: [
      "Reviewer system for Cebu Normal University's BLEPT department",
      'Admin, student and reviewer roles',
      '157 automated tests cover the system',
    ],
    image: image('normalite')?.url,
    hint: image('normalite')?.hint,
    tech: ['React', 'TypeScript', 'Node.js', 'Express', 'Prisma ORM', 'PostgreSQL'],
    link: 'https://normalite-edge.vercel.app/',
    linkKind: 'demo',
    detail: {
      overview:
        "A web-based reviewer system for Cebu Normal University's BLEPT department. Students get mock exams, flashcards, score analytics and scheduling. Staff get exam import and export, which automates content management that was previously keyed in by hand. React and TypeScript on the front, an Express API behind it, Prisma ORM over PostgreSQL.",
      role: "Developer, and the person who translated the department's requirements into the workflows the system actually runs on.",
      shots: {
        desktop: [{ src: '/portfolio/normalite/normalite.png' }],
        fullPage: [],
        mobile: [{ src: '/portfolio/normalite/normalite-mobile-home.png', caption: 'Home' }],
      },
      lessons: [
        {
          skill: 'Requirements gathering',
          note: "The BLEPT department described what they needed in their own terms. Turning that into workflows was the actual work, not the screens.",
        },
        {
          skill: 'Automating the real bottleneck',
          note: 'Exam import and export mattered more than the exam-taking UI, because hand-keying content was the thing standing in the way.',
        },
        {
          skill: 'Prisma ORM & PostgreSQL',
          note: 'A typed schema with migrations, shared between an Express API and a React client.',
        },
      ],
      todos: [
        'Add screenshots: mock exam in progress, flashcards, score analytics, staff import/export screen.',
        'Only one mobile capture so far — worth adding the mock exam and flashcards on mobile.',
      ],
    },
  },
  {
    id: 'letreview',
    title: 'LETReview',
    monogram: 'LR',
    category: 'personal',
    categoryLabel: 'Independent',
    featured: true,
    description:
      'Over 120 users and 4,000 visits in its first fourteen days. It is a licensure exam reviewer built as a progressive web app, with quiz mode, flashcards, and gamification (daily streaks, achievements, virtual pets) to keep people coming back. Firebase handles authentication and the realtime database.',
    highlights: [
      'Over 120 users and 4,000 visits in its first 14 days',
      'Licensure exam reviewer built as a progressive web app',
      'Quiz mode, flashcards, streaks and achievements',
    ],
    image: image('letreview')?.url,
    hint: image('letreview')?.hint,
    tech: ['Next.js', 'TypeScript', 'React', 'Firebase', 'Tailwind CSS', 'PWA'],
    link: 'https://letreview.vercel.app/',
    linkKind: 'demo',
    detail: {
      overview:
        'A licensure exam reviewer built as a progressive web app: quiz mode, flashcards, and gamification in the form of daily streaks, achievements and virtual pets. It reached over 120 users and 4,000 visits within 14 days of launch. Firebase handles authentication and the realtime database.',
      role: 'Independent project — sole developer.',
      shots: {
        desktop: [
          { src: '/portfolio/let-review/landing.png', caption: 'Landing page' },
          { src: '/portfolio/let-review/app-preview.png', caption: 'App preview' },
        ],
        fullPage: [],
        mobile: [
          { src: '/portfolio/let-review/feature-reviewer.png', caption: 'Reviewer' },
          { src: '/portfolio/let-review/feature-challenges.png', caption: 'Challenges' },
          { src: '/portfolio/let-review/feature-progress.png', caption: 'Progress' },
          { src: '/portfolio/let-review/feature-timer.png', caption: 'Timer' },
          { src: '/portfolio/let-review/letreviewmobile1.png' },
          { src: '/portfolio/let-review/letreviewmobile2.png' },
          { src: '/portfolio/let-review/letreviewmobile3.png' },
          { src: '/portfolio/let-review/letreviewmobile4.png' },
          { src: '/portfolio/let-review/letreviewmobile5.png' },
        ],
      },
      lessons: [
        {
          skill: 'Progressive web apps',
          note: 'Shipping as a PWA is what put it on a phone home screen without going near an app store.',
        },
        {
          skill: 'Designing for retention',
          note: 'Streaks, achievements and virtual pets were the reason people came back: 120+ users and 4,000+ visits in the first 14 days.',
        },
        {
          skill: 'Firebase',
          note: 'Authentication and a realtime database from one provider, integrated end to end.',
        },
      ],
      todos: [
        'Add a desktop screenshot of quiz mode and of the achievements screen.',
        'Caption letreviewmobile1 through 5 — the first four mobile shots are captioned, these are not.',
      ],
    },
  },
  {
    id: 'gdgoc',
    title: 'GDGOC Official Website',
    monogram: 'GD',
    category: 'personal',
    categoryLabel: 'Independent',
    featured: false,
    description:
      'Official Google Developer Groups on Campus website for CTU–Main Campus, coordinating technical team contributions and site updates.',
    highlights: [
      'Official GDGOC website for CTU–Main Campus',
      'Coordinates technical team contributions and site updates',
    ],
    image: image('gdgoc')?.url,
    hint: image('gdgoc')?.hint,
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    link: 'https://ctu-gdgoc.vercel.app',
    linkKind: 'demo',
    detail: {
      overview:
        'GDGOC Official Website: the Google Developer Groups on Campus website for CTU–Main Campus, coordinating technical team contributions and site updates.',
      role: 'Developer and maintainer — coordinates technical team contributions and site updates.',
      shots: {
        desktop: [
          { src: '/portfolio/gdgoc/gdgoc.png' },
          { src: '/portfolio/gdgoc/gdgoc2.png' },
        ],
        fullPage: [],
        mobile: [],
      },
      lessons: [
        {
          skill: 'Maintaining a team site',
          note: 'Coordinating technical team contributions and keeping the chapter site current.',
        },
      ],
      todos: ['Desktop screenshots added. Add mobile-viewport captures if the site is viewed on phones.'],
    },
  },
  {
    id: 'bnhs',
    title: 'BNHS eDocument Request and Tracking',
    monogram: 'BN',
    category: 'client',
    categoryLabel: 'Client work',
    featured: true,
    description:
      'Bato National High School was running document requests on paper. I built the backend in Laravel on an MVC structure and designed the PostgreSQL schema, then used Livewire for the interactive parts and Cloudinary for file storage. The requirements came from sitting down with the school administration.',
    highlights: [
      'Replaces paper document requests at Bato National High School',
      'Laravel MVC backend with a PostgreSQL schema',
      'Led a three-person team analyzing the school workflow',
    ],
    image: image('bnhs')?.url,
    hint: image('bnhs')?.hint,
    tech: ['Laravel', 'Livewire', 'PostgreSQL', 'Tailwind CSS', 'Cloudinary'],
    link: 'https://bnhsedocumentrequest.onrender.com/',
    linkKind: 'demo',
    detail: {
      overview:
        'Bato National High School was running document requests on paper. This replaces that with a request and tracking system: the backend is Laravel on an MVC structure over a PostgreSQL schema I designed, Livewire handles the interactive parts without leaving PHP, and Cloudinary stores the uploaded files.',
      role: 'Led a three-person team analyzing Bato National High School workflow; backend Laravel/PostgreSQL, email notifications, and status tracking.',
      shots: {
        desktop: [{ src: '/portfolio/bnhs/bnhs-2.png' }],
        fullPage: [
          { src: '/portfolio/bnhs/bnhs-1.png' },
          { src: '/portfolio/bnhs/bnhs-3.png' },
          { src: '/portfolio/bnhs/bnhs-4.png' },
          { src: '/portfolio/bnhs/bnhs-5.png' },
        ],
        mobile: [],
      },
      lessons: [
        {
          skill: 'Database design',
          note: 'The PostgreSQL schema was designed around the document request and tracking workflow before any screen existed.',
        },
        {
          skill: 'MVC architecture',
          note: 'Laravel MVC kept routing, data and presentation separate as the request workflow grew.',
        },
        {
          skill: 'Requirements gathering',
          note: 'The requirements came out of conversations with the school administration rather than a written spec.',
        },
        {
          skill: 'Livewire',
          note: 'Interactive views without a separate JavaScript front end, which kept the whole thing in one language.',
        },
      ],
      todos: [
        'The four tall captures are full-page scrolls, not mobile viewports — label confirmed. Add real mobile screenshots if students request documents on phones.',
        'Add captions to bnhs-1 through bnhs-5 once you confirm which screen each one is.',
      ],
    },
  },
  {
    id: 'medicare',
    title: 'MediCare Clinic System',
    monogram: 'MC',
    category: 'coursework',
    categoryLabel: 'Coursework',
    featured: false,
    description:
      'A clinic management system covering patient records, appointments and billing across administrator, staff, doctor and patient roles. Built on custom PHP routing with Supabase behind it.',
    highlights: [
      'Patient records, appointments and billing',
      'Four roles: administrator, staff, doctor and patient',
      'Custom PHP routing with Supabase behind it',
    ],
    image: image('medicare')?.url,
    hint: image('medicare')?.hint,
    tech: ['PHP', 'Supabase', 'PostgreSQL', 'Tailwind CSS', 'Cloudinary'],
    link: 'https://github.com/baphus/Medi-Care-AP3-Project',
    linkKind: 'github',
    detail: {
      overview:
        'A clinic management system covering patient records, appointments and billing, with four roles on one data model: administrator, staff, doctor and patient. Built on custom PHP routing rather than a framework, with Supabase behind it and Cloudinary for file storage.',
      role: 'Coursework build (AP3).',
      shots: {
        desktop: [
          { src: '/portfolio/medicare-clinic/landing.jpg', caption: 'Landing page' },
          { src: '/portfolio/medicare-clinic/register.png', caption: 'Registration' },
          { src: '/portfolio/medicare-clinic/dashboard.png', caption: 'Admin dashboard' },
          { src: '/portfolio/medicare-clinic/dashboard2.png', caption: 'Dashboard, second view' },
          { src: '/portfolio/medicare-clinic/patients.png', caption: 'Patient records' },
          { src: '/portfolio/medicare-clinic/patient-dashboard.png', caption: 'Patient dashboard' },
          { src: '/portfolio/medicare-clinic/appointments.png', caption: 'Appointments' },
        ],
        fullPage: [],
        mobile: [],
      },
      lessons: [
        {
          skill: 'Role-based data modelling',
          note: 'Administrator, staff, doctor and patient all read the same records through different permissions.',
        },
        {
          skill: 'Routing without a framework',
          note: 'Custom PHP routing meant building by hand what Laravel would otherwise have handed me.',
        },
      ],
      todos: [
        'NOT ON YOUR RÉSUMÉ — nothing to source from. Confirm your role and whether this was solo or a group build.',
        'What did custom PHP routing actually teach you? The lesson above is inferred from the stack, not from anything you have written down.',
        'Was billing implemented, or scoped and dropped? The card blurb claims it.',
      ],
    },
  },
  {
    id: 'cinema',
    title: 'Absolute Cinema Ticketing',
    monogram: 'AC',
    category: 'coursework',
    categoryLabel: 'Coursework',
    featured: false,
    description:
      'I taught myself PHP and MySQL to build this one. It books cinema tickets, and the interesting problem was stopping double bookings and showtime conflicts, so it has a full admin side for managing movies, screens and schedules.',
    highlights: [
      'Books cinema tickets and manages showtimes',
      'Full admin side for movies, screens and schedules',
      'Self-taught PHP and MySQL build',
    ],
    image: image('cinema')?.url,
    hint: image('cinema')?.hint,
    tech: ['PHP', 'MySQL', 'JavaScript', 'HTML', 'CSS'],
    link: 'https://github.com/baphus/AbsoluteCinema',
    linkKind: 'github',
    detail: {
      overview:
        'A cinema ticket booking system with a full admin side for managing movies, screens and schedules. The interesting problem was never the booking form — it was stopping double bookings and showtime conflicts. I taught myself PHP and MySQL to build it.',
      role: 'Sole developer. Self-taught PHP and MySQL for this build.',
      shots: {
        desktop: [
          { src: '/portfolio/absolute-cinema/absolute.png' },
          { src: '/portfolio/absolute-cinema/absolute2.png' },
          { src: '/portfolio/absolute-cinema/absolute3.png' },
          { src: '/portfolio/absolute-cinema/absolute4.png' },
          { src: '/portfolio/absolute-cinema/absolute6.png' },
          { src: '/portfolio/absolute-cinema/absolute7.png' },
          { src: '/portfolio/absolute-cinema/absolute8.png' },
          { src: '/portfolio/absolute-cinema/absolute9.png' },
          { src: '/portfolio/absolute-cinema/absolute10.png' },
          { src: '/portfolio/absolute-cinema/absolute11.png' },
          { src: '/portfolio/absolute-cinema/absolute12.png' },
          { src: '/portfolio/absolute-cinema/absolute13.png' },
        ],
        fullPage: [{ src: '/portfolio/absolute-cinema/absolute1.png' }],
        mobile: [],
      },
      lessons: [
        {
          skill: 'Teaching myself a stack',
          note: 'PHP and MySQL were both new to me when this started. It is where the backend work began.',
        },
        {
          skill: 'Booking conflicts',
          note: 'The hard part was preventing double bookings and showtime clashes — two people reaching for the same seat is a data problem, not a UI one.',
        },
      ],
      todos: [
        'NOT ON YOUR RÉSUMÉ — nothing to source from beyond the card blurb.',
        'How did you actually prevent double bookings? Unique constraints, transactions, row locks, application checks? This is the most interesting thing in the project and there is no record of the answer.',
        'Twelve uncaptioned screenshots. Worth captioning the 4-5 best and cutting the rest — 12 near-identical 624x384 shots dilute the good ones.',
      ],
    },
  },
  {
    id: 'portfolio',
    slug: 'sephus-tech',
    title: 'This Portfolio',
    monogram: 'JS',
    category: 'personal',
    categoryLabel: 'Independent',
    featured: false,
    description: 'The site you are reading. Next.js and Tailwind, themed after Mac OS X.',
    highlights: [
      'Next.js, React and TypeScript with Tailwind CSS',
      'Aqua-themed windows, pinstripes, traffic lights and a dock',
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    link: 'https://github.com/baphus',
    linkKind: 'github',
    detail: {
      overview:
        'The site you are reading: a responsive personal portfolio built and deployed to show the projects and the stack. Next.js App Router, React and TypeScript, Tailwind for styling, themed after Mac OS X Aqua — windows, pinstripes, traffic lights and a dock.',
      role: 'Independent project — sole developer.',
      shots: { desktop: [], fullPage: [], mobile: [] },
      lessons: [
        {
          skill: 'Building a design system from a reference',
          note: 'Aqua is a real, documented visual language. Rebuilding it in CSS tokens meant reading how it worked rather than approximating the vibe.',
        },
      ],
      todos: [
        'No screenshots — a portfolio screenshotting itself is redundant, so the gallery is intentionally empty here.',
        'Add a second lesson once this redesign settles.',
      ],
    },
  },
  {
    id: 'worksphase',
    title: 'WorksPhase — WordPress Rental Management Site & Plugin',
    monogram: 'WP',
    category: 'personal',
    categoryLabel: 'Independent',
    featured: true,
    description:
      'A live WordPress site for renting private offices and dedicated desks: a custom theme for the public site and a custom plugin that runs the whole rental business — workspaces, customers, reservations and the staff dashboard. Deployed to InfinityFree by GitHub Actions.',
    highlights: [
      'Live WordPress site for private offices and dedicated desks',
      'Custom plugin and theme — no page builder',
      'Deployed to InfinityFree by GitHub Actions',
    ],
    image: '/portfolio/worksphase/public-landing.png',
    tech: [
      'WordPress',
      'PHP',
      'Custom plugin',
      'Custom theme',
      'Custom post types',
      'Post meta',
      'WP-CLI',
      'MySQL',
      'CSS design system',
      'GitHub Actions',
      'InfinityFree',
    ],
    link: 'https://worksphase.infinityfree.me',
    linkKind: 'demo',
    detail: {
      overview:
        'WorksPhase is a WordPress site for a workspace rental business, built from scratch rather than with a page builder. The centrepiece is a custom staff dashboard that lives inside wp-admin: its own shell with a sidebar and top bar, light and dark themes, a command-palette search, and list tables with search, filters, sorting and pagination for workspaces, customers and reservations. A booking dashboard shows booked value, occupancy and a 12-month series, and each reservation can be approved or rejected in place. Behind it, the custom plugin holds the business logic: custom post types for workspaces, customers, reservations and messages, an inquiry form on the public site, and a role and capability model that separates staff from administrators. The custom theme is the public side — a landing page, a workspaces archive, single workspace pages with a photo gallery and rates, a blog, About and Contact. Everything is standard WordPress: no custom database tables, so workspaces, customers and reservations are posts and post meta and a normal WordPress export carries the data. The site is deployed to InfinityFree automatically — a push to main runs a PHP syntax check, then uploads only the custom theme and plugin over FTP, with no remote deletions and no database access. There is no online payment; inquiries are confirmed by staff and paid offline.',
      role: 'Independent project — sole developer. WordPress plugin and theme architecture, dashboard UI, deployment pipeline.',
      facts: [
        { label: 'Live site', value: 'worksphase.infinityfree.me' },
        { label: 'Architecture', value: 'Custom plugin (business logic) + custom theme (public site)' },
        { label: 'Data model', value: 'Custom post types and post meta — no custom database tables' },
        { label: 'Staff dashboard', value: 'Own wp-admin shell: sidebar, top bar, light and dark themes, list tables with search, filters, sorting and pagination' },
        { label: 'Access control', value: 'rental_staff role with a manage_workspace_rentals capability' },
        { label: 'Deployment', value: 'GitHub Actions → PHP lint → FTP upload of theme and plugin only' },
        { label: 'Hosting', value: 'InfinityFree (free hosting, no SSH or WP-CLI)' },
        { label: 'Testing', value: 'WP-CLI business-logic suite and an HTTP flow suite' },
      ],
      shots: {
        desktop: [
          { src: '/portfolio/worksphase/public-landing.png', caption: 'Landing page - hero, availability card and the public navigation' },
          { src: '/portfolio/worksphase/public-workspaces.png', caption: 'Workspaces archive - every rentable office and desk' },
          { src: '/portfolio/worksphase/public-workspace.png', caption: 'Single workspace - photo gallery, daily and monthly rates and the inquiry button' },
          { src: '/portfolio/worksphase/public-about.png', caption: 'About page - story and workspace photography' },
          { src: '/portfolio/worksphase/public-contact.png', caption: 'Contact page - direct details and the inquiry form' },
          { src: '/portfolio/worksphase/public-post.png', caption: 'Blog article - standard WordPress posts with featured images' },
          { src: '/portfolio/worksphase/dashboard-light.png', caption: 'Staff dashboard - booked value, occupancy and recent reservations' },
          { src: '/portfolio/worksphase/workspaces-light.png', caption: 'Workspaces - rates, capacity and status per rentable unit' },
          { src: '/portfolio/worksphase/workspace-form.png', caption: 'Add workspace - the custom admin form with rates, amenities and photo upload' },
          { src: '/portfolio/worksphase/reservation-detail.png', caption: 'Reservation detail - quoted amount, dates and the approve/reject actions' },
          { src: '/portfolio/worksphase/customer-detail.png', caption: 'Customer detail - contact details, notes and booking history' },
          { src: '/portfolio/worksphase/settings.png', caption: 'Settings - the administrator-only currency option' },
          { src: '/portfolio/worksphase/dashboard-dark.png', caption: 'The dashboard in the dark theme' },
          { src: '/portfolio/worksphase/reservations-dark.png', caption: 'Reservations in the dark theme - status filters, approve and reject in the row' },
        ],
        fullPage: [
          { src: '/portfolio/worksphase/landing-full.png', caption: 'Full landing page - hero, values, explore spaces, pricing and contact' },
          { src: '/portfolio/worksphase/workspaces-archive.png', caption: 'Full workspaces archive - cards read live data from the plugin' },
          { src: '/portfolio/worksphase/workspace-detail.png', caption: 'Full single workspace - photo gallery, rates and amenities' },
        ],
        mobile: [],
      },
      lessons: [
        {
          skill: 'WordPress plugin architecture',
          note: 'Split the business logic into focused classes — workspaces, customers, reservations, stats, inquiry — and kept the data model on post types and post meta so it stays portable.',
        },
        {
          skill: 'Building an admin UI in wp-admin',
          note: 'The staff dashboard is its own shell inside wp-admin: sidebar, top bar, light and dark themes, a booking dashboard with metrics, and a reusable list-table component with search, filters, sorting and pagination.',
        },
        {
          skill: 'A reusable list-table component',
          note: 'WR_Table powers every list screen — search, filters, sorting and pagination — so the dashboard stays consistent instead of repeating table code per page.',
        },
        {
          skill: 'Capabilities over roles',
          note: 'A rental_staff role with a dedicated manage_workspace_rentals capability, so staff can run bookings without touching site settings.',
        },
        {
          skill: 'Security in WordPress',
          note: 'Nonces on every form, capability checks before every action, sanitizing and escaping throughout, a honeypot on the public inquiry form, and image-only upload validation.',
        },
        {
          skill: 'CI/CD for a host without SSH',
          note: 'InfinityFree has no SSH or WP-CLI, so deployment is GitHub Actions over FTP — lint first, upload only the theme and plugin, never delete remote files, credentials in GitHub Secrets.',
        },
        {
          skill: 'Reservation conflict rules',
          note: 'Pending, Approved and Occupied reservations block overlapping dates for the same workspace, with inclusive dates; the inquiry form rejects conflicts immediately and approving re-checks them.',
        },
      ],
      todos: [],
    },
  },
];

/** Shared by the standalone Projects page and the desktop Projects sidebar. */
export const projectFilters: { id: string; label: string; match: (project: Project) => boolean }[] = [
  { id: 'featured', label: 'Featured', match: (p) => p.featured },
  { id: 'all', label: 'All', match: () => true },
  { id: 'built-for', label: 'Built for others', match: (p) => p.category === 'capstone' || p.category === 'client' },
  { id: 'personal', label: 'Independent', match: (p) => p.category === 'personal' },
  { id: 'hackathon', label: 'Hackathons', match: (p) => p.category === 'hackathon' },
  { id: 'coursework', label: 'Coursework', match: (p) => p.category === 'coursework' },
];
/** Short Finder-style label: the part before an em-dash subtitle. */
export function projectShortName(project: Project): string {
  return project.title.split(/\s+—\s+/)[0].trim();
}

export type ProjectSortKey = 'project' | 'kind' | 'builtWith';
export type SortDirection = 'asc' | 'desc';

const projectSortValue: Record<ProjectSortKey, (project: Project) => string> = {
  project: projectShortName,
  kind: (project) => project.categoryLabel,
  builtWith: (project) => project.tech.join(', '),
};

/** Sort a copy of the rows, falling back to the short name as a stable tie-breaker. */
export function sortProjects(rows: Project[], key: ProjectSortKey, direction: SortDirection = 'asc'): Project[] {
  const sign = direction === 'asc' ? 1 : -1;
  const compare = (a: string, b: string) => a.localeCompare(b, 'en', { sensitivity: 'base', numeric: true });
  return [...rows].sort((a, b) =>
    sign * (compare(projectSortValue[key](a), projectSortValue[key](b)) || compare(projectShortName(a), projectShortName(b))));
}

/** Keep the preview in sync with the list, falling back to the first visible row. */
export function previewProject(rows: Project[], selectedId?: string | null): Project | undefined {
  return rows.find((project) => project.id === selectedId) ?? rows[0];
}

/** Verified preview lines, with existing case-study facts as a fallback. */
export function projectHighlights(project: Project): string[] {
  if (project.highlights?.length) return project.highlights;
  return (project.detail?.facts ?? []).slice(0, 3).map((fact) => `${fact.label}: ${fact.value}`);
}

/** A project only offers "Learn more" when there is more to show. */
export function hasDetail(project: Project): boolean {
  if (!project.detail) return false;
  const { overview, lessons, resources, shots } = project.detail;
  return (
    Boolean(overview) &&
    (lessons.length > 0 || shots.desktop.length > 0 || (resources?.length ?? 0) > 0)
  );
}

export function projectSlug(project: Project): string {
  return project.slug ?? project.id;
}

export function projectPath(project: Project): string {
  return `/portfolio/${projectSlug(project)}`;
}

export function projectById(id: string): Project | undefined {
  return projects.find((project) => project.id === id || projectSlug(project) === id);
}

export function shotCount(detail: ProjectDetail): number {
  return detail.shots.desktop.length + detail.shots.fullPage.length + detail.shots.mobile.length;
}
