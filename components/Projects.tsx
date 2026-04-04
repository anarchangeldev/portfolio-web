import { TerminalChrome } from './TerminalChrome';
import { siteConfig } from '@/config/content';

export function Projects() {
  const projects = siteConfig.projects;

  return (
    <section id="projects" className="px-4 py-20">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-3 mb-4 font-mono text-sm">
          <p className="text-[var(--primary)]">
            <span className="text-[var(--muted)]">$</span> ls projects/
          </p>
          <span className="px-2 py-0.5 text-xs border border-yellow-500/40 text-yellow-500/70">
            dev only
          </span>
        </div>

        {projects.length === 0 ? (
          <TerminalChrome title="projects/">
            <div className="font-mono text-sm space-y-1 text-[var(--muted)]">
              <p><span className="text-[var(--primary)]">//</span> no projects yet</p>
              <p><span className="text-[var(--primary)]">//</span> add entries to config/content.ts to show them here</p>
              <p><span className="text-[var(--primary)]">//</span> this section is hidden in production</p>
            </div>
          </TerminalChrome>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {projects.map((project) => (
              <div
                key={project.name}
                className="border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--primary)] transition-colors group"
              >
                {/* Card title bar */}
                <div className="flex items-center gap-2 px-4 py-2 border-b border-[var(--border)]">
                  <div className="flex gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-red-500/50 block" />
                    <span className="w-2 h-2 rounded-full bg-yellow-400/50 block" />
                    <span className="w-2 h-2 rounded-full bg-green-500/50 block" />
                  </div>
                  <span className="text-xs font-mono text-[var(--muted)] group-hover:text-[var(--primary)] transition-colors">
                    {project.name}/
                  </span>
                </div>

                {/* Card body */}
                <div className="p-4 font-mono text-sm space-y-3">
                  <p className="text-[var(--text-body)] leading-relaxed text-xs">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 text-xs border border-[var(--border)] text-[var(--muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-3 text-xs pt-1">
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
                      >
                        [ repo↗ ]
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
                      >
                        [ live↗ ]
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
