'use client';

import { useState } from 'react';
import { CATEGORIES, STATES } from '@/lib/data';
import { IconCategory, IconMapPin, IconChev, IconSearch } from './Icons';

export default function HomeSearch() {
  const [cat, setCat] = useState('');
  const [state, setState] = useState('');
  const active = cat || state;

  return (
    <form
      className="fbox"
      onSubmit={(e) => {
        e.preventDefault();
        const params = new URLSearchParams();
        if (cat) params.set('category', cat);
        if (state) params.set('state', state);
        window.location.href = `/categories${params.toString() ? '?' + params.toString() : ''}`;
      }}
    >
      <label className="sel">
        <IconCategory className="ic" />
        <select aria-label="Service category" value={cat} onChange={(e) => setCat(e.target.value)}>
          <option value="">Select Service</option>
          {CATEGORIES.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
        <IconChev className="ch" />
      </label>

      <label className="sel">
        <IconMapPin className="ic" />
        <select aria-label="State" value={state} onChange={(e) => setState(e.target.value)}>
          {STATES.map((s) => (
            <option key={s} value={s === 'All States' ? '' : s}>
              {s}
            </option>
          ))}
        </select>
        <IconChev className="ch" />
      </label>

      <button type="submit" className="btn-gold" style={{ opacity: active ? 1 : 0.65 }}>
        <IconSearch width={18} height={18} />
        Browse
      </button>
    </form>
  );
}
