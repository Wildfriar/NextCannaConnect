import type { Metadata } from 'next';
import ListYourBusinessPage from '@/components/ListYourBusinessPage';
import { buildMetadata } from '@/lib/seo';

type SearchParams = Promise<{ tier?: string; claim?: string; category?: string }>;

export const metadata: Metadata = buildMetadata({
  title: 'List Your Business | NextCanna Connect',
  description:
    'Create a free or premium listing for your cannabis business and get found by licensed cannabis operators.',
  path: '/signup',
});

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  // Live maps ?tier=elite to the Verified Pro plan.
  const tierParam = sp.tier === 'elite' ? 'verified-pro' : sp.tier;
  const initialPlan: 'free' | 'select' | 'verified-pro' =
    tierParam === 'free' || tierParam === 'select' || tierParam === 'verified-pro' ? tierParam : 'select';
  return <ListYourBusinessPage initialPlan={initialPlan} claimSlug={sp.claim} claimCategory={sp.category} />;
}
