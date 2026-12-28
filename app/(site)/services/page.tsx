import type { Metadata } from 'next';
import { ServicesPage } from '@/components/site/ServicesPage';
import { ui } from '@/config/site';

export const metadata: Metadata = {
  title: ui.services.name.en,
  description: ui.services.short.en,
  alternates: { canonical: '/services' },
};

export default function Page() {
  return <ServicesPage />;
}
