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
  name: string;
  tag: 'Featured' | 'Select';
  category?: string;
};

// Featured select listings, verbatim from the live homepage.
export const FEATURED_LISTINGS: Listing[] = [
  { name: 'Aaron Thames Consulting', tag: 'Select', category: 'Consultants & Advisors' },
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


// NOTE: no RFP, listing-detail, or long-form article content is included here.
// Those pages require real operator/author/buyer data that the platform does not
// yet have. Do not add placeholder facts (counts, budgets, credentials, author
// names, quotes). Content must come from real sources before those surfaces
// are re-enabled.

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
