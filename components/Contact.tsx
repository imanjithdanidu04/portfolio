'use client';

import { Reveal, Node } from './Reveal';
import { SiteContent } from '@/lib/content';

export default function Contact({ content }: { content: SiteContent }) {
  return (
    <section id="contact" className="px-6 py-28 md:pl-16">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <Node label="06 — Contact" />
          <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
            {content.contact_heading}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted">
            {content.contact_subtext}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 grid grid-cols-1 gap-6 font-mono text-sm sm:grid-cols-2">
            <a
              href={`mailto:${content.contact_email}`}
              className="rounded-sm border border-board-line bg-board-raised p-5 text-ink-muted transition-colors hover:border-signal hover:text-signal"
            >
              <span className="label-tag mb-2 block">Email</span>
              {content.contact_email}
            </a>
            <a
              href={`tel:${content.contact_phone.replace(/\s/g, '')}`}
              className="rounded-sm border border-board-line bg-board-raised p-5 text-ink-muted transition-colors hover:border-signal hover:text-signal"
            >
              <span className="label-tag mb-2 block">Phone</span>
              {content.contact_phone}
            </a>
            <a
              href={content.contact_linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm border border-board-line bg-board-raised p-5 text-ink-muted transition-colors hover:border-signal hover:text-signal"
            >
              <span className="label-tag mb-2 block">LinkedIn</span>
              View profile
            </a>
            <div className="rounded-sm border border-board-line bg-board-raised p-5 text-ink-muted">
              <span className="label-tag mb-2 block">Location</span>
              {content.contact_location}
            </div>
          </div>
        </Reveal>

        <p className="mt-20 text-center font-mono text-xs text-ink-faint">
          © {new Date().getFullYear()} {content.hero_name}. {content.footer_note}
        </p>
      </div>
    </section>
  );
}
