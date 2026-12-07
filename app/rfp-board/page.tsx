import Link from 'next/link';
import type { Metadata } from 'next';
import { IconLock } from '@/components/Icons';
import { CATEGORIES } from '@/lib/data';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'RFP Board — Cannabis Industry Requests for Proposals | NextCanna Connect',
  description:
    'Browse open requests for proposals from cannabis operators and respond as a verified vendor.',
  path: '/rfp-board',
});

export default function RfpBoardPage() {
  return (
    <div className="page wide">
      <p className="kick">RFP Board</p>
      <h1>Cannabis Industry RFPs</h1>
      <p className="lede">Browse open Requests for Proposals from buyers across the cannabis industry.</p>

      <div className="chipbar">
        <span className="chip on">All Categories</span>
        {CATEGORIES.map((c) => (
          <span key={c.slug} className="chip">
            {c.name}
          </span>
        ))}
      </div>

      <div className="rfp-gate">
        <div className="lock">
          <IconLock />
        </div>
        <h3>RFP Board Access Required</h3>
        <p>
          Upgrade to Select ($19.99/mo) or Verified Pro ($39.99/mo) to view and respond to RFPs from buyers in your
          category.
        </p>
        <div className="row-cta">
          <Link href="/contact" className="btn-ot">
            Sign In
          </Link>
          <Link href="/pricing" className="btn-tl">
            View Plans
          </Link>
        </div>
      </div>

      <div className="pillars">
        <div className="pillar">
          <div className="n">01</div>
          <h3>Browse by category</h3>
          <p>Only see RFPs that match the categories you serve — no noise from unrelated verticals.</p>
        </div>
        <div className="pillar">
          <div className="n">02</div>
          <h3>Direct buyer contact</h3>
          <p>Respond with your proposal and connect directly with buyers who are actively sourcing.</p>
        </div>
        <div className="pillar">
          <div className="n">03</div>
          <h3>Vetted opportunities</h3>
          <p>Every RFP is posted by a verified operator — no spam, no cold outreach, just real demand.</p>
        </div>
      </div>
    </div>
  );
}
