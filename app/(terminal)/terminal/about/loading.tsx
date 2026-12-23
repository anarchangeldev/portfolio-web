export default function AboutLoading() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="font-mono text-sm text-[var(--muted)]">
        <span className="text-[var(--primary)]">$</span> cat ~/about...{' '}
        <span className="cursor-blink">▌</span>
      </div>
    </main>
  );
}
