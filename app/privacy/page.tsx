import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';
import items from '@/lib/legal/privacy.json';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Privacy Policy | NextCanna Connect',
  description: 'How NextCanna Connect collects, uses, and protects personal information.',
  path: '/privacy',
});

export default function PrivacyPage() {
  // JSON import types are broader than the union; narrow here.
  return <LegalPage eyebrow="Legal Documentation" items={items as any} />;
}
