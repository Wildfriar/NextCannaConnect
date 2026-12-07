import Image from 'next/image';
import Link from 'next/link';
import { IconCategory, IconMapPin } from './Icons';
import type { Listing } from '@/lib/data';
import { hash, initials } from '@/lib/data';

const GRADS = [
  'linear-gradient(135deg, #e7efef 0%, #cfdfe0 100%)',
  'linear-gradient(135deg, #e9efe4 0%, #cfdac3 100%)',
  'linear-gradient(135deg, #ecebe3 0%, #d6d2c0 100%)',
  'linear-gradient(135deg, #e6eef2 0%, #c6d3dd 100%)',
  'linear-gradient(135deg, #f0eadd 0%, #dccda5 100%)',
];
const TEXTCOLORS = ['#003320', '#196774', '#333121', '#023E73', '#8a6c1f'];

export default function ListingCard({ listing }: { listing: Listing }) {
  const h = hash(listing.name);
  const g = h % GRADS.length;
  const href = `/directory/${listing.slug}`;
  const pill =
    listing.tag === 'Verified Pro' ? 'pill-verified' : listing.tag === 'Select' ? 'pill-select' : 'pill-feat';

  return (
    <Link className="acard" href={href}>
      <div className="im">
        {listing.photo ? (
          <Image
            src={listing.photo}
            alt={`${listing.name} — ${listing.category ?? 'cannabis industry listing'}`}
            fill
            sizes="(max-width: 760px) 80vw, 300px"
            style={{ objectFit: 'cover' }}
            loading="lazy"
          />
        ) : (
          <div
            className="initials"
            style={{ background: GRADS[g], color: TEXTCOLORS[g] }}
            aria-hidden
          >
            {initials(listing.name)}
          </div>
        )}
        <span className={pill}>{listing.tag}</span>
      </div>
      <div className="bd">
        <h3>{listing.name}</h3>
        {listing.category && (
          <div className="meta">
            <IconCategory />
            <span>{listing.category}</span>
          </div>
        )}
        {listing.city && listing.state && (
          <div className="meta">
            <IconMapPin width={13} height={13} />
            <span>{listing.city}, {listing.state}</span>
          </div>
        )}
        <span className="view">
          View Profile
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      </div>
    </Link>
  );
}
