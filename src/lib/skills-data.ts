/**
 * Single source for the skills list.
 *
 * This array was previously duplicated verbatim in skills.tsx and
 * tech-marquee.tsx, so the two could drift apart. Entries are grounded in the résumé
 * and implementation evidence from the projects shown here.
 */

import { projects, type Project } from '@/lib/projects-data';

export type SkillCategory = 'practice' | 'language' | 'frontend' | 'backend' | 'data' | 'tools' | 'ai';

/** Lucide fallback marks for skills without a working brand icon. */
export type SkillGlyph =
  | 'workflow'
  | 'refresh'
  | 'webhook'
  | 'shield'
  | 'transactions'
  | 'flask'
  | 'chart'
  | 'database'
  | 'pipeline'
  | 'cloud'
  | 'cloud-upload'
  | 'rocket'
  | 'terminal'
  | 'mail'
  | 'bot'
  | 'sparkles'
  | 'monitor-play';

export interface Skill {
  title: string;
  category: SkillCategory;
  /** simpleicons.org slug. Omit when there is no working brand mark. */
  slug?: string;
  /** Fallback mark when no brand icon applies, or the brand mark fails to load. */
  icon?: SkillGlyph;
  description: string;
  /** Concrete evidence bullets grounded in projects, roles, education or certifications. */
  details?: string[];
  /** Additional project case studies beyond exact tech-name matches. */
  projectIds?: string[];
  /** Experience role companies where the skill was applied. */
  roleCompanies?: string[];
  /** Education institution or certification names that reference the skill. */
  educationIds?: string[];
  /** Note slugs that discuss the skill. */
  noteSlugs?: string[];
  featured?: boolean;
}

