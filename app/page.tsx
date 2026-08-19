import { createClient } from '@supabase/supabase-js';
import { defaultContent, SiteContent } from '@/lib/content';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import Education from '@/components/Education';
import Contact from '@/components/Contact';
import TraceLine from '@/components/TraceLine';

// Runs on every request so admin edits show up immediately.
export const dynamic = 'force-dynamic';

async function getContent(): Promise<SiteContent> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) return defaultContent;

  try {
    const supabase = createClient(url, key);
    const { data, error } = await supabase
      .from('site_content')
      .select('content')
      .eq('id', 1)
      .single();

    if (error || !data?.content) return defaultContent;
    // Merge over defaults so any field you haven't filled in yet still renders.
    return { ...defaultContent, ...(data.content as Partial<SiteContent>) };
  } catch {
    return defaultContent;
  }
}

export default async function Home() {
  const content = await getContent();

  return (
    <main>
      <TraceLine />
      <Nav name={content.hero_name} />
      <Hero content={content} />
      <About content={content} />
      <Experience content={content} />
      <Projects content={content} />
      <Skills content={content} />
      <Education content={content} />
      <Contact content={content} />
    </main>
  );
}
