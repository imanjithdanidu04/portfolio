'use client';

import Image from 'next/image';
import { Reveal, Node } from './Reveal';
import { SiteContent } from '@/lib/content';

export default function About({ content }: { content: SiteContent }) {
  return (
    <section id="about" className="px-6 py-28 md:pl-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 md:grid-cols-[0.8fr_1.2fr] md:items-center">
        <Reveal className="relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-sm border border-board-line bg-board-raised">
          <Image
            src={content.about_image_url}
            alt="About portrait"
            fill
            sizes="(max-width: 768px) 90vw, 400px"
            className="object-cover"
          />
        </Reveal>
        <div>
          <Reveal>
            <Node label="01 — About" />
            <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
              {content.about_heading}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 whitespace-pre-line text-base leading-relaxed text-ink-muted sm:text-lg">
              {content.about_body}
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {content.strengths.map((s) => (
                <div
                  key={s.title}
                  className="rounded-sm border border-board-line bg-board-raised p-5"
                >
                  <p className="font-display text-sm font-semibold text-copper">
                    {s.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {s.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
