'use client';

import Image from 'next/image';
import { Reveal, Node } from './Reveal';
import { SiteContent } from '@/lib/content';

export default function Projects({ content }: { content: SiteContent }) {
  return (
    <section id="projects" className="px-6 py-28 md:pl-16">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <Node label="03 — Projects" />
          <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
            {content.projects_heading}
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
          {content.projects.map((p, i) => (
            <Reveal
              key={p.id}
              delay={i * 0.1}
              className="group overflow-hidden rounded-sm border border-board-line bg-board-raised transition-colors hover:border-signal/50"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={p.image_url}
                  alt={p.title}
                  fill
                  sizes="(max-width: 768px) 90vw, 500px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <p className="label-tag mb-2">{p.tags}</p>
                <h3 className="font-display text-lg font-semibold text-ink">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {p.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
