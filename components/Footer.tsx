import Link from 'next/link';
import Logo from './Logo';
import { CATEGORIES } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="site">
      <div className="fin">
        <div className="fblk">
          <h2>NextCanna Connect</h2>
          <p style={{ font: '400 14px/1.7 var(--inter)', color: 'var(--gray-7)', margin: '0 0 20px', maxWidth: 720 }}>
            NextCanna Connect is the commercial backbone of the cannabis industry. We unify every critical component of
            the value chain from funding and licensing to cultivation, manufacturing, and retail into a single,
            institutional-grade platform. By connecting operators with vetted partners across legal, banking, accounting,
            and advisory services, we enable seamless execution, faster scaling, and consistent performance across state
            markets.
          </p>
          <div className="fgrid">
            <div>
              <h4>Platform</h4>
              <Link href="/directory">Directory</Link>
              <Link href="/rfp-board">RFP Board</Link>
              <Link href="/pricing">Pricing</Link>
              <Link href="/blog">Blog</Link>
              <Link href="/list-your-business">Sign Up</Link>
            </div>
            <div>
              <h4>Company</h4>
              <Link href="/about">About</Link>
              <Link href="/contact">Contact</Link>
            </div>
            <div>
              <h4>Legal</h4>
              <Link href="/privacy">Privacy Policy</Link>
              <Link href="/terms">Terms &amp; Conditions</Link>
              <Link href="/disclaimer">Disclaimer</Link>
              <Link href="/cookie-policy">Cookie Policy</Link>
            </div>
            <div>
              <h4>Resources</h4>
              <Link href="/blog">Industry Insights</Link>
              <Link href="/rfp-board">Active RFPs</Link>
              <Link href="/pricing">Member Benefits</Link>
            </div>
            <div>
              <h4>Get Started</h4>
              <Link href="/list-your-business">List Your Business</Link>
              <Link href="/pricing">Compare Plans</Link>
              <Link href="/contact">Talk to Us</Link>
            </div>
          </div>
        </div>
        <div className="fblk">
          <h2>Categories</h2>
          <div className="fgrid">
            {Array.from({ length: 4 }).map((_, col) => (
              <div key={col}>
                {CATEGORIES.slice(col * 3, col * 3 + 3).map((c) => (
                  <Link key={c.slug} href={`/directory/${c.slug}`}>
                    {c.name}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="fbot">
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <Logo />
            <span>© 2026 NextCanna Connect. All Rights Reserved.</span>
          </div>
          <nav>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms &amp; Conditions</Link>
            <Link href="/disclaimer">Disclaimer</Link>
            <Link href="/cookie-policy">Cookie Policy</Link>
          </nav>
        </div>
        <p className="fdis">
          For licensed cannabis operators and verified ancillary businesses. Listings are compiled from public records
          and member submissions, and may change; confirm details directly before contracting. Cannabis remains federally
          illegal outside state-legal programs — all transactions occur subject to applicable state law.
        </p>
      </div>
    </footer>
  );
}
