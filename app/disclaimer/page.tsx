import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';
import items from '@/lib/legal/disclaimer.json';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Disclaimer | NextCanna Connect',
  description: 'General disclaimer for NextCanna Connect users and listings.',
  path: '/disclaimer',
});

export default function DisclaimerPage() {
  return <LegalPage eyebrow="Institutional Terminal" items={items as any} />;
}
