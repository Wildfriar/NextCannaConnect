import Image from 'next/image';
import { IconCategory } from './Icons';
import type { Listing } from '@/lib/data';
import { hash, LISTING_PHOTOS } from '@/lib/data';

export default function ListingCard({ listing }: { listing: Listing }) {
  const photo = LISTING_PHOTOS[hash(listing.name) % LISTING_PHOTOS.length];

  return (
    <a className="acard" href="#">
      <div className="im">
        <Image
          src={photo}
          alt={`${listing.name} — ${listing.category ?? 'cannabis industry'} listing`}
          fill
          sizes="(max-width: 760px) 50vw, (max-width: 1100px) 33vw, 25vw"
          style={{ objectFit: 'cover' }}
          loading="lazy"
        />
        {listing.tag === 'Select' ? (
          <span className="pill-select">Select</span>
        ) : (
          <span className="pill-feat">Featured</span>
        )}
      </div>
      <div className="bd">
        <h3>{listing.name}</h3>
        {listing.category && (
          <div className="meta">
            <IconCategory />
            <span>{listing.category}</span>
          </div>
        )}
        <span className="view">
          View Profile
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      </div>
    </a>
  );
}
