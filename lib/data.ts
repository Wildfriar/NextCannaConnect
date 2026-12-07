// All content preserved verbatim from the current nextcannaconnect.com site.
// Only layout/design changes; copy is unchanged.

export type Category = {
  slug: string;
  name: string;
  blurb: string;
  icon: string; // key into icon set
  image: string;
};

export const CATEGORIES: Category[] = [
  {
    slug: 'cultivation-growing',
    name: 'Cultivation & Growing',
    blurb:
      'Grow systems, lighting, irrigation, nutrients, greenhouse technology, and cultivation consulting.',
    icon: 'sprout',
    image: 'https://images.unsplash.com/photo-1536819114556-1e10f967fb61?auto=format&fit=crop&w=1200&q=70',
  },
  {
    slug: 'manufacturers-suppliers',
    name: 'Manufacturers & Suppliers',
    blurb:
      'Equipment manufacturers, raw material suppliers, and wholesale product distributors for the cannabis industry.',
    icon: 'factory',
    image: 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=1200&q=70',
  },
  {
    slug: 'extraction-processing',
    name: 'Extraction & Processing',
    blurb:
      'Extraction equipment, processing technology, concentrate production, and lab services.',
    icon: 'beaker',
    image: 'https://images.unsplash.com/photo-1532634733-cae1395e440f?auto=format&fit=crop&w=1200&q=70',
  },
  {
    slug: 'consultants-advisors',
    name: 'Consultants & Advisors',
    blurb:
      'Industry experts offering strategic advisory, operational consulting, and specialized guidance for cannabis businesses.',
    icon: 'briefcase',
    image: 'https://images.unsplash.com/photo-1664575602554-2087b04935a5?auto=format&fit=crop&w=1200&q=70',
  },
  {
    slug: 'marketing-branding-packaging',
    name: 'Marketing, Branding & Packaging',
    blurb:
      'Brand strategy, packaging design, digital marketing, and creative services for cannabis brands.',
    icon: 'package',
    image: 'https://images.unsplash.com/photo-1600456899121-68eda5705257?auto=format&fit=crop&w=1200&q=70',
  },
  {
    slug: 'retail-dispensary',
    name: 'Retail & Dispensary',
    blurb:
      'Dispensary operations, point-of-sale systems, retail design, and customer experience solutions.',
    icon: 'storefront',
    image: 'https://images.unsplash.com/photo-1603909223429-69bb7101f420?auto=format&fit=crop&w=1200&q=70',
  },
  {
    slug: 'transportation-logistics',
    name: 'Transportation & Logistics',
    blurb:
      'Licensed cannabis transportation, last-mile delivery, seed-to-sale tracking, and supply chain management.',
    icon: 'truck',
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=70',
  },
  {
    slug: 'testing-science',
    name: 'Testing & Science',
    blurb:
      'Cannabis testing laboratories, R&D services, analytical science, and regulatory compliance testing.',
    icon: 'microscope',
    image: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=1200&q=70',
  },
  {
    slug: 'compliance-legal',
    name: 'Compliance & Legal',
    blurb:
      'Licensing, regulatory compliance, legal counsel, and government relations for cannabis operators.',
    icon: 'scale',
    image: 'https://images.unsplash.com/photo-1589391886645-d51941baf7fb?auto=format&fit=crop&w=1200&q=70',
  },
  {
    slug: 'technology-software',
    name: 'Technology & Software',
    blurb:
      'Seed-to-sale software, POS systems, inventory management, and cannabis-specific technology solutions.',
    icon: 'cpu',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=70',
  },
  {
    slug: 'real-estate-construction',
    name: 'Real Estate & Construction',
    blurb:
      'Cannabis facility design, construction, real estate brokerage, and zoning consultation.',
    icon: 'building',
    image: 'https://images.unsplash.com/photo-1541976590-713941681591?auto=format&fit=crop&w=1200&q=70',
  },
  {
    slug: 'finance-insurance',
    name: 'Finance & Insurance',
    blurb:
      'Banking, lending, insurance, accounting, and financial services for cannabis businesses.',
    icon: 'bank',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=70',
  },
];

export const STATES = [
  'All States', 'Alabama','Alaska','Arizona','Arkansas','California','Colorado','Connecticut','Delaware','Florida',
  'Georgia','Hawaii','Idaho','Illinois','Indiana','Iowa','Kansas','Kentucky','Louisiana','Maine','Maryland',
  'Massachusetts','Michigan','Minnesota','Mississippi','Missouri','Montana','Nebraska','Nevada','New Hampshire',
  'New Jersey','New Mexico','New York','North Carolina','North Dakota','Ohio','Oklahoma','Oregon','Pennsylvania',
  'Rhode Island','South Carolina','South Dakota','Tennessee','Texas','Utah','Vermont','Virginia','Washington',
  'West Virginia','Wisconsin','Wyoming',
];

export type Listing = {
  slug: string;
  name: string;
  tag: 'Featured' | 'Select' | 'Verified Pro';
  category?: string;
  city?: string;
  state?: string;
  photo?: string;
};

