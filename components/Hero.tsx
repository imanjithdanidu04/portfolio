'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { SiteContent } from '@/lib/content';

export default function Hero({ content }: { content: SiteContent }) {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden bg-grid px-6 pt-24 md:pl-16"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-board" />
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 md:grid-cols-[1.2fr_0.8fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="label-tag mb-5"
          >
            // Portfolio — booting up
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl"
          >
            {content.hero_name}
          </motion.h1>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-4 font-display text-xl text-copper sm:text-2xl"
          >
            {content.hero_title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg"
          >
            {content.hero_tagline}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <a
              href="#projects"
              className="rounded-sm bg-copper px-6 py-3 font-mono text-xs uppercase tracking-widest text-board transition-transform hover:scale-[1.03]"
            >
              {content.hero_cta_primary}
            </a>
            <a
              href="#contact"
              className="rounded-sm border border-board-line px-6 py-3 font-mono text-xs uppercase tracking-widest text-ink transition-colors hover:border-signal hover:text-signal"
            >
              {content.hero_cta_secondary}
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative mx-auto aspect-[3/4] w-full max-w-sm"
        >
          <div className="absolute -inset-3 rounded-sm border border-signal/30" />
          <div className="relative h-full w-full overflow-hidden rounded-sm border border-board-line bg-board-raised">
            <Image
              src={content.hero_image_url}
              alt={content.hero_name}
              fill
              sizes="(max-width: 768px) 90vw, 400px"
              className="object-cover grayscale-[15%]"
              priority
            />
          </div>
          <span className="absolute -bottom-3 -right-3 rounded-sm bg-board px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-signal">
            {content.hero_status_badge}
          </span>
        </motion.div>
      </div>
    </section>
  );
}
