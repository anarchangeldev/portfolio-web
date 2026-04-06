import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Skills } from '@/components/Skills';
import { Experience } from '@/components/Experience';
import { Projects } from '@/components/Projects';
import { Contact } from '@/components/Contact';
import {
  showWhoamiFlag,
  showSkillsFlag,
  showExperienceFlag,
  showProjectsFlag,
  showContactFlag,
} from '@/lib/flags';

export default async function Home() {
  const [showWhoami, showSkills, showExperience, showProjects, showContact] =
    await Promise.all([
      showWhoamiFlag(),
      showSkillsFlag(),
      showExperienceFlag(),
      showProjectsFlag(),
      showContactFlag(),
    ]);

  return (
    <main>
      <Hero />
      {showWhoami    && <About />}
      {showSkills    && <Skills />}
      {showExperience && <Experience />}
      {showProjects  && <Projects />}
      {showContact   && <Contact />}
    </main>
  );
}
