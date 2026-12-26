import PageHeading from '@/components/page-heading';
import SectionWrapper from '@/components/section-wrapper';
import Skills from '@/components/skills';
import { createPageMetadata } from '@/lib/seo';

const description =
  'Next.js, Laravel, WordPress, PHP, React, TypeScript, PostgreSQL, SQL, Supabase and the testing and development practices Josephus Kim Sarsonas applies to full-stack client systems.';

export const metadata = createPageMetadata({
  title: 'Technical Skills',
  description,
  path: '/skills',
});

export default function SkillsPage() {
  return (
    <SectionWrapper id="skills" className="pt-20">
      <PageHeading title="Technical Skills" description={description} />
      <Skills />
    </SectionWrapper>
  );
}

