import type { CSSProperties } from 'react';

export type ContributionLevel =
  | 'NONE'
  | 'FIRST_QUARTILE'
  | 'SECOND_QUARTILE'
  | 'THIRD_QUARTILE'
  | 'FOURTH_QUARTILE';

interface GraphCellProps {
  /** ISO date (`YYYY-MM-DD`) — shown in the hover tooltip when provided */
  date?: string;
  /** Contribution count — shown in the hover tooltip when provided */
  count?: number;
  /** Contribution intensity level; defaults to `NONE` (used for legend/empty cells) */
  level?: ContributionLevel;
}

/**
 * Opacity ramp for the `█` glyph. Using a single char with opacity variation
 * (instead of `·░▒▓█`) keeps every cell visually the same height — the ASCII
 * shade characters have wildly different ink heights which made rows look
 * uneven, especially in the last column.
 */
const LEVEL_OPACITY: Record<ContributionLevel, number> = {
  NONE: 0.15,
  FIRST_QUARTILE: 0.35,
  SECOND_QUARTILE: 0.55,
  THIRD_QUARTILE: 0.8,
  FOURTH_QUARTILE: 1,
};

const CELL_BASE: CSSProperties = {
  width: '10px',
  height: '10px',
  fontSize: '10px',
  lineHeight: '10px',
  overflow: 'hidden',
};

export function GraphCell({ date, count, level = 'NONE' }: GraphCellProps) {
  return (
    <span
      title={date ? `${date}: ${count ?? 0} contributions` : undefined}
      className="inline-block align-top text-center font-mono text-[var(--primary)]"
      style={{ ...CELL_BASE, opacity: LEVEL_OPACITY[level] }}
    >
      █
    </span>
  );
}
