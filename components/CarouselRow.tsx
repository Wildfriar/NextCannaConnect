'use client';

import { useRef } from 'react';
import type { ReactNode } from 'react';

type Props = {
  title: string;
  subtitle?: string;
  ads?: boolean;
  seeAllHref?: string;
  seeAllLabel?: string;
  children: ReactNode;
};

export default function CarouselRow({ title, subtitle, ads, seeAllHref, seeAllLabel, children }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' });
  };
  return (
    <section className="sec">
      <div className="shead">
        <div>
          <h2>{title}</h2>
          {subtitle && <p className="sub">{subtitle}</p>}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          {ads && (
            <span className="ads">
              Ads{' '}
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <circle cx="12" cy="12" r="9" />
                <path d="M12 11v6M12 7.5v.5" />
              </svg>
            </span>
          )}
          {seeAllHref && (
            <a className="seeall" href={seeAllHref}>
              {seeAllLabel ?? 'See All'}
            </a>
          )}
          <div className="carr">
            <button type="button" aria-label="Previous" onClick={() => scroll(-1)}>
              ‹
            </button>
            <button type="button" aria-label="Next" onClick={() => scroll(1)}>
              ›
            </button>
          </div>
        </div>
      </div>
      <div className="row" ref={ref}>
        {children}
      </div>
    </section>
  );
}
