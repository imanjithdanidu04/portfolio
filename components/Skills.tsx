'use client';

import { Reveal, Node } from './Reveal';
import { SiteContent } from '@/lib/content';

export default function Skills({ content }: { content: SiteContent }) {
  return (
    <section id="skills" className="px-6 py-28 md:pl-16">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <Node label="04 — Skills" />
          <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
            {content.skills_heading}
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap gap-3">
            {content.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-board-line bg-board-raised px-4 py-2 font-mono text-xs uppercase tracking-wide text-ink-muted transition-colors hover:border-signal hover:text-signal"
              >
                {skill}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
