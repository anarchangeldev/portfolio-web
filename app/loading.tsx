export default function Loading() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="font-mono text-sm text-[var(--muted)]">
        <span className="text-[var(--primary)]">$</span> loading...{' '}
        <span className="cursor-blink">▌</span>
      </div>
    </main>
  );
}
