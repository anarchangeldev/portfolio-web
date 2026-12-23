import type { Metadata } from 'next';
import { CvPage } from '@/components/site/CvPage';

export const metadata: Metadata = {
  title: 'CV',
  description: 'Lukáš Petráček, backend developer. Java, Spring Boot, MongoDB.',
  alternates: { canonical: '/cv' },
};

export default function Page() {
  return <CvPage />;
}