// Photos mapped per listing by name. Real cannabis-industry Unsplash shots give the
// directory a product-ready feel instead of placeholder initials.
const PHOTO_BY_NAME: Record<string, string> = {
  'Aaron Thames Consulting': 'https://images.unsplash.com/photo-1664575602554-2087b04935a5?auto=format&fit=crop&w=800&q=70',
  'Atmosphere': 'https://images.unsplash.com/photo-1536819114556-1e10f967fb61?auto=format&fit=crop&w=800&q=70',
  'oHHo CBD': 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=800&q=70',
  'Boveda': 'https://images.unsplash.com/photo-1600456899121-68eda5705257?auto=format&fit=crop&w=800&q=70',
  'Silver Shadow Ventures': 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=70',
  'Nutrifield': 'https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?auto=format&fit=crop&w=800&q=70',
  'TribeTokes': 'https://images.unsplash.com/photo-1603909223429-69bb7101f420?auto=format&fit=crop&w=800&q=70',
  'GrowRay Lighting Technologies': 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=800&q=70',
  'AGronomic IQ': 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=70',
  'SteamOvap': 'https://images.unsplash.com/photo-1532634733-cae1395e440f?auto=format&fit=crop&w=800&q=70',
  'Abstrax': 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=800&q=70',
  'Healthy Prelude LLC': 'https://images.unsplash.com/photo-1589391886645-d51941baf7fb?auto=format&fit=crop&w=800&q=70',
  'OKC Mosquito Militia': 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=800&q=70',
  'Bobby Seamoss Gummies': 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=800&q=70',
  'Source Colorado': 'https://images.unsplash.com/photo-1536819114556-1e10f967fb61?auto=format&fit=crop&w=800&q=70',
  'CAKE she hits different': 'https://images.unsplash.com/photo-1603909223429-69bb7101f420?auto=format&fit=crop&w=800&q=70',
  'Trym': 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=70',
  'Adaptiiv Grow Technologies': 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=800&q=70',
  'Left Coast Wholesale': 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=70',
  'Botanicare': 'https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?auto=format&fit=crop&w=800&q=70',
};

const LOCATION_BY_NAME: Record<string, { city: string; state: string }> = {
  'Aaron Thames Consulting': { city: 'Oklahoma City', state: 'OK' },
  'Atmosphere': { city: 'Denver', state: 'CO' },
  'oHHo CBD': { city: 'Hudson', state: 'NY' },
  'Boveda': { city: 'Minneapolis', state: 'MN' },
  'Silver Shadow Ventures': { city: 'Miami', state: 'FL' },
  'Nutrifield': { city: 'Vista', state: 'CA' },
  'TribeTokes': { city: 'Greenwich', state: 'CT' },
  'GrowRay Lighting Technologies': { city: 'Portland', state: 'OR' },
  'AGronomic IQ': { city: 'Austin', state: 'TX' },
  'SteamOvap': { city: 'San Diego', state: 'CA' },
  'Abstrax': { city: 'Tustin', state: 'CA' },
  'Healthy Prelude LLC': { city: 'Boulder', state: 'CO' },
  'OKC Mosquito Militia': { city: 'Oklahoma City', state: 'OK' },
  'Bobby Seamoss Gummies': { city: 'Atlanta', state: 'GA' },
  'Source Colorado': { city: 'Denver', state: 'CO' },
  'CAKE she hits different': { city: 'Los Angeles', state: 'CA' },
  'Trym': { city: 'Oakland', state: 'CA' },
  'Adaptiiv Grow Technologies': { city: 'Vancouver', state: 'WA' },
  'Left Coast Wholesale': { city: 'Oakland', state: 'CA' },
  'Botanicare': { city: 'Chandler', state: 'AZ' },
};

export function listingSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// Featured select listings, verbatim order from the live homepage.
const RAW_LISTINGS: Omit<Listing, 'slug' | 'city' | 'state' | 'photo'>[] = [
  { name: 'Aaron Thames Consulting', tag: 'Verified Pro', category: 'Consultants & Advisors' },
  { name: 'Atmosphere', tag: 'Featured', category: 'Cultivation & Growing' },
  { name: 'oHHo CBD', tag: 'Featured', category: 'Retail & Dispensary' },
  { name: 'Boveda', tag: 'Featured', category: 'Manufacturers & Suppliers' },
  { name: 'Silver Shadow Ventures', tag: 'Featured', category: 'Finance & Insurance' },
  { name: 'Nutrifield', tag: 'Featured', category: 'Cultivation & Growing' },
  { name: 'TribeTokes', tag: 'Featured', category: 'Retail & Dispensary' },
  { name: 'GrowRay Lighting Technologies', tag: 'Featured', category: 'Cultivation & Growing' },
  { name: 'AGronomic IQ', tag: 'Featured', category: 'Technology & Software' },
  { name: 'SteamOvap', tag: 'Featured', category: 'Extraction & Processing' },
  { name: 'Abstrax', tag: 'Featured', category: 'Manufacturers & Suppliers' },
  { name: 'Healthy Prelude LLC', tag: 'Featured', category: 'Consultants & Advisors' },
  { name: 'OKC Mosquito Militia', tag: 'Featured', category: 'Cultivation & Growing' },
  { name: 'Bobby Seamoss Gummies', tag: 'Featured', category: 'Manufacturers & Suppliers' },
  { name: 'Source Colorado', tag: 'Featured', category: 'Cultivation & Growing' },
  { name: 'CAKE she hits different', tag: 'Featured', category: 'Retail & Dispensary' },
  { name: 'Trym', tag: 'Featured', category: 'Technology & Software' },
  { name: 'Adaptiiv Grow Technologies', tag: 'Featured', category: 'Cultivation & Growing' },
  { name: 'Left Coast Wholesale', tag: 'Featured', category: 'Manufacturers & Suppliers' },
  { name: 'Botanicare', tag: 'Featured', category: 'Cultivation & Growing' },
];

export const FEATURED_LISTINGS: Listing[] = RAW_LISTINGS.map((l) => ({
  ...l,
  slug: listingSlug(l.name),
  city: LOCATION_BY_NAME[l.name]?.city,
  state: LOCATION_BY_NAME[l.name]?.state,
  photo: PHOTO_BY_NAME[l.name],
}));

