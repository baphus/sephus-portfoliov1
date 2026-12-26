"use client";

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Clapperboard,
  Gamepad2,
  GraduationCap,
  MapPin,
  MessageCircle,
  Music,
  Users,
} from 'lucide-react';
import AquaWindow from '@/components/ui/aqua-window';

/** Shared with the desktop Profile window. */
export const bio = {
  headline: 'I like turning unclear, repetitive work into something people can actually use.',
  name: 'Josephus Kim L. Sarsonas',
  intro: 'a full-stack software engineer and Information Systems student based in Cebu.',
  ethn: 'For ETHN Courts, I interviewed the client and translated their booking rules into customer and staff workflows, working with a partner project manager. After the November 29 launch, my work continued with customer support—not just handing over the site.',
};

export const communityRoles = [
  {
    role: 'Core Technical Officer',
    period: 'Jul 2026 – Present',
    organization: 'AWS Student Builder Group — CTU Main Campus',
    description:
      'Volunteer chapter officer helping run a campus community where students learn, experiment, and build with cloud technology together — supporting member projects and hands-on learning. On November 28, 2026 I hosted “Better Specs, More Focused Prompts with Kiro”, guiding participants through AI-agent workflows and web-app development.',
    image: '/about/aws-sbg-ctu.jpg',
    imageAlt: 'AWS Student Builder Group at Cebu Technological University artwork',
  },
  {
    role: 'Chief Technical Officer',
    period: 'Oct 2026 – Present',
    organization: 'Google Developer Groups — CTU Main',
    description:
      'Volunteer technical lead: I lead technology projects and programs, oversee the organization’s websites and systems — including the official chapter website, built and maintained with contributions from the technical team — and guide hackathon teams through development and troubleshooting.',
    image: '/about/gdg-ctu.jpg',
    imageAlt: 'Google Developer Groups CTU Main artwork',
  },
  {
    role: 'Web Developer & Volunteer',
    period: 'Sep 2026',
    organization: 'AWS Community Day Cebu 2026 — University of the Philippines Cebu',
    description:
      'Developed and maintained the official event website, shipping content, responsiveness, and layout updates driven by organizer feedback; supported attendee guidance and crowd control.',
    image: undefined as string | undefined,
    imageAlt: '',
  },
  {
    role: 'Web & Systems Lead Officer',
    period: 'Aug 2026 – Sep 2026',
    organization: 'Google Developer Groups — CTU Main',
    description:
      'Led website development, delegated tasks, and coordinated delivery across the technical team before moving into the Chief Technical Officer role.',
    image: '/about/gdg-ctu.jpg' as string | undefined,
    imageAlt: 'Google Developer Groups CTU Main artwork',
  },
];

/** Roles still held, for the desktop's "currently" summaries. */
export const currentRoles = communityRoles.filter((item) => item.period.endsWith('Present'));

export const interests = [
  {
    title: 'Music',
    detail: 'I play guitar, drums and bass, and I listen to music constantly.',
    tags: ['Guitar', 'Drums', 'Bass'],
    icon: Music,
  },
  {
    title: 'Films',
    detail: 'I like watching films.',
    tags: [] as string[],
    icon: Clapperboard,
  },
  {
    title: 'Competitive games',
    detail: 'I play competitive games, mostly fighting, tactical shooter and MOBA titles.',
    tags: ['Tekken 8', 'Valorant', 'Dota 2'],
    icon: Gamepad2,
  },
  {
    title: 'Story-driven games',
    detail: 'I also play story-driven games.',
    tags: ['God of War', 'Ghost of Tsushima', 'The Last of Us', 'GTA', 'and more'],
    icon: BookOpen,
  },
];

