'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="font-mono text-sm max-w-lg w-full space-y-4">
        <p className="text-[var(--accent)]">
          Segmentation fault (core dumped)
        </p>
        <div className="space-y-1">
          <p className="text-[var(--muted)]">
            {'// an unexpected error occurred'}
          </p>
          {error.digest && (
            <p className="text-[var(--muted)]">
              {'// digest: '}{error.digest}
            </p>
          )}
        </div>
        <p className="text-[var(--text-body)]">
          <span className="text-[var(--primary)]">&gt;</span> Exit code: 1
        </p>
        <div className="flex gap-4 pt-2">
          <button
            onClick={reset}
            className="px-4 py-2 border border-[var(--primary)] text-[var(--primary)] hover:bg-[var(--primary)] hover:text-[var(--bg)] transition-colors text-xs"
          >
            [ retry ]
          </button>
          <Link
            href="/terminal"
            className="px-4 py-2 border border-[var(--border)] text-[var(--muted)] hover:text-[var(--primary)] hover:border-[var(--primary)] transition-colors text-xs"
          >
            [ cd ~/ ]
          </Link>
        </div>
      </div>
    </main>
  );
}