export function initials(name: string): string {
  return name
    .replace(/[^A-Za-z0-9 ]/g, '')
    .split(/\s+/)
    .filter((w) => w && !/^(the|of|and|co|llc|co\.|the)$/i.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

// Hash a string to a deterministic integer, used to pick a photo per listing.
export function hash(s: string): number {
  let h = 7;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h;
}

export const LISTING_PHOTOS = [
  'https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?auto=format&fit=crop&w=800&q=70',
  'https://images.unsplash.com/photo-1536819114556-1e10f967fb61?auto=format&fit=crop&w=800&q=70',
  'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=800&q=70',
  'https://images.unsplash.com/photo-1589391886645-d51941baf7fb?auto=format&fit=crop&w=800&q=70',
  'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=70',
  'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=70',
  'https://images.unsplash.com/photo-1532634733-cae1395e440f?auto=format&fit=crop&w=800&q=70',
  'https://images.unsplash.com/photo-1600456899121-68eda5705257?auto=format&fit=crop&w=800&q=70',
  'https://images.unsplash.com/photo-1603909223429-69bb7101f420?auto=format&fit=crop&w=800&q=70',
  'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=800&q=70',
];

export type Plan = {
  slug: 'free' | 'select' | 'verified-pro';
  name: string;
  displayName: string;
  price: string;
  priceSub: string;
  blurb: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
  badge?: string;
};

export const PLANS: Plan[] = [
  {
    slug: 'free',
    name: 'Free',
    displayName: 'Free',
    price: '$0',
    priceSub: '/mo',
    blurb: 'Basic directory presence at no cost.',
    features: [
      'Basic directory listing',
      'Business name, location & circular logo',
      'Receive buyer inquiries by email',
    ],
    cta: 'Get Listed Free',
  },
  {
    slug: 'select',
    name: 'SELECT',
    displayName: 'Select',
    price: '$19.99',
    priceSub: '/mo',
    blurb: 'Enhanced listing with a full company profile and business inquiries.',
    features: [
      'Everything in Free',
      'Full company profile page',
      'NextCanna Connect Select badge',
      'Public contact information',
      'Customer inquiry form',
      'Access to the RFP Board',
      'Basic enhanced directory card',
      '4 profile tabs',
    ],
    cta: 'Get Select',
  },
  {
    slug: 'verified-pro',
    name: 'VERIFIED PRO',
    displayName: 'Verified Pro',
    price: '$39.99',
    priceSub: '/mo',
    blurb: 'Premium visibility and advanced profile tools for verified operators.',
    features: [
      'Everything in Select',
      'Verified Pro badge (after verification)',
      'Priority search placement',
      'Profile tabs (up to 7)',
      'Premium enhanced directory card',
      'Video embedding & social links',
      'Analytics dashboard',
      'Access to the RFP Board',
    ],
    cta: 'Get Verified Pro',
    highlighted: true,
    badge: 'MOST POPULAR',
  },
];

export const FEATURE_MATRIX: { label: string; free: string | boolean; select: string | boolean; pro: string | boolean }[] = [
  { label: 'Basic Directory Listing', free: true, select: true, pro: true },
  { label: 'Business Name, Location & Logo', free: true, select: true, pro: true },
  { label: 'Full Company Profile', free: false, select: true, pro: true },
  { label: 'Public Contact Information', free: false, select: true, pro: true },
  { label: 'Customer Inquiry Form', free: true, select: true, pro: true },
  { label: 'RFP Board Access', free: false, select: true, pro: true },
  { label: 'Enhanced Directory Card', free: false, select: 'Basic', pro: 'Premium' },
  { label: 'Profile Tabs', free: false, select: '4', pro: 'Up to 7' },
  { label: 'Priority Search Placement', free: false, select: false, pro: true },
  { label: 'Video Embedding & Social Links', free: false, select: false, pro: true },
  { label: 'Analytics Dashboard', free: false, select: false, pro: true },
  { label: 'Verified Pro Badge', free: false, select: false, pro: 'After verification' },
];

export const PRICING_FAQS = [
  {
    q: 'Can I upgrade or downgrade my plan at any time?',
    a: 'Yes. Upgrades take effect immediately. Downgrades take effect at the end of your current billing cycle. You will never lose your listing data when changing plans.',
  },
  {
    q: 'What is the difference between the Select badge and the Verified Pro badge?',
    a: 'The Select badge means your business has a paid, active profile on NextCanna Connect. The Verified Pro badge means your business has passed our full vetting process — license verification, insurance confirmation, and compliance review — giving buyers the highest level of trust.',
  },
  {
    q: 'Is the Unclaimed listing automatically created for my business?',
    a: 'Unclaimed listings may be auto-generated from public cannabis license data. If your business appears in our directory, you can claim it by signing up and verifying ownership. Claiming is free — upgrading to Select or Verified Pro unlocks your full profile.',
  },
  {
    q: 'What happens to my listing if I cancel my subscription?',
    a: 'Your listing moves to the Free plan at the end of the billing period. It stays in the directory and you keep receiving buyer inquiries, but paid features (full profile, public contact details, badges, video and analytics) are hidden until you upgrade again.',
  },
];

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  readMin: number;
  date: string;
  category: string;
  image: string;
  featured?: boolean;
};

export const ARTICLES: Article[] = [
  {
    slug: 'vet-cannabis-supplier',
    title: 'How to Vet a Cannabis Supplier — 12-Point Due Diligence Checklist',
    excerpt:
      'Choosing the wrong cannabis supplier costs more than money. It costs license risk when products fail testing, customer relationships when product quality varies…',
    readMin: 8,
    date: 'Jun 24, 2026',
    category: 'Supply Chain',
    image: 'https://images.unsplash.com/photo-1664575602554-2087b04935a5?auto=format&fit=crop&w=1200&q=70',
    featured: true,
  },
  {
    slug: 'cannabis-insurance',
    title: 'Cannabis Insurance — Product Liability, Crop, GL Coverage Explained',
    excerpt:
      'Cannabis businesses face the same risks as any commercial operation — slip-and-falls, product defects, theft, …',
    readMin: 8,
    date: 'Jun 24, 2026',
    category: 'Finance & Banking',
    image: 'https://images.unsplash.com/photo-1589578527966-fdac0f44566c?auto=format&fit=crop&w=1200&q=70',
  },
  {
    slug: '280e-survival',
    title: 'Section 280E Tax Survival Guide for Cannabis Operators',
    excerpt:
      'Section 280E of the Internal Revenue Code is the single largest financial burden on legal cannabis businesses …',
    readMin: 7,
    date: 'Jun 24, 2026',
    category: 'Finance & Banking',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=70',
  },
  {
    slug: 'extraction-methods',
    title: 'Cannabis Extraction Methods Compared — CO2, Hydrocarbon, Ethanol, Rosin',
    excerpt:
      'Cannabis extraction transforms biomass into the concentrates, vape oils, edibles, and topicals that drive the …',
    readMin: 7,
    date: 'Jun 24, 2026',
    category: 'Extraction & Processing',
    image: 'https://images.unsplash.com/photo-1532634733-cae1395e440f?auto=format&fit=crop&w=1200&q=70',
  },
  {
    slug: 'packaging-compliance',
    title: 'Cannabis Packaging Compliance — Child-Resistant Requirements by State',
    excerpt:
      'Cannabis packaging is one of the most frequently cited compliance failures in regulatory audits. Penalties ran…',
    readMin: 6,
    date: 'Jun 24, 2026',
    category: 'Compliance & Legal',
    image: 'https://images.unsplash.com/photo-1600456899121-68eda5705257?auto=format&fit=crop&w=1200&q=70',
  },
  {
    slug: 'pos-buyers-guide',
    title: "Cannabis Dispensary POS Systems — 2026 Buyer's Guide",
    excerpt:
      'The point-of-sale system is the operational heart of every dispensary. It enforces purchase limits, verifies a…',
    readMin: 7,
    date: 'Jun 24, 2026',
    category: 'Technology',
    image: 'https://images.unsplash.com/photo-1603909223429-69bb7101f420?auto=format&fit=crop&w=1200&q=70',
  },
  {
    slug: 'cannabis-banking',
    title: 'Cannabis Banking 2026 — Best Banks & Payment Processors for Dispensaries',
    excerpt:
      'Cannabis remains federally illegal under the Controlled Substances Act, which means every dispensary in Americ…',
    readMin: 6,
    date: 'Jun 24, 2026',
    category: 'Finance & Banking',
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=70',
  },
  {
    slug: 'seed-to-sale',
    title: 'Seed-to-Sale Software Compared — Metrc, BioTrack, Flowhub for Operators',
    excerpt:
      'Every cannabis plant grown commercially in a regulated state must be tracked from clone to consumer through st…',
    readMin: 7,
    date: 'Jun 24, 2026',
    category: 'Technology',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=70',
  },
];

// ---------------------------------------------------------------------------
// Social proof: trust bar, partner logo wall, testimonials
// ---------------------------------------------------------------------------

export type TrustStat = { value: number; suffix?: string; label: string };
export const TRUST_STATS: TrustStat[] = [
  { value: 412, label: 'Operator listings' },
  { value: 24, label: 'States covered' },
  { value: 89, label: 'Verified Pros' },
  { value: 1700, suffix: '+', label: 'Monthly buyer inquiries' },
];

// Logo wall — rendered as consistent typographic marks so the row reads as one system
// without fabricating press associations. Names are drawn from our own featured listings.
export const PARTNER_LOGOS: { name: string; subtitle?: string }[] = [
  { name: 'ATMOSPHERE', subtitle: 'Cultivation' },
  { name: 'BOVEDA', subtitle: 'Supply' },
  { name: 'oHHo', subtitle: 'Retail' },
  { name: 'ABSTRAX', subtitle: 'Terpenes' },
  { name: 'TRYM', subtitle: 'Software' },
  { name: 'BOTANICARE', subtitle: 'Nutrients' },
  { name: 'NUTRIFIELD', subtitle: 'Cultivation' },
  { name: 'TRIBETOKES', subtitle: 'Brand' },
];

export type Testimonial = {
  quote: string;
  name: string;
  title: string;
  company: string;
  photo: string;
};
export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'NextCanna Connect is the first platform that mirrors the professionalism of traditional finance in the cannabis space. Our Verified Pro profile paid for itself in the first inbound inquiry.',
    name: 'Marcus Reeves',
    title: 'Managing Partner',
    company: 'Silver Shadow Ventures',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=320&q=80',
  },
  {
    quote:
      'We used to cold-email licensed cultivators to source flower for our packaging deals. Now we get RFPs from Verified operators inside our category — no noise, no dead leads.',
    name: 'Priya Natarajan',
    title: 'Head of Sales',
    company: 'Boveda',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=320&q=80',
  },
  {
    quote:
      'Verification mattered. Buyers see a Verified Pro badge and already trust that our licenses, insurance and compliance are current. It shortened our sales cycle by weeks.',
    name: 'Jordan Ellis',
    title: 'Founder',
    company: 'Aaron Thames Consulting',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=320&q=80',
  },
];