export const skills: Skill[] = [
  // Practice
  {
    title: 'System Analysis & Design',
    category: 'practice',
    icon: 'workflow',
    description:
      'Client interviews and business-rule mapping for ETHN Courts, alongside systems analysis on OWBAP.',
    details: [
      'Interviewed the ETHN Courts client and mapped booking rules, rates, schedules and staff workflows into requirements.',
      'Analysed core business processes across agencies for OWBAP and designed the case tracking and referral architecture.',
      'Led a three-person team analysing Bato National High School’s document request workflow.',
      'Translated Cebu Normal University BLEPT department requirements into reviewer workflows for Normalite EDGE.',
    ],
    projectIds: ['ethn-courts', 'owbap', 'bnhs', 'normalite'],
    roleCompanies: ['ETHN Courts'],
    educationIds: ['Cebu Technological University'],
    noteSlugs: ['systems-analysis'],
    featured: true,
  },
  {
    title: 'MVC Architecture',
    category: 'practice',
    slug: 'laravel',
    description: 'Structuring Laravel applications so routing, data and presentation stay separate.',
    details: [
      'Built the BNHS document request and tracking backend in Laravel on an MVC structure over a PostgreSQL schema.',
      'OWBAP pairs Laravel 13 with React through Inertia.js, keeping routing and data on the Laravel side.',
    ],
    projectIds: ['bnhs', 'owbap'],
    featured: true,
  },
  {
    title: 'SDLC',
    category: 'practice',
    icon: 'refresh',
    description:
      'Requirements through deployment and maintenance at Edufied; client delivery, launch, and ongoing support for ETHN Courts.',
    details: [
      'At Edufied, worked from requirements through deployment and supported QA, demo and production stages.',
      'Delivered ETHN Courts from client interviews through a November 29, 2026 launch and continuing customer support.',
      'Shipped OWBAP with technical documentation covering architecture, API contracts, deployment and CI/CD.',
      'Built WorksPhase from plugin and theme architecture through a GitHub Actions deployment pipeline to a live site.',
    ],
    projectIds: ['ethn-courts', 'owbap', 'worksphase'],
    roleCompanies: ['ETHN Courts', 'Edufied Pte'],
    featured: true,
  },
  {
    title: 'RESTful APIs',
    category: 'practice',
    icon: 'webhook',
    description: 'Designing and consuming HTTP APIs with Laravel, Express, and Next.js route handlers, including booking and staff workflows.',
    details: [
      'Built serverless API routes and PostgreSQL data access for CKGrounds staff dashboards and booking tools.',
      'Developed backend RESTful APIs and MongoDB features across the Edufied product as a Full Stack Developer Trainee.',
      'Built the Express API for Normalite EDGE and Next.js route handlers for ETHN Courts.',
      'Documented the OWBAP API contracts alongside its architecture and deployment docs.',
    ],
    projectIds: ['ckgrounds', 'normalite', 'ethn-courts', 'owbap'],
    roleCompanies: ['CKGrounds', 'Edufied Pte'],
    featured: true,
  },
  {
    title: 'Authentication & Access Control',
    category: 'practice',
    icon: 'shield',
    description:
      'Email OTP, TOTP multi-factor, role-based access control, row-level security, audit logging and rate limiting.',
    details: [
      'OWBAP layers email OTP, TOTP multi-factor authentication, role-based access control, audit logging and rate limiting.',
      'OEC Verify enforces role-based permissions and Postgres row-level security, with encrypted QR-verifiable receipt tokens.',
      'ETHN Courts uses Supabase authentication and private file storage with server-side staff authorization.',
      'WorksPhase checks nonces and capabilities before actions, with a dedicated rental_staff capability for staff bookings.',
    ],
    projectIds: ['owbap', 'oec-verify', 'ethn-courts', 'worksphase'],
    roleCompanies: ['ETHN Courts'],
    featured: true,
  },
  {
    title: 'Database Transactions & Concurrency',
    category: 'practice',
    icon: 'transactions',
    description: 'SQL transactions, row locks, and idempotency keys for booking holds and retry-safe operations on ETHN Courts.',
    details: [
      'Used parameterized SQL, row locks and idempotency keys for ETHN Courts booking holds and retry-safe checkout operations.',
      'WorksPhase blocks overlapping reservation dates for pending, approved and occupied bookings, re-checking conflicts on approval.',
      'Absolute Cinema was built around preventing double bookings and showtime conflicts.',
    ],
    projectIds: ['ethn-courts', 'worksphase', 'cinema'],
    roleCompanies: ['ETHN Courts'],
    featured: true,
  },
  {
    title: 'Automated Testing',
    category: 'practice',
    icon: 'flask',
    description: 'Node.js tests and disposable PostgreSQL integration-test infrastructure for ETHN booking and staff workflows.',
    details: [
      'OWBAP has 276 automated tests covering 21 modules, with CI and security checks.',
      'Normalite EDGE is covered by 157 automated tests.',
      'WorksPhase has a WP-CLI business-logic suite and an HTTP flow suite.',
      'ETHN Courts uses Node.js tests and disposable PostgreSQL integration-test infrastructure.',
    ],
    projectIds: ['owbap', 'normalite', 'worksphase', 'ethn-courts'],
    featured: true,
  },
  {
    title: 'Reporting & Data Interfaces',
    category: 'practice',
    icon: 'chart',
    description: 'Booking tables, calendar views, finance charts, and XLSX exports using TanStack Table, Recharts, and spreadsheet generation on ETHN Courts.',
    details: [
      'ETHN Courts staff tools include booking tables, calendar views, finance charts and XLSX exports.',
      'CKGrounds admin screens include revenue totals and monthly charts, booking calendars and an activity log.',
      'WorksPhase staff dashboard shows booked value, occupancy and a 12-month series over reusable list tables.',
    ],
    projectIds: ['ethn-courts', 'ckgrounds', 'worksphase'],
    roleCompanies: ['ETHN Courts', 'CKGrounds'],
  },

  // Languages
  {
    title: 'PHP',
    category: 'language',
    slug: 'php',
    description: 'My first backend language: Laravel, the WordPress plugin and theme behind WorksPhase, and the older coursework.',
    details: [
      'Laravel backend and PostgreSQL schema for the BNHS document request and tracking system.',
      'WordPress plugin and theme for WorksPhase, including WP-CLI business-logic tests.',
      'OWBAP is built on Laravel 13 with Inertia.js and React.',
      'Self-taught PHP and MySQL for Absolute Cinema; also used PHP for the MediCare clinic coursework.',
    ],
    projectIds: ['bnhs', 'owbap'],
    featured: true,
  },
  {
    title: 'TypeScript',
    category: 'language',
    slug: 'typescript',
    description: 'The default for anything I build on Next.js or Express.',
    details: [
      'Used across ETHN Courts, CKGrounds, OEC Verify, Normalite EDGE, LETReview, GDGOC and this portfolio.',
      'Normalite EDGE shares a typed Prisma schema and migrations between its Express API and React client.',
    ],
    featured: true,
  },
  {
    title: 'JavaScript',
    category: 'language',
    slug: 'javascript',
    description: 'Browser scripting, and the runtime underneath the Node work.',
    details: [
      'Used in Absolute Cinema for browser scripting alongside PHP and MySQL.',
      'The runtime underneath Node.js and Express on Normalite EDGE and the Next.js projects.',
    ],
    projectIds: ['normalite'],
  },
  {
    title: 'Python',
    category: 'language',
    slug: 'python',
    description: 'Scripting and small data tasks.',
  },
  {
    title: 'HTML & CSS',
    category: 'language',
    slug: 'html5',
    description: 'Semantic markup and responsive styling for the web interfaces across these projects.',
    details: [
      'Markup and styling for Absolute Cinema, MediCare and every React and Next.js interface on this site.',
      'WorksPhase public theme uses a CSS design system; this portfolio is styled with Tailwind CSS.',
      'LETReview is a responsive PWA, and Tul.AI supports multilingual layouts in Bisaya, Tagalog and English.',
    ],
    projectIds: ['medicare', 'worksphase', 'portfolio', 'letreview', 'tulai'],
    noteSlugs: ['why-tiger-desktop'],
  },

  // Frontend
  {
    title: 'React',
    category: 'frontend',
    slug: 'react',
    description: 'Components and hooks for customer booking, staff dashboards, and the interfaces of ETHN Courts, OWBAP, Normalite EDGE, and LETReview.',
    details: [
      'Customer booking and staff dashboards on ETHN Courts; reviewer flows for Normalite EDGE and LETReview.',
      'OWBAP pairs React with Laravel 13 through Inertia.js.',
      'Also used on OEC Verify, GDGOC and this portfolio.',
    ],
    noteSlugs: ['why-tiger-desktop'],
    featured: true,
  },
  {
    title: 'Next.js',
    category: 'frontend',
    slug: 'nextdotjs',
    description: 'App Router, server components, and route handlers for full-stack client systems, including ETHN Courts.',
    details: [
      'App Router, server components and route handlers on ETHN Courts, CKGrounds, OEC Verify and LETReview.',
      'Also powers GDGOC and this portfolio.',
    ],
    noteSlugs: ['why-tiger-desktop'],
    featured: true,
  },
  {
    title: 'Inertia.js',
    category: 'frontend',
    slug: 'inertia',
    description: 'Wiring a React front end straight onto Laravel routes without a separate API.',
    details: [
      'OWBAP connects a React front end to Laravel 13 routes through Inertia.js without a separate API.',
    ],
    featured: true,
  },
  {
    title: 'Livewire',
    category: 'frontend',
    slug: 'livewire',
    description: 'Interactive Laravel views without leaving PHP. Used on the BNHS system.',
    details: [
      'BNHS uses Livewire for interactive document request and tracking views without leaving PHP.',
    ],
  },
  {
    title: 'Tailwind CSS',
    category: 'frontend',
    slug: 'tailwindcss',
    description: 'Utility-first styling on every project since 2024.',
    details: [
      'Used on ETHN Courts, CKGrounds, OEC Verify, LETReview, GDGOC, BNHS, MediCare and this portfolio.',
      'WorksPhase uses its own CSS design system rather than Tailwind.',
    ],
    noteSlugs: ['why-tiger-desktop'],
    featured: true,
  },
  {
    title: 'UI Component Libraries',
    category: 'frontend',
    slug: 'radixui',
    description: 'Interfaces built with shadcn/ui and Radix across projects, and Base UI primitives on ETHN Courts.',
    details: [
      'ETHN Courts staff interface uses Base UI components.',
      'WorksPhase has a custom wp-admin shell with its own sidebar, top bar, themes, command palette and reusable list-table component.',
      'Interfaces across projects are built with shadcn/ui and Radix.',
    ],
    projectIds: ['ethn-courts', 'worksphase'],
  },

  // Backend
  {
    title: 'Laravel',
    category: 'backend',
    slug: 'laravel',
    description: 'Eloquent, queues, middleware and policies. Version 13 on OWBAP.',
    details: [
      'OWBAP runs Laravel 13 with Inertia.js, PostgreSQL, Redis and S3-compatible storage.',
      'BNHS uses Laravel MVC with Livewire and a PostgreSQL schema.',
    ],
    projectIds: ['owbap'],
    featured: true,
  },
  {
    title: 'WordPress',
    category: 'backend',
    slug: 'wordpress',
    description: 'Custom plugins and themes, custom post types and post meta, capabilities, nonces, the Customizer and a staff dashboard inside wp-admin on WorksPhase.',
    details: [
      'WorksPhase: custom plugin for workspaces, customers, reservations and messages; custom theme for the public site.',
      'Staff dashboard inside wp-admin with light and dark themes, list tables, search, filters and pagination.',
      'Capability-based access with nonces, sanitizing, escaping and upload validation.',
      'WP-CLI business-logic tests and GitHub Actions lint-then-FTP deployment.',
    ],
    noteSlugs: ['worksphase-notes'],
    featured: true,
  },
  {
    title: 'Node.js',
    category: 'backend',
    slug: 'nodedotjs',
    description: 'Server-side JavaScript for the Express and Next.js work.',
    details: [
      'Express API and Prisma ORM over PostgreSQL for Normalite EDGE.',
      'ETHN Courts uses the Node.js test runner and disposable PostgreSQL integration tests.',
    ],
    projectIds: ['ethn-courts'],
    featured: true,
  },
  {
    title: 'Express',
    category: 'backend',
    slug: 'express',
    description: 'The API layer behind Normalite EDGE.',
    details: [
      'Express API behind Normalite EDGE, with JWT security, rate limits and a Prisma/PostgreSQL data layer.',
    ],
    featured: true,
  },
  {
    title: 'JWTs',
    category: 'backend',
    slug: 'jsonwebtokens',
    description: 'Stateless session tokens for API authentication.',
    details: [
      'Normalite EDGE API uses JWT security and rate limits.',
    ],
    projectIds: ['normalite'],
  },
  {
    title: 'Redis',
    category: 'backend',
    slug: 'redis',
    description: 'Caching and queue backing on OWBAP.',
    details: [
      'OWBAP uses Redis for caching and queues alongside PostgreSQL and S3-compatible storage.',
    ],
  },

  // Data
  {
    title: 'SQL',
    category: 'data',
    icon: 'database',
    description: 'Parameterized PostgreSQL queries, transactional workflows, reporting queries, and SQL-first migrations on ETHN Courts.',
    details: [
      'ETHN Courts uses parameterized SQL, transactions, row locks and idempotency keys, with SQL-first migrations.',
      'Designed PostgreSQL schemas for BNHS document tracking and the OWBAP case workflows.',
      'ETHN Courts booking services query PostgreSQL directly through node-postgres.',
    ],
    projectIds: ['bnhs', 'owbap'],
    featured: true,
  },
  {
    title: 'Drizzle Kit',
    category: 'data',
    slug: 'drizzle',
    description: 'Migration tooling for the SQL-first ETHN schema history; active booking services use node-postgres rather than a Drizzle ORM data layer.',
    details: [
      'Manages the SQL-first migration history for the ETHN Courts PostgreSQL schema.',
    ],
    projectIds: ['ethn-courts'],
  },
  {
    title: 'PostgreSQL',
    category: 'data',
    slug: 'postgresql',
    description: 'Relational schema design, constraints, row-level security, and direct SQL booking transactions on ETHN Courts.',
    details: [
      'ETHN Courts uses PostgreSQL with direct SQL booking transactions, constraints and SQL-first migrations.',
      'OWBAP, Normalite EDGE, OEC Verify, BNHS and MediCare also run on PostgreSQL.',
    ],
    featured: true,
  },
  {
    title: 'MySQL',
    category: 'data',
    slug: 'mysql',
    description: 'Where I started with relational databases, and the database behind the WordPress site on WorksPhase.',
    details: [
      'Self-taught MySQL for Absolute Cinema to handle bookings, showtimes and admin records.',
      'WorksPhase runs on WordPress’s MySQL database with custom post types and post meta.',
    ],
  },
  {
    title: 'Prisma ORM',
    category: 'data',
    slug: 'prisma',
    description: 'Typed schema and migrations for the Node projects.',
    details: [
      'Normalite EDGE shares a typed Prisma schema and migrations between its Express API and React client.',
    ],
    featured: true,
  },
  {
    title: 'Supabase',
    category: 'data',
    slug: 'supabase',
    description: 'Managed PostgreSQL and row-level security on OEC Verify; authentication and private file storage on ETHN Courts.',
    details: [
      'ETHN Courts uses Supabase authentication and private file storage.',
      'OEC Verify uses Supabase’s managed PostgreSQL with row-level security.',
      'MediCare uses Supabase as its backend database service.',
    ],
    featured: true,
  },
  {
    title: 'Firebase',
    category: 'data',
    slug: 'firebase',
    description: 'Authentication and realtime NoSQL. What LETReview runs on.',
    details: [
      'LETReview uses Firebase authentication and realtime database from one provider.',
    ],
  },
  {
    title: 'MongoDB',
    category: 'data',
    slug: 'mongodb',
    description: 'Document database work on the Edufied product’s backend RESTful APIs.',
    details: [
      'Worked on backend RESTful APIs and MongoDB across Edufied’s multi-repo product as a Full Stack Developer Trainee.',
    ],
    roleCompanies: ['Edufied Pte'],
  },
  {
    title: 'AWS Aurora',
    category: 'data',
    icon: 'database',
    description: 'Managed relational database on AWS.',
    details: [
      'Managed relational database service in my AWS toolkit.',
      'Part of the AWS cloud stack alongside Lightsail deployments and S3-compatible storage.',
    ],
  },

  // Tools
  {
    title: 'Zod',
    category: 'tools',
    slug: 'zod',
    description: 'Runtime input validation for forms and API boundaries, including ETHN booking requests.',
    details: [
      'Validates ETHN Courts booking requests and form/API input boundaries.',
    ],
    projectIds: ['ethn-courts'],
  },
  {
    title: 'Nodemailer',
    category: 'tools',
    icon: 'mail',
    description: 'Email transport and opt-in notification delivery workflows on ETHN Courts.',
    details: [
      'Email transport and opt-in notification delivery workflows on ETHN Courts.',
    ],
    projectIds: ['ethn-courts'],
  },
  {
    title: 'Git',
    category: 'tools',
    slug: 'git',
    description: 'Branching and history on every project here.',
    details: [
      'Version control for every project on this site, with public repositories linked from GitHub.',
      'WorksPhase deploys from pushes to main through GitHub Actions.',
    ],
    projectIds: ['worksphase', 'medicare', 'cinema'],
    featured: true,
  },
  {
    title: 'Docker',
    category: 'tools',
    slug: 'docker',
    description: 'Containers so an environment behaves the same everywhere.',
    details: [
      'OWBAP ships as Docker containers on AWS Lightsail.',
    ],
    featured: true,
  },
  {
    title: 'AWS',
    category: 'tools',
    icon: 'cloud',
    description: 'Cloud deployments including OWBAP on AWS Lightsail, plus AWS Aurora and S3-compatible storage.',
    details: [
      'OWBAP runs in Docker containers on AWS Lightsail.',
      'S3-compatible object storage (Cloudflare R2) holds OWBAP case file attachments.',
    ],
    educationIds: ['AWS Student Community Day Participant', 'AWS SBG Core Team Member Badge'],
    noteSlugs: ['now'],
    featured: true,
  },
  {
    title: 'S3 Storage',
    category: 'tools',
    icon: 'cloud-upload',
    description: 'S3-compatible object storage for case file attachments on OWBAP.',
    details: [
      'OWBAP stores case file attachments in S3-compatible object storage (Cloudflare R2).',
    ],
    projectIds: ['owbap'],
  },
  {
    title: 'Cloudinary',
    category: 'tools',
    slug: 'cloudinary',
    description: 'Image and file hosting for the Laravel projects.',
    details: [
      'BNHS stores uploaded document request files in Cloudinary.',
      'MediCare uses Cloudinary for file storage.',
    ],
  },
  {
    title: 'Vercel & Render',
    category: 'tools',
    slug: 'vercel',
    description: 'Where most of these projects are deployed.',
    details: [
      'ETHN Courts, CKGrounds, OEC Verify, LETReview and GDGOC are deployed on Vercel.',
      'BNHS is hosted on Render.',
    ],
    projectIds: ['bnhs'],
  },
  {
    title: 'Heroku',
    category: 'tools',
    icon: 'rocket',
    description: 'Hosting for the MediCare coursework build.',
    details: [
      'Hosting for the MediCare clinic coursework build.',
    ],
    projectIds: ['medicare'],
  },
  {
    title: 'NPM',
    category: 'tools',
    slug: 'npm',
    description: 'Dependency management for the JavaScript side.',
    details: [
      'Dependency management across the Next.js, React and Express projects.',
    ],
    projectIds: ['ethn-courts', 'ckgrounds', 'oec-verify', 'normalite', 'letreview', 'gdgoc', 'portfolio'],
  },
  {
    title: 'XAMPP & Laragon',
    category: 'tools',
    slug: 'xampp',
    description: 'Local PHP and MySQL environments.',
    details: [
      'Local PHP and MySQL environments for Laravel, WordPress and coursework builds.',
    ],
    projectIds: ['bnhs', 'worksphase', 'cinema', 'medicare'],
  },
  {
    title: 'GCP',
    category: 'tools',
    slug: 'googlecloud',
    description: 'Google Cloud Platform, part of my cloud toolkit alongside AWS.',
  },
  {
    title: 'CI/CD',
    category: 'tools',
    icon: 'pipeline',
    description: 'Automated test, security-check and deploy pipelines: CI/security checks on OWBAP and lint-then-deploy on WorksPhase.',
    details: [
      'OWBAP: 276 automated tests plus CI and security checks across 21 modules.',
      'WorksPhase: GitHub Actions lints PHP then uploads only the custom theme and plugin over FTP on every push to main.',
    ],
    projectIds: ['owbap', 'worksphase'],
  },
  {
    title: 'GitHub Actions',
    category: 'tools',
    slug: 'githubactions',
    description: 'Workflows for linting, tests and deployment, including the PHP-syntax-check then FTP deploy of the WorksPhase theme and plugin on every push.',
    details: [
      'WorksPhase deploys on every push to main: PHP syntax check, then FTP upload of only the theme and plugin, with credentials in GitHub Secrets.',
      'OWBAP includes CI and security checks in its automated pipeline.',
    ],
    projectIds: ['owbap'],
    noteSlugs: ['worksphase-notes'],
  },
  {
    title: 'WP-CLI',
    category: 'tools',
    icon: 'terminal',
    description: 'Scripted WordPress setup, demo seeding and business-logic tests for WorksPhase.',
    details: [
      'Scripted WordPress setup, demo seeding and business-logic tests for WorksPhase.',
      'WorksPhase also has an HTTP flow suite alongside the WP-CLI business-logic suite.',
    ],
    noteSlugs: ['worksphase-notes'],
  },
  {
    title: 'Playwright',
    category: 'tools',
    icon: 'monitor-play',
    description: 'Browser-level end-to-end testing.',
  },

  // AI
  {
    title: 'Agentic AI',
    category: 'ai',
    icon: 'bot',
    description: 'Building with AI coding agents using specs and focused prompts, the subject of my AWS Student Builder Group session on Kiro.',
    details: [
      'Hosted “Better Specs, More Focused Prompts with Kiro” for AWS Student Builder Group — CTU on November 28, 2026.',
      'Builds with AI coding agents using specs and focused prompts.',
    ],
    noteSlugs: ['now'],
    featured: true,
  },
  {
    title: 'Claude Code',
    category: 'ai',
    slug: 'claudecode',
    description: 'AI coding agent I build with.',
    details: ['AI coding agent in my build workflow.'],
  },
  {
    title: 'Codex',
    category: 'ai',
    icon: 'bot',
    description: 'AI coding agent I build with.',
    details: ['AI coding agent in my build workflow.'],
  },
  {
    title: 'Kiro',
    category: 'ai',
    icon: 'sparkles',
    description: 'Spec-driven AI IDE, and the topic of “Better Specs, More Focused Prompts with Kiro”, which I hosted on November 28, 2026.',
    details: [
      'Hosted “Better Specs, More Focused Prompts with Kiro” on November 28, 2026, guiding participants through AI-agent workflows and web-app development.',
    ],
    noteSlugs: ['now'],
  },
  {
    title: 'OpenCode',
    category: 'ai',
    slug: 'opencode',
    description: 'AI coding agent I build with.',
    details: ['AI coding agent in my build workflow.'],
  },
  {
    title: 'T3 Code',
    category: 'ai',
    icon: 'terminal',
    description: 'AI coding agent I build with.',
    details: ['AI coding agent in my build workflow.'],
  },
  {
    title: 'DeepSeek',
    category: 'ai',
    slug: 'deepseek',
    description: 'AI model I use for coding and reasoning tasks.',
    details: ['AI model used for coding and reasoning tasks.'],
  },
];

