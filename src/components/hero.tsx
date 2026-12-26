
"use client";

import { useEffect, useRef, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Github, Linkedin, Mail } from 'lucide-react';
import Link from 'next/link';
import FloatingPortfolioArtifact from '@/components/floating-portfolio-artifact';

// Global flag to track if the hero section has already completed its intro sequence
let hasHeroAnimated = false;

export default function Hero() {
  const targetRef = useRef<HTMLDivElement | null>(null);
  const [isFirstReveal] = useState(!hasHeroAnimated);
  const fadeInControls = useAnimation();

  useEffect(() => {
    fadeInControls.start('visible');
    hasHeroAnimated = true;
  }, [fadeInControls]);

  const workingWith = [
    'Next.js & React',
    'TypeScript',
    'PostgreSQL & SQL',
    'Supabase',
    'Laravel & Inertia.js',
    'WordPress & PHP',
  ];

  // Unified transition settings to match SectionWrapper
  const fluidTransition = { duration: 0.4, ease: [0.22, 1, 0.36, 1] };
  const cinematicTransition = { duration: 0.8, ease: [0.22, 1, 0.36, 1] };

  const activeTransition = isFirstReveal ? cinematicTransition : fluidTransition;
  const yOffset = isFirstReveal ? 40 : 10;

  const fadeUp = {
    hidden: { opacity: 0, y: yOffset },
    visible: { opacity: 1, y: 0, transition: activeTransition },
  };

  return (
    <section ref={targetRef} id="home" className="relative min-h-screen flex flex-col bg-transparent overflow-hidden">
      <div className="relative flex-1 container mx-auto px-4 md:px-6 flex items-center pt-24 pb-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center w-full">

          <div className="flex flex-col space-y-7 z-10 text-left">
            <motion.div
              initial={{ opacity: 0, y: yOffset }}
              animate={{ opacity: 1, y: 0 }}
              transition={isFirstReveal ? { delay: 0.2, ...cinematicTransition } : fluidTransition}
            >
              <p className="inline-flex w-fit items-center gap-2 rounded-control border border-aqua-hairline/40 bg-white/70 px-3 py-1.5 text-[12px] font-bold text-foreground shadow-sm dark:bg-black/30">
                <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[inset_0_1px_1px_rgba(255,255,255,0.6)]" />
                Freelance Software Developer — Client Systems
              </p>
            </motion.div>

            <div className="space-y-4">
              <motion.h1
                className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-foreground font-headline"
                initial={{ opacity: 0, y: yOffset }}
                animate={{ opacity: 1, y: 0 }}
                transition={activeTransition}
              >
                Hi, I&apos;m Josephus Kim Sarsonas
              </motion.h1>

              <motion.p
                className="text-xl md:text-2xl font-bold text-muted-foreground"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: isFirstReveal ? 0.45 : 0.2, ...activeTransition }}
              >
                Full-stack software engineer and systems analyst.
              </motion.p>

              <motion.div
                className="pt-3 lg:hidden"
                initial={{ opacity: 0, scale: 0.97, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={isFirstReveal ? { delay: 0.55, ...cinematicTransition } : fluidTransition}
              >
                <FloatingPortfolioArtifact />
              </motion.div>

              <motion.p
                className="text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed"
                variants={fadeUp}
                initial="hidden"
                animate={fadeInControls}
              >
                I turn business requirements into working web applications—from database design
                and backend logic to the interface, deployment, and ongoing support. I built
                ETHN Courts with a partner project manager, replacing spreadsheet-based booking
                management with customer reservations, staff scheduling, and finance tracking.
                I also led a four-person team on OWBAP while studying Information Systems at
                Cebu Technological University.
              </motion.p>
            </div>

            <motion.div
              className="space-y-3"
              variants={fadeUp}
              initial="hidden"
              animate={fadeInControls}
            >
              <p className="text-[11px] font-bold text-muted-foreground">Working with</p>
              <div className="flex flex-wrap gap-2">
                {workingWith.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-control border border-aqua-hairline/35 bg-white/60 px-2.5 py-1 text-[12px] font-bold text-foreground dark:bg-black/25"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2"
              variants={fadeUp}
              initial="hidden"
              animate={fadeInControls}
            >
              <Button asChild className="btn-aqua btn-aqua-primary h-12 px-7">
                <Link href="/contact">
                  <span className="flex items-center gap-2">
                    Contact Me <Mail className="h-4 w-4" />
                  </span>
                </Link>
              </Button>
              <Button asChild className="btn-aqua btn-aqua-secondary h-12 px-7">
                <Link href="/portfolio">
                  <span>View projects</span>
                </Link>
              </Button>
            </motion.div>

            <motion.div
              className="flex items-center gap-2 pt-1"
              variants={fadeUp}
              initial="hidden"
              animate={fadeInControls}
            >
              {[
                { icon: <Github className="h-4 w-4" />, href: "https://github.com/baphus", label: "GitHub" },
                { icon: <Linkedin className="h-4 w-4" />, href: "https://www.linkedin.com/in/josephus-kim-sarsonas-1b5191260/", label: "LinkedIn" },
                { icon: <Mail className="h-4 w-4" />, href: "mailto:sarsonasjosephuskim@gmail.com", label: "Email" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="rounded-control border border-aqua-hairline/35 bg-white/60 p-2.5 text-aqua-graphite transition-colors hover:border-aqua-blue/60 hover:text-aqua-blue dark:bg-black/25"
                >
                  {social.icon}
                </a>
              ))}
            </motion.div>
          </div>

          <motion.div
            className="relative z-10 hidden justify-center lg:flex lg:justify-end"
            initial={{ opacity: 0, scale: 0.97, y: yOffset }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={isFirstReveal ? { delay: 0.4, ...cinematicTransition } : fluidTransition}
          >
            <FloatingPortfolioArtifact />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
