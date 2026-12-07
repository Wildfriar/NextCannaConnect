import { IconCategory } from './Icons';
import type { Listing } from '@/lib/data';
import { hash, initials } from '@/lib/data';

// Brand-safe gradient palettes for the listing cards, picked deterministically by hash.
// The site does not host real photos of each operator, so cards show their initials in
// a branded tile until the operator supplies their own imagery.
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
  const letters = initials(listing.name);

  return (
    <a className="acard" href="#">
      <div className="im">
        <div
          className="initials"
          style={{ background: GRADS[g], color: TEXTCOLORS[g] }}
          aria-hidden
        >
          {letters}
        </div>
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
