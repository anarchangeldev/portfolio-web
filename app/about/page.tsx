import type { Metadata } from 'next';
import { About } from '@/components/About';
import { Skills } from '@/components/Skills';
import { Experience } from '@/components/Experience';
import {
  showWhoamiFlag,
  showSkillsFlag,
  showExperienceFlag,
} from '@/lib/flags';

export const metadata: Metadata = {
  title: 'about — anarchangel',
  description: 'Backend engineer from Czechia. Skills, experience, and background.',
  alternates: { canonical: '/about' },
};

export default async function AboutPage() {
  const [showWhoami, showSkills, showExperience] = await Promise.all([
    showWhoamiFlag(),
    showSkillsFlag(),
    showExperienceFlag(),
  ]);

  return (
    <main className="pt-12">
      {showWhoami && <About />}
      {showSkills && <Skills />}
      {showExperience && <Experience />}
    </main>
  );
}
