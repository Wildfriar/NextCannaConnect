import Image from 'next/image';
import Link from 'next/link';
import HomeSearch from '@/components/HomeSearch';
import CarouselRow from '@/components/CarouselRow';
import ListingCard from '@/components/ListingCard';
import CategoryTile from '@/components/CategoryTile';
import TrustBar from '@/components/TrustBar';
import LogoWall from '@/components/LogoWall';
import Testimonials from '@/components/Testimonials';
import { IconArrow, IconInfinity } from '@/components/Icons';
import { FEATURED_LISTINGS, CATEGORIES } from '@/lib/data';

export default function HomePage() {
  return (
    <>
      <div className="hero-surface">
        <div className="wrap">
          <section className="hero">
            <p className="kicker">Where Cannabis Operators Connect</p>
            <h1>
              Cultivated Partners.
              <span className="accent">Built for Growth.</span>
            </h1>
            <p className="lede">Connect with the right partners to grow your cannabis business.</p>
            <HomeSearch />
            <TrustBar />
          </section>
        </div>
      </div>
      <div className="wrap">
        <LogoWall />

        <CarouselRow
          title="Featured Select Listings"
          subtitle="Select partners currently active in the marketplace."
          ads
          seeAllHref="/categories"
          seeAllLabel="See All"
        >
          {FEATURED_LISTINGS.map((l) => (
            <ListingCard key={l.name} listing={l} />
          ))}
        </CarouselRow>

        <section className="sec">
          <div className="shead">
            <div>
              <h2>Our Marketplace</h2>
              <p className="sub">
                Browse the marketplace through our specialized product and operational classifications. Expertly curated
                for rapid sourcing.
              </p>
            </div>
            <Link href="/categories" className="seeall">
              View All Categories
            </Link>
          </div>
          <div className="cgrid">
            {CATEGORIES.map((c) => (
              <CategoryTile key={c.slug} category={c} />
            ))}
          </div>
        </section>

        <Testimonials />

        <section className="mission">
          <div>
            <p className="m-eyebrow">
              <IconInfinity width={16} height={16} /> Established Excellence
            </p>
            <h2>
              The Mission Behind
              <br />
              NextCanna Connect
            </h2>
            <p className="ms">
              To eliminate fragmentation in the cannabis industry and enable a more connected, transparent, and
              efficient marketplace for all participants.
            </p>
            <Link href="/about" className="learn">
              Learn more about our mission <IconArrow width={14} height={14} />
            </Link>
          </div>
          <div className="quote-card">
            <div className="qm">&ldquo;</div>
            <p className="q">
              The first platform that mirrors the professionalism of traditional finance in the cannabis space.
            </p>
            <div className="at">— Executive Member</div>
          </div>
        </section>

        <div className="split right">
          <div className="spim">
            <Image
              src="https://images.unsplash.com/photo-1664575602554-2087b04935a5?auto=format&fit=crop&w=1600&q=70"
              alt="Cannabis operators working together in a professional meeting"
              fill
              sizes="(max-width: 980px) 100vw, 60vw"
              style={{ objectFit: 'cover' }}
            />
          </div>
          <div className="pn" style={{ background: 'var(--navy)' }}>
            <h2>
              Run a cannabis business?
              <br />
              Get listed in minutes.
            </h2>
            <p>
              <b>Free, comprehensive directory listings</b> for licensed cannabis operators and verified ancillary
              businesses — complemented by premium tiers designed to accelerate buyer acquisition and marketplace
              growth.
            </p>
            <Link href="/list-your-business" className="btn-white">
              Claim Your FREE Listing
            </Link>
          </div>
        </div>

        <div className="split">
          <div className="spim">
            <Image
              src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1600&q=70"
              alt="Cannabis market data and RFP board for licensed buyers"
              fill
              sizes="(max-width: 980px) 100vw, 60vw"
              style={{ objectFit: 'cover' }}
            />
          </div>
          <div className="pn" style={{ background: 'var(--teal)' }}>
            <h2>
              Active buyer demand.
              <br />
              On the RFP Board.
            </h2>
            <p>
              Browse open Requests for Proposals from buyers across the cannabis industry. Available to Select and
              Verified Pro members — respond within your category and win more business.
            </p>
            <Link href="/rfp-board" className="btn-white">
              Explore the RFP Board
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
