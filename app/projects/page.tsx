import type { Metadata } from 'next';
import { Projects } from '@/components/Projects';
import { showProjectsFlag } from '@/lib/flags';

export const metadata: Metadata = {
  title: 'projects — anarchangel',
  description: 'Projects and open-source work by Lukáš Petráček.',
  alternates: { canonical: '/projects' },
};

export default async function ProjectsPage() {
  const showProjects = await showProjectsFlag();

  return (
    <main className="pt-12">
      {showProjects ? (
        <Projects />
      ) : (
        <section className="min-h-screen flex items-center justify-center px-4 py-24">
          <div className="max-w-3xl w-full">
            <div className="border border-[var(--border)] bg-[var(--surface)] p-8">
              <p className="text-xs font-mono text-[var(--muted)] mb-4">
                $ ls projects/
              </p>
              <p className="text-sm font-mono text-[var(--muted)]">
                <span className="text-[var(--secondary)]">{'// '}</span>{'projects coming soon — check back later'}
              </p>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
