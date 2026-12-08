'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CATEGORIES, STATES, PLANS } from '@/lib/data';
import { IconCheck } from '@/components/Icons';

type Props = {
  initialPlan?: 'free' | 'select' | 'verified-pro';
  claimSlug?: string;
  claimCategory?: string;
};

export default function ListYourBusinessPage({ initialPlan, claimSlug, claimCategory }: Props = {}) {
  const [plan, setPlan] = useState<'free' | 'select' | 'verified-pro'>(initialPlan ?? 'select');
  const [sent, setSent] = useState(false);
  // Humanize a claim slug ("10-mile-gardens") into a business name ("10 Mile Gardens")
  const prefillBusinessName = claimSlug
    ? claimSlug.split('-').map((w) => w.replace(/^./, (c) => c.toUpperCase())).join(' ')
    : '';

  return (
    <div className="page wide">
      <p className="kick">List your business</p>
      <h1>Get in front of buyers who are already looking.</h1>
      <p className="lede">
        List your cannabis business on NextCanna Connect in minutes. Pick a plan, tell us about your company, and our
        team will handle the rest. You can upgrade, downgrade, or cancel at any time.
      </p>

      <h2>Choose your plan</h2>
      <div className="plans">
        {PLANS.map((p) => (
          <button
            key={p.slug}
            type="button"
            onClick={() => setPlan(p.slug)}
            className={`plan${plan === p.slug ? ' highlighted' : ''}`}
            style={{ textAlign: 'left', cursor: 'pointer', width: '100%' }}
          >
            {p.badge && <div className="pbadge">{p.badge}</div>}
            <h3>
              {p.slug === 'select' && <IconCheck width={22} height={22} />}
              {p.displayName}
            </h3>
            <p className="pt2">{p.blurb}</p>
            <div className="pp">
              <b>{p.price}</b>
              <span>{p.priceSub}</span>
            </div>
            <div className="ps">
              {plan === p.slug ? 'Selected' : 'Tap to select'}
            </div>
            <ul>
              {p.features.slice(0, 5).map((f) => (
                <li key={f} className="feat">
                  {f}
                </li>
              ))}
            </ul>
          </button>
        ))}
      </div>

      <h2>Tell us about your business</h2>
      <form
        className="contact-form"
        style={{ marginBottom: 32 }}
        onSubmit={(e) => {
          e.preventDefault();
          setSent(true);
        }}
      >
        <input type="text" className="hp" name="website" tabIndex={-1} aria-hidden="true" autoComplete="off" />

        {claimSlug && (
          <div className="lyb-claim">
            <strong>Claiming an existing listing:</strong> {prefillBusinessName}. Edit the fields below if anything is wrong.
          </div>
        )}
        <div className="lyb-grid">
          <div>
            <label>Business name *</label>
            <input required defaultValue={prefillBusinessName} />
          </div>
          <div>
            <label>Primary category *</label>
            <select required defaultValue={claimCategory ?? ''}>
              <option value="" disabled>
                Select a category
              </option>
              {CATEGORIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label>State *</label>
            <select required defaultValue="">
              <option value="" disabled>
                Select a state
              </option>
              {STATES.slice(1).map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
          <div>
            <label>State license number</label>
            <input placeholder="Optional at this stage" />
          </div>
          <div>
            <label>Your name *</label>
            <input required autoComplete="name" />
          </div>
          <div>
            <label>Your role *</label>
            <select required defaultValue="">
              <option value="" disabled>
                Select a role
              </option>
              <option>Owner</option>
              <option>General manager</option>
              <option>Marketing</option>
              <option>Other staff</option>
            </select>
          </div>
          <div>
            <label>Work email *</label>
            <input type="email" required autoComplete="email" />
          </div>
          <div>
            <label>Mobile phone</label>
            <input type="tel" autoComplete="tel" />
          </div>
        </div>

        <label>What are you hoping to find on NextCanna Connect?</label>
        <textarea rows={5} />

        <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', margin: '8px 0 16px' }}>
          <input type="checkbox" required id="auth" style={{ height: 'auto', width: 'auto', marginTop: 4 }} />
          <label htmlFor="auth" style={{ margin: 0, fontWeight: 400, fontSize: 14, color: 'var(--gray-7)' }}>
            I'm authorized to manage this business's listing and I agree to the Terms of Service and Privacy Policy.
          </label>
        </div>

        <button type="submit" className="btn-tl" style={{ width: '100%', justifyContent: 'center' }}>
          Submit my listing — {PLANS.find((p) => p.slug === plan)!.displayName}
        </button>

        {sent && (
          <div
            style={{
              marginTop: 16,
              background: 'var(--teal-soft)',
              color: 'var(--teal)',
              borderRadius: 10,
              padding: '14px 16px',
              fontSize: 14,
              fontWeight: 600,
            }}
          >
            Thanks! We received your listing request. During our launch, a team member will reach out within 1–2
            business days to confirm details and complete setup.
          </div>
        )}
      </form>

      <div
        style={{
          background: 'var(--gold-soft)',
          border: '1px solid #f3d27a',
          borderRadius: 14,
          padding: '18px 22px',
          fontSize: 14,
          color: '#5b4a12',
          marginBottom: 32,
        }}
      >
        <b style={{ display: 'block', marginBottom: 6, fontFamily: 'var(--sora)' }}>During launch</b>
        Your introductory rate is locked for the first 12 months of your subscription, and payment is arranged directly
        with our team — we'll contact you after you sign up. Online checkout is coming soon.
      </div>

      <div className="steps3">
        <div className="step">
          <b>1</b>
          <h3>Find or add your business</h3>
          <p>Search for your company. If it isn't listed yet, we'll create a new profile from the details you provide.</p>
        </div>
        <div className="step">
          <b>2</b>
          <h3>Pick a plan</h3>
          <p>Free, Select or Verified Pro. Upgrade, downgrade or cancel at any time — your data stays yours.</p>
        </div>
        <div className="step">
          <b>3</b>
          <h3>Go live</h3>
          <p>We match your profile against state license records before it's published, so buyers trust what they see.</p>
        </div>
      </div>

      <div style={{ textAlign: 'center', margin: '28px 0 0' }}>
        <p style={{ fontSize: 15, color: 'var(--gray-7)' }}>
          Not ready to list yet?{' '}
          <Link href="/pricing" style={{ color: 'var(--teal)', fontWeight: 600 }}>
            Compare plans
          </Link>{' '}
          or{' '}
          <Link href="/contact" style={{ color: 'var(--teal)', fontWeight: 600 }}>
            talk to our team
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
