import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { IconArrow } from '@/components/Icons';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'About Us | NextCanna Connect',
  description:
    'Built from the inside out. NextCanna Connect was born from firsthand experience navigating a fragmented, relationship-driven industry.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <div className="page">
      <p className="kick">Our Story</p>
      <h1>
        Built from the
        <br />
        inside out.
      </h1>

      <div className="split right" style={{ marginTop: 36 }}>
        <div className="spim">
          <Image
            src="/mission.jpg"
            alt="Cannabis cultivation professional"
            fill
            sizes="(max-width: 980px) 100vw, 60vw"
            style={{ objectFit: 'cover' }}
          />
        </div>
        <div className="pn" style={{ background: 'var(--teal)', width: 460 }}>
          <p className="m-eyebrow" style={{ color: 'rgba(255,255,255,0.75)', margin: '0 0 10px' }}>
            The Founder's Perspective
          </p>
          <h2>The hardest part wasn't the <em>regulations</em>.</h2>
          <p>
            Building the NextCanna Connect brand has been one of the most <strong>rewarding and frustrating experiences</strong>{' '}
            I've had. Not because the opportunity isn't there — it absolutely is. But because the cannabis industry still
            runs on fragmented systems, closed networks, and relationships you're expected to already have. It's not
            very transparent, and it's definitely not built for scale.
          </p>
        </div>
      </div>

      <p>
        I felt that firsthand. The hardest part wasn't just navigating regulations — it was figuring out{' '}
        <strong>who I could trust</strong>, how to move quickly, and how to actually build something real when so much
        of the information is scattered or guarded.
      </p>
      <p>
        To build it, I pulled together a team of people I trust: cannabis insiders who know how this industry really
        works, along with close friends and business partners from outside the industry who bring a{' '}
        <strong>different level of discipline and perspective</strong>. That combination has been everything.
      </p>
      <blockquote
        style={{
          margin: '24px 0',
          padding: '18px 24px',
          borderLeft: '3px solid var(--gold)',
          background: '#faf6ea',
          color: 'var(--ink)',
          fontStyle: 'italic',
          fontSize: 17,
          lineHeight: 1.6,
        }}
      >
        NextCanna Connect came out of that experience. It's the platform I wish I had when I started — a place where
        credible operators can actually find each other, where trust isn't a guessing game, and where doing business
        doesn't feel harder than it should be.
      </blockquote>

      <div style={{ background: 'var(--teal-soft)', borderRadius: 24, padding: 48, margin: '48px 0 32px' }}>
        <p className="kick" style={{ margin: '0 0 12px' }}>
          Our Commitment
        </p>
        <h2 style={{ fontFamily: 'var(--cal)', fontSize: 'clamp(32px, 3.4vw, 44px)', lineHeight: 1.05, margin: '0 0 20px' }}>
          Credible.
          <br />
          Transparent.
          <br />
          Useful.
        </h2>
        <p style={{ maxWidth: 680, color: 'var(--gray-7)', fontSize: 17 }}>
          We built NextCanna Connect to solve a problem we ran into ourselves.
        </p>
        <p style={{ maxWidth: 680, color: 'var(--gray-7)', fontSize: 17 }}>
          Our commitment is simple:{' '}
          <strong style={{ color: 'var(--ink)' }}>
            keep this platform credible, transparent, and useful.
          </strong>{' '}
          We focus on real operators, accurate information, and connections that actually matter.
        </p>
        <p style={{ maxWidth: 680, color: 'var(--gray-7)', fontSize: 17, margin: 0 }}>
          We're not trying to be the biggest directory. We're building{' '}
          <strong style={{ color: 'var(--ink)' }}>the one people trust</strong> to do business.
        </p>
      </div>

      <div className="pillars">
        <div className="pillar">
          <div className="n">01</div>
          <h3>Real Operators</h3>
          <p>Every Verified listing on this platform represents a legitimate business. We verify so you don't have to guess.</p>
        </div>
        <div className="pillar">
          <div className="n">02</div>
          <h3>Accurate Information</h3>
          <p>
            We maintain clean, up-to-date data. No noise. No stale profiles. No guesswork about who's still in business.
          </p>
        </div>
        <div className="pillar">
          <div className="n">03</div>
          <h3>Connections That Matter</h3>
          <p>
            We're not optimizing for scale — we're optimizing for trust. Every connection should move your business
            forward.
          </p>
        </div>
      </div>

      <div className="cta-band">
        <h2>
          Ready to do business
          <br />
          the right way?
        </h2>
        <p>Join a network built on trust, transparency, and real operators.</p>
        <div className="row-cta">
          <Link href="/signup" className="btn-tl">
            List Your Business <IconArrow width={16} height={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
