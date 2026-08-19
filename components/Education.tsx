'use client';

import { Reveal, Node } from './Reveal';
import { SiteContent } from '@/lib/content';

export default function Education({ content }: { content: SiteContent }) {
  return (
    <section id="education" className="px-6 py-28 md:pl-16">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <Node label="05 — Education" />
          <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
            {content.education_heading}
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {content.education.map((edu, i) => (
            <Reveal
              key={edu.id}
              delay={i * 0.08}
              className="rounded-sm border border-board-line bg-board-raised p-6"
            >
              <p className="label-tag mb-3 text-copper">{edu.period}</p>
              <h3 className="font-display text-base font-semibold text-ink">
                {edu.program}
              </h3>
              <p className="mt-2 text-sm text-ink-muted">{edu.institution}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
