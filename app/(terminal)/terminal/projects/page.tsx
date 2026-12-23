import type { Metadata } from 'next';
import { Projects } from '@/components/Projects';
import { NowStatus } from '@/components/NowStatus';
import { GitHubGraph } from '@/components/GitHubGraph';
import {
  showProjectsFlag,
  showNowFlag,
  showGithubGraphFlag,
} from '@/lib/flags';

export const metadata: Metadata = {
  title: 'projects — anarchangel',
  description: 'Projects and open-source work by Lukáš Petráček.',
  alternates: { canonical: '/terminal/projects' },
};

export default async function ProjectsPage() {
  const [showProjects, showNow, showGithubGraph] = await Promise.all([
    showProjectsFlag(),
    showNowFlag(),
    showGithubGraphFlag(),
  ]);

  return (
    <main className="pt-12">
      {showNow && <NowStatus />}
      {showGithubGraph && <GitHubGraph />}
      {showProjects ? (
        <Projects />
      ) : (
        <section className="px-4 py-20">
          <div className="max-w-3xl mx-auto">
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
