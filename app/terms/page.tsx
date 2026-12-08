import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';
import items from '@/lib/legal/terms.json';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Terms of Service | NextCanna Connect',
  description: 'Terms governing use of the NextCanna Connect B2B marketplace platform.',
  path: '/terms',
});

export default function TermsPage() {
  return <LegalPage eyebrow="Legal Framework" items={items as any} />;
}