/**
 * The Emphasis bars.
 *
 * These are deliberately NOT proficiency scores. A self-assigned "UI/UX: 74%
 * skilled" is unfalsifiable and a reader discounts it; how much of your
 * attention an area gets is a claim you can actually make. The section copy
 * says so explicitly, so the numbers can't be misread as a self-assessment —
 * and it keeps curiosity at 100% honest rather than a punchline undercutting
 * the five bars above it.
 *
 * They are not shares of a whole and do not sum to 100.
 */
export interface EmphasisArea {
  label: string;
  /** 0–100. Intensity of attention, not proficiency and not share-of-time. */
  value: number;
}

export const emphasisAreas: EmphasisArea[] = [
  { label: 'Backend development & integration', value: 95 },
  { label: 'Database design', value: 92 },
  { label: 'UI/UX design', value: 88 },
  { label: 'Project management', value: 84 },
  { label: 'User research', value: 78 },
  { label: 'Curiosity', value: 100 },
];

export interface SkillGroup {
  id: string;
  label: string;
  /** What this group actually covers. Plain description, not a testimonial. */
  note: string;
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'featured',
    label: 'Featured',
    note: 'What I reach for first, and what the projects on this site are actually built with.',
  },
  {
    id: 'all',
    label: 'All',
    note: 'Tools and practices supported by my résumé and project work, grouped by where they fit.',
  },
  {
    id: 'practice',
    label: 'Practice',
    note: 'How I work rather than what I type: analysis, architecture, and the security controls I put on systems that hold personal data.',
  },
  {
    id: 'language',
    label: 'Languages',
    note: 'PHP and TypeScript carry most of the work. Python is for scripting; HTML and CSS cover the interface layer.',
  },
  {
    id: 'frontend',
    label: 'Frontend',
    note: 'React on its own, React through Inertia onto Laravel, Livewire when staying in PHP is simpler, or WordPress templates and a custom wp-admin dashboard.',
  },
  {
    id: 'backend',
    label: 'Backend',
    note: 'Laravel, WordPress plugins, Express, and Next.js route handlers for application logic, APIs, and access control.',
  },
  {
    id: 'data',
    label: 'Data',
    note: 'PostgreSQL with direct SQL transactions on ETHN Courts; Prisma and Eloquent on other projects; MySQL behind WordPress; MongoDB on the Edufied product. Supabase for auth and storage, Firebase for realtime applications.',
  },
  {
    id: 'tools',
    label: 'Tools',
    note: 'Version control, containers, storage, WordPress tooling and the platforms and pipelines these projects are deployed on.',
  },
  {
    id: 'ai',
    label: 'AI',
    note: 'The AI coding agents and models I build with, and the spec-first habits that keep them useful.',
  },
];

export function filterSkills(groupId: string): Skill[] {
  if (groupId === 'all') return skills;
  if (groupId === 'featured') return skills.filter((skill) => skill.featured);
  return skills.filter((skill) => skill.category === groupId);
}

/** Projects whose listed stack matches the skill title exactly (case-insensitive), plus explicit case-study links. */
export function projectsUsingSkill(skill: Skill): Project[] {
  const needle = skill.title.trim().toLowerCase();
  return projects.filter((project) =>
    skill.projectIds?.includes(project.id) ||
    (needle.length > 0 && project.tech.some((tech) => tech.toLowerCase() === needle)));
}

/** Featured slugs, used to seed the icon cloud. */
export const featuredSlugs = skills
  .filter((skill) => skill.featured && skill.slug)
  .map((skill) => skill.slug as string);
