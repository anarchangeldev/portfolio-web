import type { Metadata } from 'next';
import { Suspense } from 'react';
import { CvPage, CvView } from '@/components/site/CvPage';
import { cvDesigns } from '@/config/site';

export const metadata: Metadata = {
  title: 'CV',
  description: 'Lukáš Petráček, backend developer. Java, Spring Boot, MongoDB.',
  alternates: { canonical: '/cv' },
};

export default function Page() {
  // The fallback is the default design, so the static HTML already holds the whole CV.
  return <Suspense fallback={<CvView design={cvDesigns[0].id} />}><CvPage /></Suspense>;
}
