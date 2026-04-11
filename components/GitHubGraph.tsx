import { TerminalChrome } from './TerminalChrome';
import { siteConfig } from '@/config/content';

export const revalidate = 86400; // re-fetch once per day

type ContributionDay = {
  contributionCount: number;
  contributionLevel: string;
  date: string;
};

type ContributionWeek = {
  contributionDays: ContributionDay[];
};

const SHADE_MAP: Record<string, string> = {
  NONE: ' ',
  FIRST_QUARTILE: '░',
  SECOND_QUARTILE: '▒',
  THIRD_QUARTILE: '▓',
  FOURTH_QUARTILE: '█',
};

const MONTH_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

async function fetchContributions(): Promise<ContributionWeek[] | null> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) return null;

  try {
    const res = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query: `query {
          user(login: "${siteConfig.githubUsername}") {
            contributionsCollection {
              contributionCalendar {
                weeks {
                  contributionDays {
                    contributionCount
                    contributionLevel
                    date
                  }
                }
              }
            }
          }
        }`,
      }),
      next: { revalidate: 86400 },
    });

    if (!res.ok) return null;
    const data = await res.json();
    return data?.data?.user?.contributionsCollection?.contributionCalendar?.weeks ?? null;
  } catch {
    return null;
  }
}

export async function GitHubGraph() {
  const weeks = await fetchContributions();

  if (!weeks) {
    return (
      <section className="px-4 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="font-mono text-sm text-[var(--muted)] mb-4">
            <span className="text-[var(--primary)]">$</span> git log --graph
          </p>
          <TerminalChrome title="contributions">
            <p className="font-mono text-xs text-[var(--muted)]">
              {'// '}Set GITHUB_TOKEN env var to display contribution graph
            </p>
          </TerminalChrome>
        </div>
      </section>
    );
  }

  // Build month labels based on first day of each week
  const monthHeaders: string[] = [];
  let lastMonth = -1;
  for (const week of weeks) {
    const firstDay = week.contributionDays[0];
    if (firstDay) {
      const month = new Date(firstDay.date).getMonth();
      if (month !== lastMonth) {
        monthHeaders.push(MONTH_LABELS[month]);
        lastMonth = month;
      } else {
        monthHeaders.push('');
      }
    }
  }

  // Total contributions
  const total = weeks.reduce(
    (sum, w) => sum + w.contributionDays.reduce((s, d) => s + d.contributionCount, 0),
    0
  );

  return (
    <section className="px-4 py-20">
      <div className="max-w-3xl mx-auto">
        <p className="font-mono text-sm text-[var(--muted)] mb-4">
          <span className="text-[var(--primary)]">$</span> git log --graph
        </p>
        <TerminalChrome title="contributions">
          <div className="font-mono text-xs overflow-x-auto">
            {/* Month labels */}
            <div className="flex gap-0 mb-1 text-[var(--muted)]">
              <span className="w-8 flex-shrink-0" />
              {monthHeaders.map((label, i) => (
                <span key={i} className="flex-shrink-0" style={{ width: '10px' }}>
                  {label ? <span className="absolute">{label}</span> : ''}
                </span>
              ))}
            </div>

            {/* Grid: 7 rows (Mon-Sun) × N weeks */}
            {Array.from({ length: 7 }, (_, dayIdx) => (
              <div key={dayIdx} className="flex items-center gap-0">
                <span className="w-8 flex-shrink-0 text-[var(--muted)]">
                  {dayIdx === 1 ? 'Mon' : dayIdx === 3 ? 'Wed' : dayIdx === 5 ? 'Fri' : ''}
                </span>
                {weeks.map((week, weekIdx) => {
                  const day = week.contributionDays[dayIdx];
                  if (!day) return <span key={weekIdx} style={{ width: '10px', display: 'inline-block' }}>{' '}</span>;
                  const char = SHADE_MAP[day.contributionLevel] ?? ' ';
                  return (
                    <span
                      key={weekIdx}
                      title={`${day.date}: ${day.contributionCount} contributions`}
                      className={day.contributionLevel === 'NONE' ? 'text-[var(--border)]' : 'text-[var(--primary)]'}
                      style={{ width: '10px', display: 'inline-block', textAlign: 'center' }}
                    >
                      {char === ' ' ? '·' : char}
                    </span>
                  );
                })}
              </div>
            ))}

            <p className="mt-3 text-[var(--muted)]">
              {total.toLocaleString()} contributions in the last year
            </p>

            {/* Legend */}
            <div className="mt-2 flex items-center gap-2 text-[var(--muted)]">
              <span>less</span>
              <span className="text-[var(--border)]">·</span>
              <span className="text-[var(--primary)]">░</span>
              <span className="text-[var(--primary)]">▒</span>
              <span className="text-[var(--primary)]">▓</span>
              <span className="text-[var(--primary)]">█</span>
              <span>more</span>
            </div>
          </div>
        </TerminalChrome>
      </div>
    </section>
  );
}
