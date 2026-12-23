export default function ProjectsLoading() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="font-mono text-sm text-[var(--muted)]">
        <span className="text-[var(--primary)]">$</span> ls projects/...{' '}
        <span className="cursor-blink">▌</span>
      </div>
    </main>
  );
}
