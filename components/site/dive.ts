/**
 * Opens a project by flying into its icon. The tile is a window: its frame grows over the
 * whole screen while the icon inside comes closer and settles exactly where the project
 * page has it. Only then does the rest of the page dissolve in around it.
 */

const DURATION = 950;
const FRAMES = 40;
/** Part of the time spent flying; the rest is the dissolve. */
const FLIGHT = 0.66;
/** How much closer than its final size the icon comes on the way. */
const DOLLY = 0.22;
/** Navigation normally lands at once; this only guards against a page that never comes. */
const PATIENCE = 3000;

const ICON = 'dive-icon';
const ICON_WIDTH = 320;
const ICON_HEIGHT = 200;

interface Box { x: number; y: number; width: number; height: number }

let landed: (() => void) | null = null;

/** The target page calls this once it is on screen. */
export function land() {
  landed?.();
}

export function canDive() {
  return 'startViewTransition' in document && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function dive(tile: Element, navigate: () => void) {
  if (landed) return;
  const root = document.documentElement;
  const frame = tile.getBoundingClientRect();
  const radius = parseFloat(getComputedStyle(tile).borderTopLeftRadius) || 0;
  const start = iconIn(tile);
  let target: HTMLElement | null = null;
  let flight: Animation[] = [];
  root.classList.add('diving');

  const transition = document.startViewTransition(async () => {
    const arrival = new Promise<void>((resolve) => { landed = resolve; });
    navigate();
    await Promise.race([arrival, new Promise((resolve) => setTimeout(resolve, PATIENCE))]);
    target = document.querySelector<HTMLElement>('[data-dive-target]');
    target?.style.setProperty('view-transition-name', ICON);
  });
  transition.ready
    // the browser places the icon only with the next frame; until then site.css keeps the new page hidden
    .then(() => new Promise(requestAnimationFrame))
    .then(() => { if (target) flight = fly(root, target, frame, radius, start); })
    .catch(() => {});
  transition.finished.catch(() => {}).finally(() => {
    // finished animations would stay on the page and distort the next flight
    flight.forEach((animation) => animation.cancel());
    target?.style.removeProperty('view-transition-name');
    landed = null;
    root.classList.remove('diving');
  });
}

/** Where the whole 320 × 200 icon lies on screen, including what the tile crops away. */
function iconIn(tile: Element): Box {
  const svg = [...tile.querySelectorAll('svg')].find((s) => s.getBoundingClientRect().width > 0)!;
  const box = svg.getBoundingClientRect();
  const { width: viewWidth, height: viewHeight } = svg.viewBox.baseVal;
  const { align, meetOrSlice } = svg.preserveAspectRatio.baseVal;
  const fit = meetOrSlice === SVGPreserveAspectRatio.SVG_MEETORSLICE_SLICE ? Math.max : Math.min;
  const isAtTop = align === SVGPreserveAspectRatio.SVG_PRESERVEASPECTRATIO_XMIDYMIN;
  const scale = fit(box.width / viewWidth, box.height / viewHeight);
  return {
    x: box.x + (box.width - viewWidth * scale) / 2 + Number(svg.dataset.iconX ?? 0) * scale,
    y: box.y + (isAtTop ? 0 : (box.height - viewHeight * scale) / 2),
    width: ICON_WIDTH * scale,
    height: ICON_HEIGHT * scale,
  };
}

function fly(root: HTMLElement, target: HTMLElement, frame: DOMRect, radius: number, start: Box): Animation[] {
  const end = target.getBoundingClientRect();
  const color = getComputedStyle(target.closest('.band')!).backgroundColor;
  // on phones the picture of the page starts above the viewport, under the address bar
  const placed = new DOMMatrix(getComputedStyle(root, `::view-transition-group(${ICON})`).transform);
  const shift = { x: Math.max(0, placed.e - end.x), y: Math.max(0, placed.f - end.y) };
  const { innerWidth: width, innerHeight: height } = window;
  const screen = { x: -shift.x, y: -shift.y, width: width + 2 * shift.x, height: height + 2 * shift.y };

  const played: Animation[] = [];
  const play = (pseudo: string, frames: Keyframe[], options: KeyframeAnimationOptions = {}) => {
    played.push(root.animate(frames, { duration: DURATION * FLIGHT, fill: 'both', ...options, pseudoElement: `::view-transition-${pseudo}` }));
  };
  const steps = Array.from({ length: FRAMES + 1 }, (_, i) => i / FRAMES).map((time) => ({ time, t: ease(time) }));

  const windows = steps.map(({ t }) => between(frame, screen, t));
  play(`group(${ICON})`, windows.map((w, i) => ({
    width: `${w.width}px`,
    height: `${w.height}px`,
    transform: `translate(${w.x + shift.x}px, ${w.y + shift.y}px)`,
    borderRadius: `${radius * (1 - steps[i].t)}px`,
  })));
  play(`new(${ICON})`, steps.map(({ time, t }, i) => {
    const scale = (start.width / end.width) ** (1 - t) * (1 + DOLLY * Math.sin(Math.PI * time) ** 2);
    const center = between(middle(start), middle(end), t);
    const x = center.x - (end.width * scale) / 2 - windows[i].x;
    const y = center.y - (end.height * scale) / 2 - windows[i].y;
    return { width: `${end.width}px`, height: `${end.height}px`, transformOrigin: '0 0', transform: `translate(${x}px, ${y}px) scale(${scale})` };
  }));

  // the page left behind leans in towards the tile
  const around = middle(frame);
  play('old(root)', steps.map(({ t }) => ({ transformOrigin: `${around.x + shift.x}px ${around.y + shift.y}px`, transform: `scale(${1 + 0.3 * t})` })));

  // the window takes over from the tile, and at the end turns transparent
  const whole = { duration: DURATION };
  play(`group(${ICON})`, [{ opacity: 0 }, { opacity: 1, offset: 0.09 }, { opacity: 1 }], whole);
  play(`group(${ICON})`, [{ backgroundColor: color }, { backgroundColor: color, offset: FLIGHT }, { backgroundColor: 'transparent' }], whole);
  play('new(root)', [{ opacity: 0 }, { opacity: 0, offset: FLIGHT }, { opacity: 1, offset: FLIGHT }, { opacity: 1 }], whole);
  return played;
}

const middle = (box: Box): Box => ({ x: box.x + box.width / 2, y: box.y + box.height / 2, width: 0, height: 0 });
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const between = (a: Box, b: Box, t: number): Box => ({ x: mix(a.x, b.x, t), y: mix(a.y, b.y, t), width: mix(a.width, b.width, t), height: mix(a.height, b.height, t) });
const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);