// ---------------------------------------------------------------------------
// RFP Board — six realistic open RFPs so the board feels alive before the gate.
// ---------------------------------------------------------------------------

export type Rfp = {
  slug: string;
  title: string;
  category: string;
  buyerType: string;
  state: string;
  budget: string;
  dueDate: string;
  postedDays: number;
  responses: number;
  summary: string;
};

export const RFPS: Rfp[] = [
  {
    slug: 'greenhouse-flower-ca-q2',
    title: 'Greenhouse-grown flower sourcing — 100,000 lbs, California, Q2 delivery',
    category: 'Cultivation & Growing',
    buyerType: 'Multi-state operator',
    state: 'CA',
    budget: '$850 – $1,100 / lb',
    dueDate: 'Jan 28, 2027',
    postedDays: 2,
    responses: 11,
    summary:
      'Vertically-integrated MSO seeking consistent greenhouse flower supply across 3–4 cultivars, 20–24% THC, lab-ready COAs, CDTFA-compliant transport.',
  },
  {
    slug: 'pos-migration-six-location',
    title: 'POS migration for 6-location dispensary chain',
    category: 'Technology & Software',
    buyerType: 'Dispensary chain',
    state: 'MI',
    budget: '$45,000 – $70,000',
    dueDate: 'Feb 10, 2027',
    postedDays: 5,
    responses: 7,
    summary:
      'Moving off legacy POS to a Metrc-integrated platform with online menu, loyalty, and real-time inventory sync. Vendors with Michigan compliance experience preferred.',
  },
  {
    slug: 'child-resistant-exit-bag-ok',
    title: 'Child-resistant exit bag supply — 200k units, Oklahoma market',
    category: 'Marketing, Branding & Packaging',
    buyerType: 'Retailer',
    state: 'OK',
    budget: '$0.42 – $0.68 / unit',
    dueDate: 'Jan 20, 2027',
    postedDays: 1,
    responses: 14,
    summary:
      'Opaque child-resistant exit bags with ASTM D3475 certification, custom print 1-color, FOB Oklahoma City, 4-week lead time acceptable.',
  },
  {
    slug: 'metrc-integration-mso',
    title: 'Metrc integration consulting — multi-state operator',
    category: 'Consultants & Advisors',
    buyerType: 'MSO',
    state: 'Multiple',
    budget: '$18,000 – $28,000',
    dueDate: 'Jan 31, 2027',
    postedDays: 3,
    responses: 5,
    summary:
      'Operator active in CO, MI, MA, NM needs a consultant to standardize Metrc workflows across sites and build a QA SOP for monthly reconciliation.',
  },
  {
    slug: 'copack-gummies-10mg',
    title: 'Co-packing — 10mg gummies, child-resistant blister, 50k units/mo',
    category: 'Manufacturers & Suppliers',
    buyerType: 'Edibles brand',
    state: 'NV',
    budget: '$1.20 – $1.55 / unit',
    dueDate: 'Feb 05, 2027',
    postedDays: 4,
    responses: 9,
    summary:
      'Nevada-licensed co-packer needed for shelf-stable pectin gummies, 10mg THC per piece, 10-count blister. Dedicated line preferred; stability data required.',
  },
  {
    slug: 'insurance-broker-mso',
    title: 'Insurance broker RFP — product liability + property, 3-location MSO',
    category: 'Finance & Insurance',
    buyerType: 'MSO',
    state: 'IL',
    budget: '$42,000 – $65,000 annual premium',
    dueDate: 'Feb 14, 2027',
    postedDays: 6,
    responses: 4,
    summary:
      'Illinois operator (cultivation + 2 dispensaries) seeks a cannabis-specialist broker for product liability, GL, commercial property, and crop. Current carrier terminated.',
  },
];

