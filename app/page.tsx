import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Skills } from '@/components/Skills';
import { Experience } from '@/components/Experience';
import { Projects } from '@/components/Projects';
import { Contact } from '@/components/Contact';
import { showProjectsFlag } from '@/lib/flags';

export default async function Home() {
  const showProjects = await showProjectsFlag();

  return (
    <main>
      <Hero />
      <About />
      <Skills />
      <Experience />
      {showProjects && <Projects />}
      <Contact />
    </main>
  );
}
