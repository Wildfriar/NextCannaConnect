import type { Metadata } from 'next';
import ListYourBusinessPage from '@/components/ListYourBusinessPage';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'List Your Business | NextCanna Connect',
  description:
    'List your cannabis business on NextCanna Connect in minutes. Pick a plan, tell us about your company, and our team will handle the rest.',
  path: '/list-your-business',
});

export default function Page() {
  return <ListYourBusinessPage />;
}