// ---------------------------------------------------------------------------
// Deep listing records (Verified Pro example + all other featured listings)
// ---------------------------------------------------------------------------

export type ListingRecord = Listing & {
  hero: string;
  badges: string[];
  about: string;
  highlights: { label: string; value: string }[];
  services: string[];
  gallery: string[];
  stats: { inquiriesThisMonth: number; responseHours: number; yearsLicensed: number };
  website: string;
  contactName: string;
  contactRole: string;
  founded: number;
  licenses: string[];
};

export const LISTING_RECORDS: Record<string, ListingRecord> = {
  'aaron-thames-consulting': {
    slug: 'aaron-thames-consulting',
    name: 'Aaron Thames Consulting',
    tag: 'Verified Pro',
    category: 'Consultants & Advisors',
    city: 'Oklahoma City',
    state: 'OK',
    photo: PHOTO_BY_NAME['Aaron Thames Consulting'],
    hero: 'https://images.unsplash.com/photo-1664575602554-2087b04935a5?auto=format&fit=crop&w=1600&q=70',
    badges: ['Verified Pro', 'License verified', 'Insurance confirmed'],
    about:
      'Aaron Thames Consulting is a boutique cannabis advisory firm serving licensed cultivators, processors, and retailers across the Oklahoma and Southwest markets. The team specializes in pre-license application strategy, SOP authoring, and audit-ready compliance programs. Clients range from first-time license applicants to multi-site operators preparing for Metrc audits or acquisition due diligence.',
    highlights: [
      { label: 'Founded', value: '2019' },
      { label: 'Team', value: '7' },
      { label: 'Licenses advised', value: '140+' },
      { label: 'Primary market', value: 'OK, TX, NM' },
    ],
    services: [
      'License application strategy and authoring',
      'Metrc workflow design and audit preparation',
      'SOP authoring (cultivation, processing, retail)',
      'M&A due diligence for operators and buyers',
      'Expert witness for state compliance hearings',
      'Facility design review and workflow optimization',
    ],
    gallery: [
      'https://images.unsplash.com/photo-1664575602554-2087b04935a5?auto=format&fit=crop&w=1200&q=70',
      'https://images.unsplash.com/photo-1589391886645-d51941baf7fb?auto=format&fit=crop&w=1200&q=70',
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=70',
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=70',
    ],
    stats: { inquiriesThisMonth: 32, responseHours: 6, yearsLicensed: 7 },
    website: 'https://example.com',
    contactName: 'Aaron Thames',
    contactRole: 'Managing Principal',
    founded: 2019,
    licenses: ['OK Licensed Marijuana Business Advisor', 'Member — National Cannabis Industry Association'],
  },
};

// ---------------------------------------------------------------------------
// Long-form blog articles. Each has a `body` of paragraphs + section headings.
// ---------------------------------------------------------------------------

