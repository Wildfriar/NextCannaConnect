'use client';

import { useState } from 'react';
import { IconEmail, IconGlobe, IconClock } from '@/components/Icons';

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <div className="page wide">
      <p className="kick">Get in touch</p>
      <h1>We'd love to hear from you</h1>
      <p className="lede">
        Whether you're looking to list your business, have a question about our platform, or want to explore a
        partnership — our team is ready to help.
      </p>

      <div className="contact-grid">
        <div className="contact-info">
          <h2>Let's talk</h2>
          <p className="lede" style={{ margin: '0 0 28px' }}>
            Our team usually replies within 1–2 business days.
          </p>

          <div className="row-info">
            <div className="ico-circle">
              <IconEmail />
            </div>
            <div>
              <b>Email</b>
              <span>
                <a href="mailto:hello@nextcannaconnect.com">hello@nextcannaconnect.com</a>
              </span>
            </div>
          </div>

          <div className="row-info">
            <div className="ico-circle">
              <IconGlobe />
            </div>
            <div>
              <b>Based in</b>
              <span>United States</span>
            </div>
          </div>

          <div className="row-info">
            <div className="ico-circle">
              <IconClock />
            </div>
            <div>
              <b>Response time</b>
              <span>Within 1–2 business days</span>
            </div>
          </div>
        </div>

        <form
          className="contact-form"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <input type="text" className="hp" name="website" tabIndex={-1} aria-hidden="true" autoComplete="off" />

          <label htmlFor="name">Name *</label>
          <input id="name" required autoComplete="name" />

          <label htmlFor="email">Email *</label>
          <input id="email" type="email" required autoComplete="email" />

          <label htmlFor="subject">Subject *</label>
          <select id="subject" required defaultValue="">
            <option value="" disabled>
              Select a topic
            </option>
            <option>List my business</option>
            <option>General inquiry</option>
            <option>Partnership opportunity</option>
            <option>Technical support</option>
            <option>Billing question</option>
            <option>Other</option>
          </select>

          <label htmlFor="message">Message *</label>
          <textarea id="message" required rows={6} />

          <button type="submit" className="btn-tl">
            Send Message
          </button>

          {sent && (
            <p
              style={{
                marginTop: 16,
                background: 'var(--teal-soft)',
                color: 'var(--teal)',
                borderRadius: 10,
                padding: '12px 14px',
                fontSize: 14,
                fontWeight: 600,
              }}
            >
              Thanks — your message is on the way. We'll be in touch within 1–2 business days.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
