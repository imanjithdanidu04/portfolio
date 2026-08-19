'use client';

import { Reveal, Node } from './Reveal';
import { SiteContent } from '@/lib/content';

export default function Experience({ content }: { content: SiteContent }) {
  return (
    <section id="experience" className="px-6 py-28 md:pl-16">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <Node label="02 — Experience" />
          <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
            {content.experience_heading}
          </h2>
        </Reveal>

        <div className="mt-14 space-y-10 border-l border-board-line pl-8">
          {content.experience.map((exp, i) => (
            <Reveal key={exp.id} delay={i * 0.08} className="relative">
              <span className="absolute -left-[38px] top-1.5 h-2.5 w-2.5 rounded-full bg-copper shadow-[0_0_8px_rgba(255,184,77,0.8)]" />
              <p className="label-tag mb-2 text-copper">{exp.period}</p>
              <h3 className="font-display text-xl font-semibold text-ink">
                {exp.role}
              </h3>
              <p className="mt-1 text-sm text-ink-muted">{exp.org}</p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted">
                {exp.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
