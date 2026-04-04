export function BlinkingCursor() {
  return (
    <span
      className="inline-block w-2 h-4 bg-[var(--primary)] cursor-blink align-middle"
      aria-hidden="true"
    />
  );
}
