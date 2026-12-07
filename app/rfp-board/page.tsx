import Link from 'next/link';
import type { Metadata } from 'next';
import { IconLock, IconMapPin, IconClock } from '@/components/Icons';
import { CATEGORIES, RFPS } from '@/lib/data';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'RFP Board — Cannabis Industry Requests for Proposals | NextCanna Connect',
  description:
    'Browse open cannabis industry RFPs from licensed operators and respond as a verified vendor. Sourcing for flower, packaging, POS, co-packing, consulting and insurance.',
  path: '/rfp-board',
  keywords: [
    'cannabis RFP',
    'cannabis request for proposal',
    'cannabis vendor RFP',
    'cannabis sourcing',
    'cannabis industry RFP board',
    'cannabis wholesale buyers',
  ],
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

      <section className="rfplist" aria-label="Open Requests for Proposals">
        {RFPS.map((r) => (
          <article className="rfpcard" key={r.slug}>
            <div className="rfpcard-top">
              <span className="rfpcat">{r.category}</span>
              <span className="rfppost">Posted {r.postedDays}d ago</span>
            </div>
            <h3>{r.title}</h3>
            <p className="rfpsum">{r.summary}</p>
            <div className="rfpfacts">
              <span><IconMapPin width={14} height={14} /> {r.state}</span>
              <span><IconClock width={14} height={14} /> Due {r.dueDate}</span>
              <span className="budget">{r.budget}</span>
              <span className="resp">{r.responses} responses</span>
            </div>
            <div className="rfpcard-foot">
              <span className="buyer">{r.buyerType}</span>
              <Link href="/pricing" className="btn-ot sm">View details →</Link>
            </div>
          </article>
        ))}
      </section>

      <div className="rfp-gate">
        <div className="lock">
          <IconLock />
        </div>
        <h3>RFP Board Access Required</h3>
        <p>
          Previewing live RFPs above. Upgrade to Select ($19.99/mo) or Verified Pro ($39.99/mo) to view full buyer
          details, submit proposals, and respond to RFPs in your category.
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
