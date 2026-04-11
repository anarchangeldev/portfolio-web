import { TerminalChrome } from './TerminalChrome';
import { GraphCell, type ContributionLevel } from './GraphCell';
import { siteConfig } from '@/config/content';

export const revalidate = 86400; // re-fetch once per day

type ContributionDay = {
  contributionCount: number;
  contributionLevel: ContributionLevel;
  date: string;
};

type ContributionWeek = {
  contributionDays: ContributionDay[];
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

  // Build month groups: each entry spans the number of weeks that fall in that month.
  // Every week gets counted (even partial first/last weeks where contributionDays[0]
  // may be missing) so the header row width matches the grid row width exactly.
  type MonthGroup = { label: string; weeks: number };
  const monthGroups: MonthGroup[] = [];
  let lastMonth = -1;
  for (const week of weeks) {
    // Find any day in the week to determine its month — handles partial weeks
    const sampleDay = week.contributionDays.find((d) => d?.date);
    if (!sampleDay) {
      // Completely empty week (shouldn't happen, but keeps alignment if it does)
      if (monthGroups.length > 0) monthGroups[monthGroups.length - 1].weeks++;
      continue;
    }
    // Parse YYYY-MM-DD manually to avoid UTC midnight → local day-before shift
    const [, m] = sampleDay.date.split('-').map(Number);
    const month = m - 1; // 0-indexed
    if (month !== lastMonth) {
      monthGroups.push({ label: MONTH_LABELS[month], weeks: 1 });
      lastMonth = month;
    } else {
      monthGroups[monthGroups.length - 1].weeks++;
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
            {/* Inner wrapper takes natural content width; outer scrolls when it overflows.
                Uses inline-block cells + white-space: nowrap so cells never shrink and
                partial weeks stay aligned with the month header. */}
            <div style={{ width: 'max-content' }}>
              {/* Month labels — each spans its actual week count.
                  Labels are hidden on groups narrower than ~20px (1-week orphans at
                  the calendar edges) since the 3-letter label can't fit — avoids
                  clipped/unreadable text in the last column. */}
              <div className="mb-1 text-[var(--muted)] whitespace-nowrap">
                <span className="inline-block align-top" style={{ width: '32px' }} />
                {monthGroups.map((g, i) => (
                  <span
                    key={i}
                    className="inline-block align-top"
                    style={{ width: `${g.weeks * 10}px` }}
                  >
                    {g.weeks >= 2 ? g.label : '\u00a0'}
                  </span>
                ))}
              </div>

              {/* Grid: 7 rows (Sun–Sat) × N weeks */}
              {Array.from({ length: 7 }, (_, dayIdx) => (
                <div key={dayIdx} className="whitespace-nowrap leading-[10px]">
                  <span
                    className="inline-block align-top text-[var(--muted)]"
                    style={{ width: '32px' }}
                  >
                    {dayIdx === 1 ? 'Mon' : dayIdx === 3 ? 'Wed' : dayIdx === 5 ? 'Fri' : '\u00a0'}
                  </span>
                  {weeks.map((week, weekIdx) => {
                    const day = week.contributionDays[dayIdx];
                    if (!day) {
                      // Empty cell for partial weeks — keep the 10px slot so columns stay aligned
                      return <GraphCell key={weekIdx} />;
                    }
                    return (
                      <GraphCell
                        key={weekIdx}
                        date={day.date}
                        count={day.contributionCount}
                        level={day.contributionLevel}
                      />
                    );
                  })}
                </div>
              ))}
            </div>

            <p className="mt-3 text-[var(--muted)]">
              {total.toLocaleString()} contributions in the last year
            </p>

            {/* Legend */}
            <div className="mt-2 flex items-center gap-2 text-[var(--muted)]">
              <span>less</span>
              <GraphCell level="NONE" />
              <GraphCell level="FIRST_QUARTILE" />
              <GraphCell level="SECOND_QUARTILE" />
              <GraphCell level="THIRD_QUARTILE" />
              <GraphCell level="FOURTH_QUARTILE" />
              <span>more</span>
            </div>
          </div>
        </TerminalChrome>
      </div>
    </section>
  );
}
