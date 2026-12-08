import Image from 'next/image';
import Link from 'next/link';
import { IconCategory } from './Icons';
import type { Listing } from '@/lib/data';
import { hash, initials, LISTING_IMAGES } from '@/lib/data';
import { hasProfilePage, vendorByName, type Vendor } from '@/lib/vendors';

// Brand-safe gradient palettes for listings without a real brand photo on file.
const GRADS = [
  'linear-gradient(135deg, #e7efef 0%, #cfdfe0 100%)',
  'linear-gradient(135deg, #e9efe4 0%, #cfdac3 100%)',
  'linear-gradient(135deg, #ecebe3 0%, #d6d2c0 100%)',
  'linear-gradient(135deg, #e6eef2 0%, #c6d3dd 100%)',
  'linear-gradient(135deg, #f0eadd 0%, #dccda5 100%)',
];
const TEXTCOLORS = ['#003320', '#196774', '#333121', '#023E73', '#8a6c1f'];

type Props = {
  listing?: Listing;
  vendor?: Vendor;
  categoryName?: string;
};

export default function ListingCard({ listing, vendor: vendorProp, categoryName }: Props) {
  const name = vendorProp?.name ?? listing?.name ?? '';
  const vendor = vendorProp ?? vendorByName(name);
  const canLink = vendor ? hasProfilePage(vendor) : false;
  const href = vendor && canLink ? `/vendor/${vendor.slug}` : null;

  // Pick image source. Prefer a logo (fits contained), fall back to banner/photo (cover).
  let photo: string | undefined;
  let isLogo = false;
  if (vendor?.logoUrl) {
    photo = vendor.logoUrl;
    isLogo = true;
  } else if (vendor?.bannerImageUrl) {
    photo = vendor.bannerImageUrl;
    // Many of the live "banner" URLs are in fact logos stored on ganjapreneur.com or
    // a brand's own site. Treat PNGs as logos (they usually have transparency).
    isLogo = /\.png($|\?)/i.test(photo) || /logo|mark|icon/i.test(photo);
  } else if (LISTING_IMAGES[name]) {
    photo = LISTING_IMAGES[name];
    isLogo = /\.png($|\?)/i.test(photo) || /logo|mark|icon/i.test(photo);
  }

  const tier = vendor?.tier ?? (listing?.tag === 'Select' ? 'select' : 'free');
  const tierLabel = tier === 'elite' ? 'Verified Pro' : tier === 'select' ? 'Select' : null;

  const h = hash(name);
  const g = h % GRADS.length;
  const letters = (vendor?.logoPlaceholder || initials(name)).slice(0, 2);
  const displayCategory = categoryName ?? listing?.category;

  const Inner = (
    <>
      <div className="im">
        {photo ? (
          <Image
            src={photo}
            alt={name}
            fill
            sizes="(max-width: 760px) 50vw, (max-width: 1100px) 33vw, 25vw"
            style={{ objectFit: isLogo ? 'contain' : 'cover' }}
            loading="lazy"
          />
        ) : (
          <div
            className="initials"
            style={{ background: vendor?.logoColor || GRADS[g], color: vendor?.logoColor ? '#fff' : TEXTCOLORS[g] }}
            aria-hidden
          >
            {letters}
          </div>
        )}
        {tierLabel === 'Verified Pro' ? (
          <span className="pill-pro">Verified Pro</span>
        ) : tierLabel === 'Select' ? (
          <span className="pill-select">Select</span>
        ) : null}
      </div>
      <div className="bd">
        <h3>{name}</h3>
        {displayCategory && (
          <div className="meta">
            <IconCategory />
            <span>{displayCategory}</span>
          </div>
        )}
        {canLink ? (
          <span className="view">
            View Profile
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        ) : (
          <span className="view muted">Basic listing</span>
        )}
      </div>
    </>
  );

  if (href) {
    return (
      <Link className="acard" href={href}>
        {Inner}
      </Link>
    );
  }
  return <div className="acard no-link">{Inner}</div>;
}