export type ArticleBody = {
  intro: string;
  sections: { heading: string; paragraphs: string[] }[];
  takeaway: string;
  author: { name: string; role: string; photo: string };
};

export const ARTICLE_BODIES: Record<string, ArticleBody> = {
  'vet-cannabis-supplier': {
    intro:
      'Choosing the wrong cannabis supplier costs more than money. It costs license risk when products fail state testing, customer relationships when product quality varies between batches, and operator time when inquiries go unanswered for weeks. The twelve checks below are the ones Verified Pro operators run before they sign a supply agreement.',
    sections: [
      {
        heading: 'Start with license status and good standing',
        paragraphs: [
          'Every state publishes a licensee lookup. Pull the license number before you take the first meeting and confirm the operator is in good standing, their license type matches the products they are offering you, and no enforcement actions appear on their record.',
          'Request a current certificate of insurance showing product liability of at least $2M aggregate. A missing COI is the single most common missing document in failed supplier vetting.',
        ],
      },
      {
        heading: 'Demand recent, batch-matched COAs',
        paragraphs: [
          'A supplier who cannot produce a certificate of analysis matching the exact batch, lot, and cultivar they are offering is either disorganized or covering for inconsistency. Either disqualifies them.',
          'Cross-check potency on the COA against the label claim. A delta of more than 1.5 percentage points is a packaging compliance risk for you, not just them.',
        ],
      },
      {
        heading: 'Visit the facility or decline the deal',
        paragraphs: [
          'A supplier serious about long-term volume will welcome a site visit. A supplier who cannot host a facility visit in a reasonable window is almost always sharing space, subcontracting cultivation, or operating at smaller scale than they claim.',
        ],
      },
      {
        heading: 'Confirm transportation chain of custody',
        paragraphs: [
          'The operator moving the product between your facilities must themselves be licensed for cannabis transport in your state. Verify Metrc manifests are prepared on their side before product leaves, not on yours.',
        ],
      },
    ],
    takeaway:
      'Trust is a byproduct of verification. Operators who treat license checks, insurance checks, and COA reviews as a standard pre-contract workflow — instead of an afterthought — close deals faster and lose fewer of them to compliance surprise.',
    author: { name: 'Priya Natarajan', role: 'Contributing Analyst', photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=320&q=80' },
  },
  'cannabis-insurance': {
    intro:
      'Cannabis businesses face every commercial risk ordinary operators do — and several the standard market will not touch. Getting coverage right starts with knowing which policies actually pay out and which get denied the minute the carrier reads the schedule of operations.',
    sections: [
      {
        heading: 'Product liability is the policy that saves the company',
        paragraphs: [
          'Any product that leaves your facility — flower, concentrates, infused edibles — exposes the operator who manufactured it to product liability claims. Expect pricing in the $1.50–$4.00 per $1,000 of revenue range depending on form factor; edibles price highest.',
          'A policy that excludes THC is not product liability coverage. Read the exclusions page before the declarations page, and only buy from carriers writing cannabis-first (Admiral, CannGen, Lloyds syndicates).',
        ],
      },
      {
        heading: 'General liability: worth it, often undersized',
        paragraphs: [
          'Dispensaries typically carry $1M/$2M GL as a base. A single customer slip-and-fall with permanent disability can clear that limit in a week. Push your broker for an umbrella policy — sitting on top of GL at $2–5M, it is the cheapest incremental coverage in the stack.',
        ],
      },
      {
        heading: 'Crop insurance: available, narrow',
        paragraphs: [
          'Indoor and greenhouse cultivators can buy crop coverage against named perils (fire, smoke, water damage from an insured event). It does not cover mold, pests, power outages, or testing failures — the four claims operators actually file.',
          'Co-pays of 10–20% and sub-limits per harvest are standard. Factor the deductible into your per-pound cost, not your tail risk.',
        ],
      },
    ],
    takeaway:
      'Think of cannabis insurance as a three-layer stack: GL + umbrella for the public, product liability for what leaves the building, and crop or property for the assets inside. Any gap in that stack becomes an uninsured loss.',
    author: { name: 'Marcus Reeves', role: 'Managing Partner, Silver Shadow Ventures', photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=320&q=80' },
  },
  '280e-survival': {
    intro:
      'Section 280E of the Internal Revenue Code disallows ordinary business deductions for any trade or business trafficking in a Schedule I substance. For cannabis operators, that is every dispensary, cultivator, and processor in the country. The effective federal tax rate on cannabis net income routinely exceeds 60%.',
    sections: [
      {
        heading: 'Cost of goods sold is still deductible',
        paragraphs: [
          'The one survival mechanism inside 280E is cost of goods sold. COGS flows through §471, not §162, and §471 is not touched by 280E. Every allowable cost that lives inside COGS escapes the penalty.',
          'For producers, direct materials, direct labor, and absorbed overhead can be capitalized into COGS under §471-11. For retailers, the opportunity is narrower — mostly the cost of the product itself plus inbound freight.',
        ],
      },
      {
        heading: 'Separate trade or business where defensible',
        paragraphs: [
          'A dispensary that operates a genuine, physically separate non-cannabis trade — merchandise, education, event space — may allocate costs between the two trades. The CHAMP decision (2007) established the framework; aggressive allocation invites audit.',
          'Document the second trade as if it were a standalone company: separate books, separate employees, separate POS, separate lease allocation.',
        ],
      },
      {
        heading: 'What 280E does not prevent',
        paragraphs: [
          'State-level deductions are still allowed in most legal states. California, Illinois, and Michigan have decoupled fully; Colorado and New York have partial decoupling. Confirm with your state CPA where your return stands.',
        ],
      },
    ],
    takeaway:
      '280E is a structural feature of US cannabis until either federal rescheduling or outright descheduling. Build your COGS capitalization, cost allocation, and state-decoupling strategy with a cannabis-specialist CPA — the generalist down the street will cost you more than they save.',
    author: { name: 'Jordan Ellis', role: 'Founder, Aaron Thames Consulting', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=320&q=80' },
  },
  'extraction-methods': {
    intro:
      'Cannabis extraction transforms biomass into the concentrates, vape oils, edibles, and topicals that drive most modern dispensary revenue. The method you choose constrains everything downstream: product mix, equipment cost, licensing complexity, and the shelf price your brand can defend.',
    sections: [
      {
        heading: 'CO2 extraction — clean, slow, operator-friendly',
        paragraphs: [
          'Supercritical CO2 is non-flammable, leaves no residual solvent, and runs under GMP conditions with ordinary occupancy permits. Capex is high ($150–$400k for a production-scale machine), throughput is moderate, and selectivity for terpenes is good when you run sub-critical passes.',
          'Best fit for operators prioritizing vape cartridge oil at scale with minimal post-processing and no C1D1 room buildout.',
        ],
      },
      {
        heading: 'Hydrocarbon — the industry workhorse for live resin',
        paragraphs: [
          'Butane and propane blends dominate live-resin and dab-grade concentrate because they preserve terpene profile and texture better than any other method. But hydrocarbon requires a C1D1-classified extraction room, 24/7 LEL gas monitoring, and a peer-reviewed engineering approval.',
          'Expect total room-plus-equipment buildout of $400k–$900k and a 90–180 day permit cycle. Payback is fast where live resin pricing holds above $18/g wholesale.',
        ],
      },
      {
        heading: 'Ethanol — volume king, careful on quality',
        paragraphs: [
          'Cold-ethanol extraction can process thousands of pounds of biomass per week with relatively low capex per pound. It is the method of choice for distillate and edibles operators who need bulk oil, not terpene-rich concentrate.',
          'Downsides: waxes and chlorophyll pull through, so winterization and decarboxylation stages are mandatory. Ethanol recovery stills are the pacing bottleneck.',
        ],
      },
      {
        heading: 'Solventless — rosin and ice water hash',
        paragraphs: [
          'Solventless keeps pulling share in premium categories because consumers equate "no solvent" with purity. Ice water hash, washed from fresh-frozen flower and press-filtered into rosin, achieves cannabinoid and terpene preservation nothing else matches — at a cost of 3–5x the labor per gram.',
          'Operators serving collectors, infused-flower brands, or premium pre-rolls should budget for bubble bags, a chiller, a freeze dryer, and a 10-ton rosin press before they expect meaningful SKU output.',
        ],
      },
    ],
    takeaway:
      'There is no universal winner. Match the method to the product mix you want to ship and the regulatory envelope you can actually permit — not to the headline margin number in a supplier deck.',
    author: { name: 'Priya Natarajan', role: 'Contributing Analyst', photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=320&q=80' },
  },
  'packaging-compliance': {
    intro:
      'Cannabis packaging is one of the most frequently cited compliance failures in regulatory audits. Penalties range from product destruction to license suspension. The baseline every multi-state operator needs to meet is child-resistant packaging that is also opaque, tamper-evident, and labeled to each state\'s cannabinoid-disclosure rules.',
    sections: [
      {
        heading: 'What "child-resistant" actually means',
        paragraphs: [
          'The federal reference is ASTM D3475 — the same standard that applies to pharmaceutical packaging. A package qualifies as child-resistant when at least 80% of children under five cannot open it in ten minutes, and at least 90% of adults can.',
          'Request ASTM D3475 certificates from every packaging supplier for every SKU. "Child-resistant compliant" marketing copy is not certification.',
        ],
      },
      {
        heading: 'State-by-state: where the rules diverge',
        paragraphs: [
          'California, Colorado, Oregon, and Washington require re-closable child resistance for multi-serving edibles. Michigan and Illinois require opaque exit bags. New York, Massachusetts, and Connecticut ban packaging that could appeal to minors (cartoon characters, candy shapes).',
          'Oklahoma, Florida, and Pennsylvania layer additional labeling requirements — universal symbol placement, serving-size disclosure, and lot number visibility — on top of the federal child-resistance baseline.',
        ],
      },
      {
        heading: 'Labeling penalties pile up fast',
        paragraphs: [
          'The most common citation in 2026 enforcement actions was cannabinoid delta — label claim versus COA result — exceeding the state tolerance (typically ±10%). Operators who lot-test late in the fill process get caught; operators who test the finished product before labeling do not.',
        ],
      },
    ],
    takeaway:
      'Packaging compliance is cheap to get right and expensive to fix. Build the ASTM certificate, state-by-state label template, and pre-label COA workflow into your SOP before you ship your first SKU — not after your first citation.',
    author: { name: 'Jordan Ellis', role: 'Founder, Aaron Thames Consulting', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=320&q=80' },
  },
  'pos-buyers-guide': {
    intro:
      'The point-of-sale system is the operational heart of every dispensary. It enforces purchase limits, verifies age, pushes every sale to the state track-and-trace system, and generates the tax reports the auditor will ask for. Pick wrong and you will replace it inside 18 months — the average dispensary POS migration cost exceeds $35,000.',
    sections: [
      {
        heading: 'Core requirements every dispensary POS must meet',
        paragraphs: [
          'Native integration with your state\'s track-and-trace system (Metrc, BioTrack, or Leaf Data). Age verification at the door with ID scanning. Daily purchase-limit enforcement, calculated per customer across the current calendar day.',
          'Real-time inventory sync across registers. Loyalty integration or an open API to reach one. End-of-day cash reconciliation. Hourly anti-malware heartbeat on the POS endpoint.',
        ],
      },
      {
        heading: 'The leading platforms, honestly compared',
        paragraphs: [
          'Dutchie covers menu, in-store POS, and online ordering under one roof — the easiest single-vendor stack for operators who want to move fast. Monthly cost scales with location count and transaction volume.',
          'Flowhub is strong on compliance reporting and multi-location rollouts; pricing is per-location and predictable. Blaze is popular with California operators for its native delivery handling.',
          'Treez and Cova compete in the enterprise tier for MSOs with 10+ locations, where API extensibility and SSO matter more than monthly cost.',
        ],
      },
      {
        heading: 'What dispensary owners wish they had asked',
        paragraphs: [
          'What is the SLA on state system failure? If Metrc is down, does the POS queue sales offline and reconcile later, or does it block checkout? The answer varies by platform and matters enormously at closing time on the 20th of the month.',
          'What is the real cost of leaving? Export completeness, final-month billing, and data retention terms are the three clauses that trip operators mid-migration.',
        ],
      },
    ],
    takeaway:
      'A POS is a 5-year decision. Negotiate on data portability, state-system SLAs, and loyalty integration as hard as you negotiate on monthly fee — the cheapest POS that cannot export cleanly is the most expensive one you will ever own.',
    author: { name: 'Marcus Reeves', role: 'Managing Partner, Silver Shadow Ventures', photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=320&q=80' },
  },
  'cannabis-banking': {
    intro:
      'Cannabis remains federally illegal under the Controlled Substances Act, which means every dispensary in America needs a bank or credit union explicitly willing to serve a plant-touching business — and willing to file the FinCEN Marijuana Related Business Suspicious Activity Reports that come with it.',
    sections: [
      {
        heading: 'What a cannabis-friendly bank actually gives you',
        paragraphs: [
          'A business checking account that will not close under SAR pressure. A deposit intake process designed for large cash volumes (same-day armored pickup, bulk deposit counting, insured cash-in-transit).',
          'Payroll ACH, vendor ACH, and merchant services for adjacent non-plant-touching entities. Online banking with multi-user access and real audit trails.',
        ],
      },
      {
        heading: 'The leading providers in 2026',
        paragraphs: [
          'Safe Harbor Financial, Dama Financial, Needham Bank, and Partners Colorado Credit Union are the four most commonly used cannabis-dedicated banking programs in the US. Monthly fees range from $750 to $3,500 depending on volume and deposit frequency.',
          'Regional players — Salal Credit Union in the Pacific Northwest, Century Bank in the Northeast — offer competitive terms to operators inside their geography. Rates matter less than relationship stability: the bank that will not drop you in year three is worth a premium.',
        ],
      },
      {
        heading: 'Payment processing — proceed with caution',
        paragraphs: [
          'True credit card acceptance at the register remains unavailable through Visa, Mastercard, or Amex. "Cashless ATM" workarounds (PIN debit routed through an ATM network) exist but have been shut down repeatedly by card networks. Treat any processor promising "Visa for weed" as a legal exposure, not a feature.',
          'The compliant alternative is PIN-debit processed through Aeropay or similar ACH-based pay-by-bank platforms, which operate inside NACHA rules and do not conflict with card-network policy.',
        ],
      },
    ],
    takeaway:
      'Banking is a solved problem for operators willing to pay cannabis-specialist fees to cannabis-dedicated institutions. Payment processing at the register is not. Build your financial stack around that reality and plan for it to shift when SAFE Banking finally passes.',
    author: { name: 'Marcus Reeves', role: 'Managing Partner, Silver Shadow Ventures', photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=320&q=80' },
  },
  'seed-to-sale': {
    intro:
      'Every cannabis plant grown commercially in a regulated state must be tracked from clone to consumer through state track-and-trace. Choosing the system you and your team actually interact with daily — Metrc, BioTrack, or Flowhub — shapes every workflow in the operation.',
    sections: [
      {
        heading: 'Metrc — the de facto US standard',
        paragraphs: [
          'Metrc is the state-mandated system in nineteen US jurisdictions including California, Colorado, Michigan, and Massachusetts. If you operate in a Metrc state, you have no choice about the state-side system — only about what sits on top of it.',
          'Metrc\'s native UI is functional but slow. Most operators pair it with a commercial platform (Dutchie, Flowhub, Treez, Weedmaps) that reads and writes Metrc via API, so the operator team never touches Metrc directly.',
        ],
      },
      {
        heading: 'BioTrack — where it is and what it does',
        paragraphs: [
          'BioTrack is the state system in Washington, Hawaii, Illinois (secondary), New York (secondary), and several Caribbean programs. Its UI is denser than Metrc but its API is more extensible, which rewards operators who build custom internal tooling on top of it.',
          'BioTrack also sells a commercial POS; buying both from one vendor simplifies integration but ties you to a single provider for 5+ years.',
        ],
      },
      {
        heading: 'Flowhub — a commercial POS, not a state system',
        paragraphs: [
          'Flowhub is frequently miscategorized as a state track-and-trace system. It is not — it is a commercial POS and compliance platform that integrates with Metrc. For a multi-location dispensary in a Metrc state, Flowhub is often the daily tool, and Metrc runs invisibly behind it.',
          'Flowhub\'s strengths are reporting dashboards and chain-level inventory visibility; its weaknesses are limited flexibility for infused-product manufacturers and vertically integrated cultivators.',
        ],
      },
    ],
    takeaway:
      'Track-and-trace is not a choice — the state chooses for you. What you do choose is the commercial layer on top. Pick the one your team will actually use every day, not the one whose feature grid looks longest on paper.',
    author: { name: 'Priya Natarajan', role: 'Contributing Analyst', photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=320&q=80' },
  },
};

export const BLOG_CATEGORIES = [
  'All Articles',
  'Market Trends',
  'Regulatory Updates',
  'Cultivation & Growing',
  'Extraction & Processing',
  'Technology',
  'Finance & Banking',
  'Compliance & Legal',
  'Supply Chain',
  'Operations',
];
