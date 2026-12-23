import type { Metadata } from 'next';
import { StylePage } from '@/components/site/StylePage';

export const metadata: Metadata = {
  title: 'Java style',
  description: 'How I write Java, and how Claude follows it.',
  alternates: { canonical: '/style' },
};

export default function Page() {
  return <StylePage />;
}
