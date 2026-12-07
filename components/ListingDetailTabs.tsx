'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { ListingRecord } from '@/lib/data';

type Tab = 'overview' | 'services' | 'gallery' | 'contact' | 'analytics';
const TABS: { id: Tab; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'services', label: 'Services' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
  { id: 'analytics', label: 'Analytics' },
];

export default function ListingDetailTabs({ record }: { record: ListingRecord }) {
  const [tab, setTab] = useState<Tab>('overview');
  return (
    <div className="ldtabs">
      <div role="tablist" className="ldtabs-bar" aria-label="Operator profile sections">
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            className={tab === t.id ? 'on' : ''}
            onClick={() => setTab(t.id)}
            type="button"
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div className="ldpanel">
          <p className="ldlede">{record.about}</p>
          <div className="ldfacts">
            {record.highlights.map((h) => (
              <div key={h.label} className="fact">
                <div className="l">{h.label}</div>
                <div className="v">{h.value}</div>
              </div>
            ))}
          </div>
          {record.licenses.length > 0 && (
            <div className="ldlicense">
              <h4>Credentials</h4>
              <ul>
                {record.licenses.map((l) => <li key={l}>{l}</li>)}
              </ul>
            </div>
          )}
        </div>
      )}

      {tab === 'services' && (
        <div className="ldpanel">
          <ul className="svclist">
            {record.services.map((s) => (
              <li key={s}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2.4">
                  <path d="M5 12l5 5L20 7" />
                </svg>
                {s}
              </li>
            ))}
          </ul>
        </div>
      )}

      {tab === 'gallery' && (
        <div className="ldpanel">
          <div className="gal">
            {record.gallery.map((src, i) => (
              <div className="galim" key={src}>
                <Image
                  src={src}
                  alt={`${record.name} facility photo ${i + 1}`}
                  fill
                  sizes="(max-width: 760px) 100vw, 50vw"
                  style={{ objectFit: 'cover' }}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'contact' && (
        <div className="ldpanel">
          <form
            className="inqform"
            onSubmit={(e) => {
              e.preventDefault();
              alert('Thanks — your inquiry has been sent to ' + record.name + '.');
            }}
          >
            <div className="inqrow">
              <label>
                <span>Your name</span>
                <input type="text" required name="name" placeholder="Jane Operator" />
              </label>
              <label>
                <span>Company</span>
                <input type="text" required name="company" placeholder="Operator LLC" />
              </label>
            </div>
            <div className="inqrow">
              <label>
                <span>Email</span>
                <input type="email" required name="email" placeholder="jane@operator.com" />
              </label>
              <label>
                <span>Phone (optional)</span>
                <input type="tel" name="phone" placeholder="(555) 555-5555" />
              </label>
            </div>
            <label className="full">
              <span>How can {record.name} help?</span>
              <textarea rows={5} required name="message" placeholder="Share project scope, timing, and location." />
            </label>
            <div className="inqfoot">
              <p>Typical response time: {record.stats.responseHours} hours</p>
              <button type="submit" className="btn-tl">Send Inquiry</button>
            </div>
          </form>
        </div>
      )}

      {tab === 'analytics' && (
        <div className="ldpanel">
          <p className="kick">Verified Pro Analytics Preview</p>
          <div className="statrow">
            <div className="stat">
              <div className="n">{record.stats.inquiriesThisMonth}</div>
              <div className="l">Inquiries this month</div>
            </div>
            <div className="stat">
              <div className="n">{record.stats.responseHours}h</div>
              <div className="l">Avg. response time</div>
            </div>
            <div className="stat">
              <div className="n">{record.stats.yearsLicensed}</div>
              <div className="l">Years licensed</div>
            </div>
          </div>
          <div className="sparkwrap">
            <svg viewBox="0 0 400 100" className="spark" aria-label="Inquiry trend over the last 12 weeks">
              <defs>
                <linearGradient id="sparkG" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="rgba(0,51,32,.35)" />
                  <stop offset="100%" stopColor="rgba(0,51,32,0)" />
                </linearGradient>
              </defs>
              <path d="M0,70 L30,65 L60,55 L90,60 L120,48 L150,42 L180,45 L210,30 L240,34 L270,22 L300,25 L330,18 L360,12 L400,8 L400,100 L0,100 Z" fill="url(#sparkG)" />
              <path d="M0,70 L30,65 L60,55 L90,60 L120,48 L150,42 L180,45 L210,30 L240,34 L270,22 L300,25 L330,18 L360,12 L400,8" fill="none" stroke="#003320" strokeWidth="2" />
            </svg>
            <p className="note">Weekly inquiry volume — last 12 weeks</p>
          </div>
        </div>
      )}
    </div>
  );
}