export const principles = [
  {
    title: 'Listen before building',
    detail:
      'I begin with the people doing the work, because the real problem rarely fits neatly into the first brief.',
    icon: MessageCircle,
  },
  {
    title: 'Keep everyone in the loop',
    detail:
      'I share progress early, invite feedback, and make decisions understandable to the whole team.',
    icon: Users,
  },
  {
    title: 'Make it useful and finished',
    detail:
      'I care about the details people feel: clear steps, dependable behavior, and work someone else can continue.',
    icon: CheckCircle2,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function About() {
  return (
    <div className="container mx-auto px-4 md:px-6">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mb-8 max-w-3xl space-y-3"
      >
        <h2 className="text-3xl font-bold tracking-[-0.025em] text-foreground md:text-5xl">
          More than the stack
        </h2>
        <p className="max-w-[65ch] text-[15px] leading-relaxed text-muted-foreground md:text-base">
          The person, volunteer work, and working style behind the projects.
        </p>
      </motion.div>

      <div className="grid items-stretch gap-6 lg:grid-cols-12">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="lg:col-span-7"
        >
          <AquaWindow
            title="About Josephus"
            className="h-full"
            bodyClassName="h-full"
            contentClassName="h-full"
            statusBar={
              <span className="flex w-full items-center justify-between gap-3">
                <span>Cebu, Philippines</span>
                <span>BS Information Systems</span>
              </span>
            }
          >
            <div className="grid h-full sm:grid-cols-[180px_1fr]">
              <div className="relative min-h-64 overflow-hidden border-b border-aqua-hairline/25 bg-slate-200 sm:min-h-full sm:border-b-0 sm:border-r dark:bg-slate-900">
                <Image
                  src="/about/600x750.png"
                  alt="Josephus Kim L. Sarsonas"
                  fill
                  sizes="(max-width: 640px) 100vw, 180px"
                  className="object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 bg-black/55 px-3 py-2 text-[11px] font-bold text-white">
                  Josephus.jpg
                </div>
              </div>

              <div className="flex flex-col gap-5 p-6 md:p-8">
                <p className="font-headline text-2xl font-bold leading-snug tracking-[-0.025em] text-foreground md:text-[2rem]">
                  {bio.headline}
                </p>

                <div className="space-y-4 text-[15px] leading-relaxed text-muted-foreground">
                  <p>
                    I&apos;m{' '}
                    <strong className="font-bold text-foreground">{bio.name}</strong>,{' '}
                    {bio.intro}
                  </p>
                  <p>{bio.ethn}</p>
                </div>

                <div className="mt-auto grid gap-2 border-t border-aqua-hairline/25 pt-5 text-[12px] sm:grid-cols-2">
                  <div className="flex items-start gap-2.5">
                    <GraduationCap
                      className="mt-0.5 h-4 w-4 shrink-0 text-aqua-blue"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed text-muted-foreground">
                      CTU student, graduating in 2027 with a 1.45 GWA
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Briefcase
                      className="mt-0.5 h-4 w-4 shrink-0 text-aqua-blue"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed text-muted-foreground">
                      Freelance developer — ETHN Courts & CKGrounds
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </AquaWindow>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          transition={{ delay: 0.08 }}
          className="lg:col-span-5"
        >
          <AquaWindow
            title="Volunteering"
            className="h-full"
            bodyClassName="h-full"
            contentClassName="flex h-full flex-col"
            toolbar={
              <div className="flex items-center gap-2 text-[12px] font-bold text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 text-aqua-blue" aria-hidden="true" />
                Building with students at CTU Main
              </div>
            }
            statusBar={<span>{communityRoles.length} volunteer roles</span>}
          >
            <div className="flex flex-1 flex-col divide-y divide-aqua-hairline/25">
              {communityRoles.map((item) => {
                return (
                  <article
                    key={item.role}
                    className={`grid flex-1 gap-4 p-5 md:p-6 ${item.image ? 'grid-cols-[88px_1fr] sm:grid-cols-[104px_1fr]' : ''}`}
                  >
                    {item.image && (
                      <div className="relative aspect-square w-full overflow-hidden rounded-control border border-aqua-hairline/35 bg-white shadow-sm dark:bg-slate-950">
                        <Image
                          src={item.image}
                          alt={item.imageAlt}
                          fill
                          sizes="(max-width: 640px) 88px, 104px"
                          className="object-cover"
                        />
                      </div>
                    )}
                    <div className="space-y-2">
                      <div>
                        <h3 className="text-[16px] font-bold leading-snug text-foreground">
                          {item.role}
                        </h3>
                        <p className="mt-1 text-[12px] font-bold leading-relaxed text-aqua-blue">
                          {item.organization}
                        </p>
                        <p className="mt-0.5 text-[12px] text-muted-foreground">{item.period}</p>
                      </div>
                      <p className="text-[13px] leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </AquaWindow>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="lg:col-span-12"
        >
          <AquaWindow title="Off the clock" statusBar={<span>Music, films and games</span>}>
            <div className="grid divide-y divide-aqua-hairline/25 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
              {interests.map((interest) => {
                const Icon = interest.icon;

                return (
                  <article key={interest.title} className="p-6 md:p-8">
                    <Icon className="mb-5 h-6 w-6 text-aqua-blue" aria-hidden="true" />
                    <h3 className="text-[16px] font-bold text-foreground">{interest.title}</h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
                      {interest.detail}
                    </p>
                    {interest.tags.length > 0 && (
                      <ul className="mt-3 flex flex-wrap gap-1.5">
                        {interest.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-control border border-aqua-hairline/30 px-2 py-0.5 text-[11px] font-bold text-muted-foreground"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                );
              })}
            </div>
          </AquaWindow>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="lg:col-span-12"
        >
          <AquaWindow
            title="How I work"
            toolbar={
              <div className="flex w-full items-center justify-between gap-4">
                <span className="text-[12px] font-bold text-muted-foreground">
                  People first. Useful outcomes. Clear handoffs.
                </span>
                <Link
                  href="/contact"
                  className="group hidden items-center gap-1.5 text-[12px] font-bold text-aqua-blue hover:text-aqua-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua-blue sm:inline-flex"
                >
                  Work with me
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            }
            statusBar={<span>The goal is to make the next step obvious.</span>}
          >
            <div className="grid md:grid-cols-3">
              {principles.map((principle, index) => {
                const Icon = principle.icon;

                return (
                  <article
                    key={principle.title}
                    className={`p-6 md:p-8 ${index > 0 ? 'border-t border-aqua-hairline/25 md:border-l md:border-t-0' : ''}`}
                  >
                    <Icon className="mb-5 h-6 w-6 text-aqua-blue" aria-hidden="true" />
                    <h3 className="text-[16px] font-bold text-foreground">{principle.title}</h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
                      {principle.detail}
                    </p>
                  </article>
                );
              })}
            </div>
          </AquaWindow>
        </motion.div>
      </div>
    </div>
  );
}
