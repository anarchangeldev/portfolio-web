'use client';
import { useLocale } from './LocaleProvider';
import { projects, repoUrl } from '@/config/site';
import { useCommandTyping } from '@/lib/useCommandTyping';

export function Projects() {
  const { locale } = useLocale();
  const { ref, displayed, done } = useCommandTyping('$ ls projects/');

  return (
    <section id="projects" className="px-4 py-20">
      <div className="max-w-3xl mx-auto" ref={ref as React.RefObject<HTMLDivElement>}>
        <div className="flex items-center gap-3 mb-4 font-mono text-sm">
          <p className="text-[var(--primary)] min-h-[1.25rem]">
            {done ? (
              <><span className="text-[var(--muted)]">$</span> ls projects/</>
            ) : (
              <>{displayed}<span className="cursor-blink">▌</span></>
            )}
          </p>
        </div>

        <div className={`transition-opacity duration-500 ${done ? 'opacity-100' : 'opacity-0'}`}>
          <div className="grid gap-4 sm:grid-cols-2">
            {projects.map((project) => (
              <div
                key={project.name}
                className="border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--primary)] transition-colors group"
              >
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

                <div className="p-4 font-mono text-sm space-y-3">
                  <p className="text-[var(--text-body)] leading-relaxed text-xs">
                    {project.blurb[locale]}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.split(', ').map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 text-xs border border-[var(--border)] text-[var(--muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-3 text-xs pt-1">
                    {project.slug === 'portfolio' && (
                      <a
                        href={repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
                      >
                        [ repo↗ ]
                      </a>
                    )}
                    <a
                      href={`/projects/${project.slug}`}
                      className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
                    >
                      [ detail ]
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
