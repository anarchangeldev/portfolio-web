import { ReactNode } from 'react';

interface TerminalChromeProps {
  title?: string;
  children: ReactNode;
  className?: string;
}

export function TerminalChrome({ title = 'anarchangel@portfolio:~$', children, className = '' }: TerminalChromeProps) {
  return (
    <div className={`border border-[var(--border)] bg-[var(--surface)] ${className}`}>
      {/* Title bar */}
      <div className="flex items-center gap-3 px-4 py-2 border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="flex gap-1.5">
          <span className="w-3 h-3 rounded-full bg-red-500/70 block" />
          <span className="w-3 h-3 rounded-full bg-yellow-400/70 block" />
          <span className="w-3 h-3 rounded-full bg-green-500/70 block" />
        </div>
        <span className="text-xs font-mono text-[var(--muted)] flex-1 text-center select-none">
          {title}
        </span>
      </div>
      {/* Content */}
      <div className="p-6">{children}</div>
    </div>
  );
}
