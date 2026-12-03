"use client";

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ExternalLink } from 'lucide-react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import AquaWindow from '@/components/ui/aqua-window';

export default function FloatingPortfolioArtifact() {
  const stageRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(stageRef, { amount: 0.2, margin: '100px' });
  const reduceMotion = useReducedMotion();
  const [pageVisible, setPageVisible] = useState(true);

  useEffect(() => {
    const syncVisibility = () => setPageVisible(document.visibilityState === 'visible');
    syncVisibility();
    document.addEventListener('visibilitychange', syncVisibility);
    return () => document.removeEventListener('visibilitychange', syncVisibility);
  }, []);

  const shouldAnimate = !reduceMotion && isInView && pageVisible;

  return (
    <div
      ref={stageRef}
      className="portfolio-stage relative mx-auto h-[535px] w-full max-w-[440px] sm:h-[500px]"
      role="group"
      aria-label="Floating preview of Josephus Sarsonas's portfolio PDF"
    >
      <motion.div
        className="portfolio-float absolute inset-0 flex items-start justify-center pt-4 sm:items-center sm:pt-0"
        initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={shouldAnimate ? { duration: 0.42, ease: [0.22, 1, 0.36, 1] } : { duration: 0 }}
      >
        <div className="portfolio-object relative w-[min(86vw,390px)] sm:w-[390px]">
          <div className="portfolio-object-shadow" aria-hidden="true" />

          <div className="portfolio-rear-window portfolio-rear-window--far" aria-hidden="true">
            <div className="portfolio-rear-titlebar">
              <span className="aqua-light aqua-light-close" />
              <span className="aqua-light aqua-light-min" />
              <span className="aqua-light aqua-light-zoom" />
              <span className="portfolio-rear-title">OEC Verify</span>
            </div>
            <Image
              src="/portfolio/oec-verify/landing.png"
              alt=""
              fill
              sizes="390px"
              className="object-cover object-top opacity-80"
            />
          </div>

          <div className="portfolio-rear-window portfolio-rear-window--near" aria-hidden="true">
            <div className="portfolio-rear-titlebar">
              <span className="aqua-light aqua-light-close" />
              <span className="aqua-light aqua-light-min" />
              <span className="aqua-light aqua-light-zoom" />
              <span className="portfolio-rear-title">OWBAP</span>
            </div>
            <Image
              src="/portfolio/owbap/bayanihan.png"
              alt=""
              fill
              priority
              sizes="390px"
              className="object-cover object-top opacity-[0.85]"
            />
          </div>

          <AquaWindow
            title="Josephus_Sarsonas.resume"
            pinstripe={false}
            className="portfolio-window-front"
            bodyClassName="bg-[#f4f2ec] dark:bg-[#d9d7d0]"
          >
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group/pdf relative block h-[318px] overflow-hidden bg-[#f4f2ec] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:h-[350px]"
              aria-label="Open the full portfolio PDF in a new tab"
            >
              <Image
                src="/resume-preview.png"
                alt="Preview of Josephus Kim L. Sarsonas's résumé and project portfolio"
                fill
                priority
                sizes="(max-width: 640px) 86vw, 390px"
                quality={95}
                className="object-cover object-top transition-transform duration-300 group-hover/pdf:scale-[1.01]"
              />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#f4f2ec] to-transparent" />
              <span className="portfolio-resume-action">
                View resume
                <ExternalLink className="h-2.5 w-2.5" aria-hidden="true" />
              </span>
            </a>
          </AquaWindow>
        </div>
      </motion.div>

      <div className="portfolio-profile-anchor">
        <div>
          <div className="portfolio-profile-window">
            <div className="portfolio-profile-titlebar">
              <span className="aqua-light aqua-light-close" aria-hidden="true" />
              <span className="aqua-light aqua-light-min" aria-hidden="true" />
              <span className="aqua-light aqua-light-zoom" aria-hidden="true" />
              <span className="portfolio-profile-title">Josephus.jpg</span>
            </div>
            <div className="relative h-[144px] overflow-hidden bg-white">
              <Image
                src="/about/600x750.png"
                alt="Josephus Kim L. Sarsonas"
                fill
                priority
                sizes="124px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
