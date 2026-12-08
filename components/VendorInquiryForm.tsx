'use client';

import { useState } from 'react';

type Props = {
  vendorName: string;
  vendorSlug: string;
  serviceTags: string[];
};

const US_STATES = [
  'AL','AK','AZ','AR','CA','CO','CT','DE','DC','FL','GA','HI','ID','IL','IN','IA','KS','KY','LA','ME',
  'MD','MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ','NM','NY','NC','ND','OH','OK','OR','PA','RI',
  'SC','SD','TN','TX','UT','VT','VA','WA','WV','WI','WY',
];

export default function VendorInquiryForm({ vendorName, vendorSlug, serviceTags }: Props) {
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const subject = `Inquiry for ${vendorName} via NextCanna Connect`;
    const body = [
      `Vendor: ${vendorName} (${vendorSlug})`,
      ``,
      `Name: ${data.get('name')}`,
      `Company: ${data.get('company')}`,
      `Email: ${data.get('email')}`,
      `Phone: ${data.get('phone')}`,
      `State: ${data.get('state')}`,
      `Interested in: ${data.get('interest')}`,
      ``,
      `Message:`,
      String(data.get('message') ?? ''),
    ].join('\n');
    const url = `mailto:hello@nextcannaconnect.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = url;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="inquiry-success">
        <p>Your email client should have opened with your inquiry. If not, email <a href="mailto:hello@nextcannaconnect.com">hello@nextcannaconnect.com</a> and mention <strong>{vendorName}</strong>.</p>
      </div>
    );
  }

  return (
    <form className="inquiry-form" onSubmit={onSubmit}>
      <div className="inquiry-row">
        <label>
          <span>Your name *</span>
          <input name="name" type="text" required autoComplete="name" />
        </label>
        <label>
          <span>Company *</span>
          <input name="company" type="text" required autoComplete="organization" />
        </label>
      </div>
      <div className="inquiry-row">
        <label>
          <span>Work email *</span>
          <input name="email" type="email" required autoComplete="email" />
        </label>
        <label>
          <span>Phone</span>
          <input name="phone" type="tel" autoComplete="tel" />
        </label>
      </div>
      <div className="inquiry-row">
        <label>
          <span>State</span>
          <select name="state" defaultValue="">
            <option value="" disabled>Select a state…</option>
            {US_STATES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </label>
        <label>
          <span>Interested in</span>
          <select name="interest" defaultValue={serviceTags[0] ?? ''}>
            {serviceTags.length === 0 ? (
              <option value="">Wholesale / partnership</option>
            ) : (
              serviceTags.map((t) => <option key={t} value={t}>{t}</option>)
            )}
            <option value="Something else">Something else</option>
          </select>
        </label>
      </div>
      <label>
        <span>Message *</span>
        <textarea
          name="message"
          required
          rows={5}
          placeholder={`Tell ${vendorName} what you're looking for, timeline, and anything they should know up front.`}
        />
      </label>
      <button type="submit" className="btn-tl" style={{ marginTop: 4 }}>
        Send inquiry
      </button>
      <p className="inquiry-note">
        Inquiries open in your email client addressed to the NextCanna Connect team, who forward
        them to the vendor. We never share your contact details publicly.
      </p>
    </form>
  );
}
