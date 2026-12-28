import type { Metadata } from 'next';
import { ProjectsPage } from '@/components/site/ProjectsPage';
import { ui } from '@/config/site';

export const metadata: Metadata = {
  title: ui.back.en,
  description: ui.all.lead.en,
  alternates: { canonical: '/projects' },
};

export default function Page() {
  return <ProjectsPage />;
}
