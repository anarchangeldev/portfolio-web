'use client';
import { ui } from '@/config/site';
import { siteConfig } from '@/config/content';
import type { ContributionLevel } from '@/components/GraphCell';
import type { ContributionWeek } from '@/lib/github';
import { useLocale } from '@/components/LocaleProvider';
import { useText } from './useText';

const LEVEL: Record<ContributionLevel, number> = {
  NONE: 0, FIRST_QUARTILE: 1, SECOND_QUARTILE: 2, THIRD_QUARTILE: 3, FOURTH_QUARTILE: 4,
};
const PITCH = 13;

/** Made-up pattern, only shown together with the "sketch" note when there is no live data. */
const sketch = Array.from({ length: 53 }, (_, w) =>
  Array.from({ length: 7 }, (_, d) => Math.max(0, ((w * 7 + d * 5 + ((w * d) % 11)) % 9) - 4)),
);

export function Heat({ weeks }: { weeks: ContributionWeek[] | null }) {
  const tx = useText();
  const { locale } = useLocale();
  const grid = weeks
    ? weeks.map((w, i) => {
        const levels = w.contributionDays.map((day) => LEVEL[day.contributionLevel]);
        // the first week may start mid-week: push it down so weekdays line up
        return i === 0 ? [...Array<null>(7 - levels.length).fill(null), ...levels] : levels;
      })
    : sketch;
  const total = weeks?.reduce((sum, w) => sum + w.contributionDays.reduce((s, d) => s + d.contributionCount, 0), 0);
  const caption = total === undefined ? tx(ui.graph.sketch) : `${total.toLocaleString(locale)} ${tx(ui.graph.total)}`;

  return (
    <div>
      <div className="heat" tabIndex={0} role="group" aria-label={tx(ui.graph.title)}>
        <svg viewBox={`0 0 ${grid.length * PITCH} ${7 * PITCH}`} role="img" aria-label={caption}>
          {grid.map((week, w) =>
            week.map((level, d) =>
              level === null ? null : <rect key={`${w}-${d}`} className={`lv${level}`} x={w * PITCH} y={d * PITCH} width="10" height="10" rx="2.5" />,
            ),
          )}
        </svg>
      </div>
      <p className="note" style={{ marginTop: 12 }}>{caption}</p>
      <a className="link" href={siteConfig.socials.github}>{tx(ui.graph.open)}</a>
    </div>
  );
}
