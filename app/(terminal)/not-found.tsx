import Link from 'next/link';
import { TerminalChrome } from '@/components/TerminalChrome';

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-lg w-full space-y-6">
        <TerminalChrome title="404">
          <div className="font-mono text-sm space-y-4">
            <p className="text-[var(--primary)]">
              <span className="text-[var(--muted)]">$</span> cd /nonexistent
            </p>
            <p className="text-[var(--accent)]">
              bash: cd: /nonexistent: No such file or directory
            </p>
            <div className="h-px bg-[var(--border)]" />
            <p className="text-[var(--text-body)]">
              <span className="text-[var(--primary)]">&gt;</span> Exit code: 1
            </p>
            <Link
              href="/terminal"
              className="inline-block px-4 py-2 border border-[var(--primary)] text-[var(--primary)] hover:bg-[var(--primary)] hover:text-[var(--bg)] transition-colors text-xs"
            >
              [ cd ~/ ]
            </Link>
          </div>
        </TerminalChrome>
      </div>
    </main>
  );
}
