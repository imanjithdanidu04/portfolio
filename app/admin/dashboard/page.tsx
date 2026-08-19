'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';
import {
  defaultContent,
  SiteContent,
  Project,
  ExperienceItem,
  EducationItem,
} from '@/lib/content';

const BUCKET = 'portfolio-images';

function uid() {
  return Math.random().toString(36).slice(2, 9);
}

export default function Dashboard() {
  const router = useRouter();
  const [content, setContent] = useState<SiteContent>(defaultContent);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState('');

  useEffect(() => {
    (async () => {
      if (!supabase) {
        setLoading(false);
        return;
      }
      const { data: sessionData } = await supabase.auth.getSession();
      if (!sessionData.session) {
        router.replace('/admin');
        return;
      }
      const { data } = await supabase
        .from('site_content')
        .select('content')
        .eq('id', 1)
        .single();
      if (data?.content) {
        setContent({ ...defaultContent, ...(data.content as SiteContent) });
      }
      setLoading(false);
    })();
  }, [router]);

  function update<K extends keyof SiteContent>(key: K, value: SiteContent[K]) {
    setContent((c) => ({ ...c, [key]: value }));
  }

  async function uploadImage(file: File): Promise<string | null> {
    if (!supabase) return null;
    const path = `${Date.now()}-${file.name.replace(/\s+/g, '-')}`;
    const { error } = await supabase.storage.from(BUCKET).upload(path, file, {
      upsert: true,
    });
    if (error) {
      setStatus(`Upload failed: ${error.message}`);
      return null;
    }
    const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
    return data.publicUrl;
  }

  async function handleSave() {
    if (!supabase) {
      setStatus('Supabase is not connected — check .env.local');
      return;
    }
    setSaving(true);
    setStatus('');
    const { error } = await supabase
      .from('site_content')
      .upsert({ id: 1, content, updated_at: new Date().toISOString() });
    setSaving(false);
    setStatus(error ? `Save failed: ${error.message}` : 'Saved.');
  }

  async function handleSignOut() {
    await supabase?.auth.signOut();
    router.replace('/admin');
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-board text-ink-muted font-mono text-sm">
        Loading…
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-board pb-32 pt-10">
      <div className="mx-auto max-w-4xl px-6">
        <div className="mb-10 flex items-center justify-between">
          <div>
            <p className="label-tag mb-1">Admin dashboard</p>
            <h1 className="font-display text-2xl font-semibold text-ink">
              Edit portfolio content
            </h1>
          </div>
          <div className="flex gap-3">
            <a
              href="/"
              target="_blank"
              className="rounded-sm border border-board-line px-4 py-2 font-mono text-xs uppercase tracking-widest text-ink-muted hover:text-signal"
            >
              View site
            </a>
            <button
              onClick={handleSignOut}
              className="rounded-sm border border-board-line px-4 py-2 font-mono text-xs uppercase tracking-widest text-ink-muted hover:text-copper"
            >
              Sign out
            </button>
          </div>
        </div>

        {/* HERO */}
        <Section title="Hero">
          <Field label="Name">
            <input
              className="input"
              value={content.hero_name}
              onChange={(e) => update('hero_name', e.target.value)}
            />
          </Field>
          <Field label="Title">
            <input
              className="input"
              value={content.hero_title}
              onChange={(e) => update('hero_title', e.target.value)}
            />
          </Field>
          <Field label="Tagline">
            <textarea
              className="input"
              rows={2}
              value={content.hero_tagline}
              onChange={(e) => update('hero_tagline', e.target.value)}
            />
          </Field>
          <ImageField
            label="Hero image"
            url={content.hero_image_url}
            onUpload={async (file) => {
              const url = await uploadImage(file);
              if (url) update('hero_image_url', url);
            }}
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Field label="Primary button text">
              <input
                className="input"
                value={content.hero_cta_primary}
                onChange={(e) => update('hero_cta_primary', e.target.value)}
              />
            </Field>
            <Field label="Secondary button text">
              <input
                className="input"
                value={content.hero_cta_secondary}
                onChange={(e) => update('hero_cta_secondary', e.target.value)}
              />
            </Field>
            <Field label="Status badge">
              <input
                className="input"
                value={content.hero_status_badge}
                onChange={(e) => update('hero_status_badge', e.target.value)}
              />
            </Field>
          </div>
        </Section>

        {/* ABOUT */}
        <Section title="About">
          <Field label="Heading">
            <input
              className="input"
              value={content.about_heading}
              onChange={(e) => update('about_heading', e.target.value)}
            />
          </Field>
          <Field label="Body">
            <textarea
              className="input"
              rows={6}
              value={content.about_body}
              onChange={(e) => update('about_body', e.target.value)}
            />
          </Field>
          <ImageField
            label="About image"
            url={content.about_image_url}
            onUpload={async (file) => {
              const url = await uploadImage(file);
              if (url) update('about_image_url', url);
            }}
          />
        </Section>

        {/* STRENGTHS */}
        <Section title="Strengths">
          {content.strengths.map((s, i) => (
            <div
              key={i}
              className="mb-3 grid grid-cols-1 gap-2 rounded-sm border border-board-line p-4 sm:grid-cols-[1fr_2fr_auto]"
            >
              <input
                className="input"
                placeholder="Title"
                value={s.title}
                onChange={(e) => {
                  const next = [...content.strengths];
                  next[i] = { ...next[i], title: e.target.value };
                  update('strengths', next);
                }}
              />
              <input
                className="input"
                placeholder="Description"
                value={s.description}
                onChange={(e) => {
                  const next = [...content.strengths];
                  next[i] = { ...next[i], description: e.target.value };
                  update('strengths', next);
                }}
              />
              <RemoveBtn
                onClick={() =>
                  update(
                    'strengths',
                    content.strengths.filter((_, idx) => idx !== i)
                  )
                }
              />
            </div>
          ))}
          <AddBtn
            label="Add strength"
            onClick={() =>
              update('strengths', [
                ...content.strengths,
                { title: '', description: '' },
              ])
            }
          />
        </Section>

        {/* SKILLS */}
        <Section title="Skills">
          <Field label="Section heading">
            <input
              className="input"
              value={content.skills_heading}
              onChange={(e) => update('skills_heading', e.target.value)}
            />
          </Field>
          <Field label="Comma-separated list">
            <textarea
              className="input"
              rows={3}
              value={content.skills.join(', ')}
              onChange={(e) =>
                update(
                  'skills',
                  e.target.value.split(',').map((s) => s.trim()).filter(Boolean)
                )
              }
            />
          </Field>
        </Section>

        {/* EXPERIENCE */}
        <Section title="Experience">
          <Field label="Section heading">
            <input
              className="input"
              value={content.experience_heading}
              onChange={(e) => update('experience_heading', e.target.value)}
            />
          </Field>
          {content.experience.map((exp, i) => (
            <ExperienceRow
              key={exp.id}
              item={exp}
              onChange={(next: ExperienceItem) => {
                const arr = [...content.experience];
                arr[i] = next;
                update('experience', arr);
              }}
              onRemove={() =>
                update(
                  'experience',
                  content.experience.filter((_, idx) => idx !== i)
                )
              }
            />
          ))}
          <AddBtn
            label="Add experience"
            onClick={() =>
              update('experience', [
                ...content.experience,
                {
                  id: uid(),
                  role: '',
                  org: '',
                  period: '',
                  description: '',
                },
              ])
            }
          />
        </Section>

        {/* EDUCATION */}
        <Section title="Education">
          <Field label="Section heading">
            <input
              className="input"
              value={content.education_heading}
              onChange={(e) => update('education_heading', e.target.value)}
            />
          </Field>
          {content.education.map((edu, i) => (
            <EducationRow
              key={edu.id}
              item={edu}
              onChange={(next: EducationItem) => {
                const arr = [...content.education];
                arr[i] = next;
                update('education', arr);
              }}
              onRemove={() =>
                update(
                  'education',
                  content.education.filter((_, idx) => idx !== i)
                )
              }
            />
          ))}
          <AddBtn
            label="Add education"
            onClick={() =>
              update('education', [
                ...content.education,
                { id: uid(), program: '', institution: '', period: '' },
              ])
            }
          />
        </Section>

        {/* PROJECTS */}
        <Section title="Projects">
          <Field label="Section heading">
            <input
              className="input"
              value={content.projects_heading}
              onChange={(e) => update('projects_heading', e.target.value)}
            />
          </Field>
          {content.projects.map((p, i) => (
            <ProjectRow
              key={p.id}
              item={p}
              onChange={(next: Project) => {
                const arr = [...content.projects];
                arr[i] = next;
                update('projects', arr);
              }}
              onRemove={() =>
                update(
                  'projects',
                  content.projects.filter((_, idx) => idx !== i)
                )
              }
              onUpload={async (file) => {
                const url = await uploadImage(file);
                if (url) {
                  const arr = [...content.projects];
                  arr[i] = { ...arr[i], image_url: url };
                  update('projects', arr);
                }
              }}
            />
          ))}
          <AddBtn
            label="Add project"
            onClick={() =>
              update('projects', [
                ...content.projects,
                {
                  id: uid(),
                  title: '',
                  description: '',
                  tags: '',
                  image_url: '/project-planter.svg',
                },
              ])
            }
          />
        </Section>

        {/* CONTACT */}
        <Section title="Contact">
          <Field label="Section heading">
            <input
              className="input"
              value={content.contact_heading}
              onChange={(e) => update('contact_heading', e.target.value)}
            />
          </Field>
          <Field label="Section subtext">
            <textarea
              className="input"
              rows={2}
              value={content.contact_subtext}
              onChange={(e) => update('contact_subtext', e.target.value)}
            />
          </Field>
          <Field label="Footer note (after your name and year)">
            <input
              className="input"
              value={content.footer_note}
              onChange={(e) => update('footer_note', e.target.value)}
            />
          </Field>
          <Field label="Email">
            <input
              className="input"
              value={content.contact_email}
              onChange={(e) => update('contact_email', e.target.value)}
            />
          </Field>
          <Field label="Phone">
            <input
              className="input"
              value={content.contact_phone}
              onChange={(e) => update('contact_phone', e.target.value)}
            />
          </Field>
          <Field label="Location">
            <input
              className="input"
              value={content.contact_location}
              onChange={(e) => update('contact_location', e.target.value)}
            />
          </Field>
          <Field label="LinkedIn URL">
            <input
              className="input"
              value={content.contact_linkedin}
              onChange={(e) => update('contact_linkedin', e.target.value)}
            />
          </Field>
        </Section>
      </div>

      {/* Sticky save bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-board-line bg-board/95 backdrop-blur">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <span className="font-mono text-xs text-ink-muted">{status}</span>
          <button
            onClick={handleSave}
            disabled={saving}
            className="rounded-sm bg-copper px-6 py-3 font-mono text-xs uppercase tracking-widest text-board disabled:opacity-60"
          >
            {saving ? 'Saving…' : 'Save changes'}
          </button>
        </div>
      </div>

      <style jsx global>{`
        .input {
          width: 100%;
          background: #12161c;
          border: 1px solid #1d232b;
          border-radius: 2px;
          padding: 0.6rem 0.9rem;
          color: #e8eaed;
          outline: none;
          font-size: 0.9rem;
        }
        .input:focus {
          border-color: #4dd9c4;
        }
      `}</style>
    </main>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-12">
      <h2 className="mb-4 font-display text-lg font-semibold text-copper">
        {title}
      </h2>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1 block font-mono text-xs uppercase tracking-widest text-ink-muted">
        {label}
      </label>
      {children}
    </div>
  );
}

function ImageField({
  label,
  url,
  onUpload,
}: {
  label: string;
  url: string;
  onUpload: (file: File) => void;
}) {
  return (
    <div>
      <label className="mb-1 block font-mono text-xs uppercase tracking-widest text-ink-muted">
        {label}
      </label>
      <div className="flex items-center gap-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={url}
          alt=""
          className="h-16 w-16 rounded-sm border border-board-line object-cover"
        />
        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onUpload(file);
          }}
          className="font-mono text-xs text-ink-muted"
        />
      </div>
    </div>
  );
}

function RemoveBtn({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="rounded-sm border border-board-line px-3 py-2 font-mono text-xs text-ink-muted hover:border-copper hover:text-copper"
    >
      Remove
    </button>
  );
}

function AddBtn({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="rounded-sm border border-dashed border-board-line px-4 py-2 font-mono text-xs uppercase tracking-widest text-ink-muted hover:border-signal hover:text-signal"
    >
      + {label}
    </button>
  );
}

function ExperienceRow({
  item,
  onChange,
  onRemove,
}: {
  item: ExperienceItem;
  onChange: (v: ExperienceItem) => void;
  onRemove: () => void;
}) {
  return (
    <div className="rounded-sm border border-board-line p-4">
      <div className="mb-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
        <input
          className="input"
          placeholder="Role"
          value={item.role}
          onChange={(e) => onChange({ ...item, role: e.target.value })}
        />
        <input
          className="input"
          placeholder="Organization"
          value={item.org}
          onChange={(e) => onChange({ ...item, org: e.target.value })}
        />
      </div>
      <input
        className="input mb-2"
        placeholder="Period (e.g. 2020 — 2023)"
        value={item.period}
        onChange={(e) => onChange({ ...item, period: e.target.value })}
      />
      <textarea
        className="input mb-2"
        rows={3}
        placeholder="Description"
        value={item.description}
        onChange={(e) => onChange({ ...item, description: e.target.value })}
      />
      <RemoveBtn onClick={onRemove} />
    </div>
  );
}

function EducationRow({
  item,
  onChange,
  onRemove,
}: {
  item: EducationItem;
  onChange: (v: EducationItem) => void;
  onRemove: () => void;
}) {
  return (
    <div className="rounded-sm border border-board-line p-4">
      <input
        className="input mb-2"
        placeholder="Program"
        value={item.program}
        onChange={(e) => onChange({ ...item, program: e.target.value })}
      />
      <input
        className="input mb-2"
        placeholder="Institution"
        value={item.institution}
        onChange={(e) => onChange({ ...item, institution: e.target.value })}
      />
      <input
        className="input mb-2"
        placeholder="Period"
        value={item.period}
        onChange={(e) => onChange({ ...item, period: e.target.value })}
      />
      <RemoveBtn onClick={onRemove} />
    </div>
  );
}

function ProjectRow({
  item,
  onChange,
  onRemove,
  onUpload,
}: {
  item: Project;
  onChange: (v: Project) => void;
  onRemove: () => void;
  onUpload: (file: File) => void;
}) {
  return (
    <div className="rounded-sm border border-board-line p-4">
      <input
        className="input mb-2"
        placeholder="Title"
        value={item.title}
        onChange={(e) => onChange({ ...item, title: e.target.value })}
      />
      <input
        className="input mb-2"
        placeholder="Tags (e.g. IoT · Sensors)"
        value={item.tags}
        onChange={(e) => onChange({ ...item, tags: e.target.value })}
      />
      <textarea
        className="input mb-2"
        rows={3}
        placeholder="Description"
        value={item.description}
        onChange={(e) => onChange({ ...item, description: e.target.value })}
      />
      <ImageField label="Project image" url={item.image_url} onUpload={onUpload} />
      <div className="mt-2">
        <RemoveBtn onClick={onRemove} />
      </div>
    </div>
  );
}
