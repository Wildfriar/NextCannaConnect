import type { Metadata } from 'next';
import ContactPage from '@/components/ContactPage';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Contact Us | NextCanna Connect',
  description: "Get in touch with the NextCanna Connect team. We're here to help cannabis businesses grow.",
  path: '/contact',
});

export default function Page() {
  return <ContactPage />;
}
