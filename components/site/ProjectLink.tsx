'use client';
import { useRef, type ComponentProps } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { Slug } from '@/config/site';
import { canDive, dive } from './dive';

/** Link to a project that flies into its tile (the element marked `data-tile`). */
export function ProjectLink({ slug, ...rest }: { slug: Slug } & Omit<ComponentProps<typeof Link>, 'href' | 'ref' | 'onNavigate'>) {
  const link = useRef<HTMLAnchorElement>(null);
  const router = useRouter();
  const href = `/projects/${slug}`;

  return (
    <Link
      {...rest}
      ref={link}
      href={href}
      onNavigate={(event) => {
        const tile = link.current?.querySelector('[data-tile]');
        if (!tile || !canDive()) return;
        event.preventDefault();
        dive(tile, () => router.push(href));
      }}
    />
  );
}
