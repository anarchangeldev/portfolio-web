import type { Metadata } from 'next';
import { About } from '@/components/About';
import { Skills } from '@/components/Skills';
import { Experience } from '@/components/Experience';
import { Testimonials } from '@/components/Testimonials';
import {
  showWhoamiFlag,
  showSkillsFlag,
  showExperienceFlag,
  showTestimonialsFlag,
} from '@/lib/flags';

export const metadata: Metadata = {
  title: 'about — anarchangel',
  description: 'Backend engineer from Czechia. Skills, experience, and background.',
  alternates: { canonical: '/terminal/about' },
};

export default async function AboutPage() {
  const [showWhoami, showSkills, showExperience, showTestimonials] = await Promise.all([
    showWhoamiFlag(),
    showSkillsFlag(),
    showExperienceFlag(),
    showTestimonialsFlag(),
  ]);

  return (
    <main className="pt-12">
      {showWhoami && <About />}
      {showSkills && <Skills />}
      {showExperience && <Experience />}
      {showTestimonials && <Testimonials />}
    </main>
  );
}
