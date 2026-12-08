'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import Logo from './Logo';
import { CATEGORIES } from '@/lib/data';

const Chev = () => (
  <svg viewBox="0 0 12 12" aria-hidden="true">
    <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header className={`top${scrolled ? ' scrolled' : ''}`}>
        <div className="wrap hbar">
          <Logo />
          <nav className="main" aria-label="Main">
            <div className="nv">
              <Link href="/directory">
                Directory <Chev />
              </Link>
              <div className="dd" style={{ minWidth: 280 }}>
                <Link href="/directory">All categories</Link>
                {CATEGORIES.map((c) => (
                  <Link key={c.slug} href={`/directory/${c.slug}`}>
                    {c.name}
                  </Link>
                ))}
              </div>
            </div>
            <div className="nv">
              <Link href="/rfp-board">RFP Board</Link>
            </div>
            <div className="nv">
              <Link href="/pricing">Pricing</Link>
            </div>
            <div className="nv">
              <Link href="/blog">Blog</Link>
            </div>
            <div className="nv">
              <Link href="/about">About</Link>
            </div>
            <div className="nv">
              <Link href="/contact">Contact</Link>
            </div>
          </nav>
          <div className="hcta">
            <Link href="/signin" className="btn-ghost">
              Sign In
            </Link>
            <Link href="/list-your-business" className="btn-tl">
              List Your Business
            </Link>
          </div>
          <button
            type="button"
            className="burger"
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#333121" strokeWidth="2">
              {open ? (
                <path d="M6 6l12 12M6 18L18 6" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </header>
      <div className={`mnav${open ? ' on' : ''}`} aria-hidden={!open}>
        <Link href="/directory" onClick={() => setOpen(false)}>Directory</Link>
        <Link href="/rfp-board" onClick={() => setOpen(false)}>RFP Board</Link>
        <Link href="/pricing" onClick={() => setOpen(false)}>Pricing</Link>
        <Link href="/blog" onClick={() => setOpen(false)}>Blog</Link>
        <Link href="/about" onClick={() => setOpen(false)}>About</Link>
        <Link href="/contact" onClick={() => setOpen(false)}>Contact</Link>
        <div className="mcta">
          <Link href="/signin" className="btn-ot" onClick={() => setOpen(false)} style={{ flex: 1, textAlign: 'center' }}>
            Sign In
          </Link>
          <Link href="/list-your-business" className="btn-tl" onClick={() => setOpen(false)} style={{ flex: 1, justifyContent: 'center' }}>
            List Your Business
          </Link>
        </div>
      </div>
    </>
  );
}
