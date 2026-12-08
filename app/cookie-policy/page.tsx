import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';
import items from '@/lib/legal/cookie-policy.json';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Cookie Policy | NextCanna Connect',
  description: 'How NextCanna Connect uses cookies and similar tracking technologies.',
  path: '/cookie-policy',
});

export default function CookiePolicyPage() {
  return <LegalPage eyebrow="Legal Resource Center" items={items as any} />;
}
