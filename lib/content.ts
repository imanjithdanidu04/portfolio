export type Project = {
  id: string;
  title: string;
  description: string;
  tags: string;
  image_url: string;
};

export type ExperienceItem = {
  id: string;
  role: string;
  org: string;
  period: string;
  description: string;
};

export type EducationItem = {
  id: string;
  program: string;
  institution: string;
  period: string;
};

export type SiteContent = {
  hero_name: string;
  hero_title: string;
  hero_tagline: string;
  hero_image_url: string;
  hero_status_badge: string;
  hero_cta_primary: string;
  hero_cta_secondary: string;
  about_heading: string;
  about_body: string;
  about_image_url: string;
  experience_heading: string;
  projects_heading: string;
  skills_heading: string;
  education_heading: string;
  contact_heading: string;
  contact_subtext: string;
  footer_note: string;
  contact_email: string;
  contact_phone: string;
  contact_location: string;
  contact_linkedin: string;
  skills: string[];
  strengths: { title: string; description: string }[];
  experience: ExperienceItem[];
  education: EducationItem[];
  projects: Project[];
};

export const defaultContent: SiteContent = {
  hero_name: 'Imanjith Danidu Rathnayaka',
  hero_title: 'Robotics & AI Engineering Student',
  hero_tagline:
    "Bridging hardware, AI, and growth — I'd rather diagnose a problem than work around it.",
  hero_image_url: '/hero.jpg',
  hero_status_badge: 'status: online',
  hero_cta_primary: 'View Projects',
  hero_cta_secondary: 'Get In Touch',
  about_heading: 'About',
  experience_heading: "Where I've worked",
  projects_heading: "Things I've built",
  skills_heading: 'Toolkit',
  education_heading: 'Learning path',
  contact_heading: "Let's connect",
  contact_subtext:
    'Open to internships and project work in robotics, AI, or technical/network support roles.',
  footer_note: 'Built with Next.js & Supabase.',
  about_body:
    "I'm a Robotics & AI Engineering student at the University of Hertfordshire with a genuine love for figuring out how things work and fixing them. My path here wasn't a straight line, and that's exactly what makes it useful. Before engineering, I spent 3.5 years as a freelance Digital Marketing Manager on Fiverr and Upwork, running campaigns and producing content for clients while teaching myself how to solve problems. Stepping away from that work was a deliberate pivot toward the technical side I'd always been drawn to: troubleshooting, repairing, and understanding systems from the inside out.",
  about_image_url: '/about.jpg',
  contact_email: 'imanjithdanidu@gmail.com',
  contact_phone: '+94 74 289 4699',
  contact_location: 'Ja-Ela, Western Province, Sri Lanka',
  contact_linkedin:
    'https://www.linkedin.com/in/imanjithdanidu-rathnayaka-b0a241352',
  skills: [
    'Quick decision-making under pressure',
    'Problem solving & critical thinking',
    'Communication & client relations',
    'JavaScript',
    'Electronics',
    'Calculations',
  ],
  strengths: [
    {
      title: 'Critical Thinking',
      description: 'Analyzed complex information to make data-driven decisions.',
    },
    {
      title: 'Teamwork',
      description: 'Collaborated effectively across departments to deliver results.',
    },
    {
      title: 'Time Management',
      description: 'Prioritized multiple deadlines while maintaining quality standards.',
    },
  ],
  experience: [
    {
      id: 'exp-1',
      role: 'Internet Marketing Manager',
      org: 'Freelance — Fiverr & Upwork',
      period: 'June 2020 — December 2023',
      description:
        'Managed digital marketing campaigns and produced content and visual design for clients in hybrid environments, strengthening strategic, creative, and analytical skills across 3.5 years of client-facing work.',
    },
  ],
  education: [
    {
      id: 'edu-1',
      program: 'BEng, Robotics and Artificial Intelligence',
      institution: 'University of Hertfordshire',
      period: 'July 2025 — December 2028',
    },
    {
      id: 'edu-2',
      program: 'Foundation Diploma, Engineering',
      institution: 'Nebula Institute of Technology (Pearson / SLT-Mobitel)',
      period: '2024 — July 2025',
    },
    {
      id: 'edu-3',
      program: 'GCE Ordinary Level',
      institution: 'Sri Pangnananda National College, Raddoluwa',
      period: '2022 — 2023',
    },
  ],
  projects: [
    {
      id: 'proj-1',
      title: 'IoT-Based Smart Planter Pot System',
      description:
        'A practical application of IoT in sustainable agriculture and home gardening — combining sensor technology, wireless communication, and automated control to promote efficient resource use and healthier plant growth.',
      tags: 'IoT · Sensors · Automation',
      image_url: '/project-planter.svg',
    },
    {
      id: 'proj-2',
      title: 'IoT-Based Weather Monitoring System',
      description:
        'An affordable, real-time weather monitoring tool combining embedded systems, cloud computing, and web development, with a dual-access approach suited to remote farms and urban smart-home use alike.',
      tags: 'IoT · Cloud · Embedded Systems',
      image_url: '/project-weather.svg',
    },
  ],
};
