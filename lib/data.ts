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
    image: '/cannabis growth and cultivation.jpg',
  },
  {
    slug: 'manufacturers-suppliers',
    name: 'Manufacturers & Suppliers',
    blurb:
      'Equipment manufacturers, raw material suppliers, and wholesale product distributors for the cannabis industry.',
    icon: 'factory',
    image: '/cannabis manufacture and supplier.jpg',
  },
  {
    slug: 'extraction-processing',
    name: 'Extraction & Processing',
    blurb:
      'Extraction equipment, processing technology, concentrate production, and lab services.',
    icon: 'beaker',
    image: '/cannabis extraction.jpg',
  },
  {
    slug: 'consultants-advisors',
    name: 'Consultants & Advisors',
    blurb:
      'Industry experts offering strategic advisory, operational consulting, and specialized guidance for cannabis businesses.',
    icon: 'briefcase',
    image: '/consultants and advisors.jpg',
  },
  {
    slug: 'marketing-branding-packaging',
    name: 'Marketing, Branding & Packaging',
    blurb:
      'Brand strategy, packaging design, digital marketing, and creative services for cannabis brands.',
    icon: 'package',
    image: '/cannabis marketing.jpg',
  },
  {
    slug: 'retail-dispensary',
    name: 'Retail & Dispensary',
    blurb:
      'Dispensary operations, point-of-sale systems, retail design, and customer experience solutions.',
    icon: 'storefront',
    image: '/cannabis retails.jpg',
  },
  {
    slug: 'transportation-logistics',
    name: 'Transportation & Logistics',
    blurb:
      'Licensed cannabis transportation, last-mile delivery, seed-to-sale tracking, and supply chain management.',
    icon: 'truck',
    image: '/cannabis transportation.jpg',
  },
  {
    slug: 'testing-science',
    name: 'Testing & Science',
    blurb:
      'Cannabis testing laboratories, R&D services, analytical science, and regulatory compliance testing.',
    icon: 'microscope',
    image: '/cannabis testing.jpg',
  },
  {
    slug: 'compliance-legal',
    name: 'Compliance & Legal',
    blurb:
      'Licensing, regulatory compliance, legal counsel, and government relations for cannabis operators.',
    icon: 'scale',
    image: '/cannabis finance and compliance.jpg',
  },
  {
    slug: 'technology-software',
    name: 'Technology & Software',
    blurb:
      'Seed-to-sale software, POS systems, inventory management, and cannabis-specific technology solutions.',
    icon: 'cpu',
    image: '/cannabis technology.jpg',
  },
  {
    slug: 'real-estate-construction',
    name: 'Real Estate & Construction',
    blurb:
      'Cannabis facility design, construction, real estate brokerage, and zoning consultation.',
    icon: 'building',
    image: '/cannabis real estate.jpg',
  },
  {
    slug: 'finance-insurance',
    name: 'Finance & Insurance',
    blurb:
      'Banking, lending, insurance, accounting, and financial services for cannabis businesses.',
    icon: 'bank',
    image: '/cannabis consultants.jpg',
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

// Brand images per listing, matching the live production site. Each URL points
// at the company's own site (or their press placement on Ganjapreneur). A name
// absent from this map falls back to an initials tile in ListingCard.
export const LISTING_IMAGES: Record<string, string> = {
  'Atmosphere':
    'https://atmosphere.com/wp-content/uploads/atmosphere-contact.jpg',
  'oHHo CBD':
    'https://ganjapreneur.com/wp-content/uploads/2024/10/ohho-cbd-logo.jpg',
  'Silver Shadow Ventures':
    'https://ganjapreneur.com/wp-content/uploads/2024/10/Logo-PNG-Main-FIle.png',
  'Nutrifield':
    'https://static.wixstatic.com/media/f23fcc_43cc50781fc54c6cac60c18c8397a72a~mv2.jpg/v1/fill/w_1200,h_630,al_c,q_80,enc_avif,quality_auto/NF%20Bottling%20WEB.jpg',
  'TribeTokes':
    'https://ganjapreneur.com/wp-content/uploads/2025/10/tribetokesbiz.jpg',
  'GrowRay Lighting Technologies':
    'https://www.growray.com/wp-content/uploads/2025/07/GrowRay_Share2.jpg',
  'AGronomic IQ':
    'https://agronomiciq.com/wp-content/uploads/2023/11/rooftop-agiq-2-scaled.jpg',
  'Abstrax':
    'https://ganjapreneur.com/wp-content/uploads/2024/10/abstrax-logo-lockup-scaled-1.jpg',
  'Healthy Prelude LLC':
    'https://www.healthyprelude.com/uploads/b/2ac7ace0-4dbd-11eb-94e2-bf5a07ff1267/healthy%20prelude%20logo.jpg',
  'OKC Mosquito Militia':
    'https://www.okcmosquitomilitia.com/wp-content/uploads/2021/05/NaV_oKC-e1621372968368.png',
  'Bobby Seamoss Gummies':
    'https://ganjapreneur.com/wp-content/uploads/2025/08/Screenshot-2025-08-19-at-14-59-59-Graffiti-Logo-Clean-for-Google.png-PNG-Image-1500-%C3%97-1500-pixels-%E2%80%94-Scaled-85.png',
  'Source Colorado':
    'https://static1.squarespace.com/static/6008b9b9be329d17aac2089c/t/60186b3a99de4312a5e6f72a/1612213058290/WHITESourceVectorLogoFinal.png?format=1500w',
  'CAKE she hits different':
    'https://ganjapreneur.com/wp-content/uploads/2024/10/Pink-Fur-Circle-500px.png',
  'Trym':
    'https://trym.io/wp-content/uploads/2022/02/Explore_App_mockup_White_Leaves_Oct2-v5-1-2000x1387.png',
  'Adaptiiv Grow Technologies':
    'https://cdn.prod.website-files.com/613a3e2ce7c603a7424a10a2/613a3e2ce7c60384a14a10f9_Screen%20Shot%202021-06-03%20at%201.51.15%20AM.png',
  'Left Coast Wholesale':
    'https://www.leftcoastwholesale.com/wp-content/uploads/2023/11/LCW_SocialShare3.png',
  'Botanicare':
    'https://www.botanicare.com/wp-content/uploads/cropped-Botanicare_logo-mark-drop-512px.png',
};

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
    price: '$29.99',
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
    ],
    cta: 'Get Select',
    badge: 'SELECT',
  },
  {
    slug: 'verified-pro',
    name: 'VERIFIED PRO',
    displayName: 'Verified Pro',
    price: '$79.99',
    priceSub: '/mo',
    blurb: 'Premium visibility and advanced profile tools for verified operators.',
    features: [
      'Everything in Select',
      'Verified Pro badge (after verification)',
      'Priority search placement',
      'Profile tabs (up to 7)',
      'Premium enhanced directory card',
      'Video embedding & social links',
    ],
    cta: 'Get Verified Pro',
    highlighted: true,
    badge: 'VERIFIED PRO',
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
  /** SEO meta description. Keep under ~160 chars. Falls back to excerpt. */
  metaDescription?: string;
  /** Per-article keyword set used for <meta keywords> and Article JSON-LD. */
  keywords?: string[];
  /** Related article slugs for internal linking. */
  related?: string[];
  readMin: number;
  date: string;
  category: string;
  image: string;
  featured?: boolean;
};

// 16 weekly articles, released every Monday going back from today.
// Featured article is the most recent.
export const ARTICLES: Article[] = [
  {
    slug: 'state-cannabis-licensing-guide-2026',
    title: 'State-by-State Cannabis Licensing Guide — 2026 Edition',
    excerpt:
      'Every state that has legalized adult-use or medical cannabis runs its own licensing regime, with different caps, tiers, timelines and merit versus lottery awards. Here is a working map operators can actually plan against.',
    metaDescription:
      'The 2026 cannabis license map: open merit vs capped lottery states, social-equity rules, LPA requirements, application checklist, common disqualifiers, and when state rules shift mid-cycle.',
    keywords: [
      'cannabis licensing guide 2026',
      'state cannabis license',
      'cannabis license application',
      'cannabis social equity license',
      'adult-use cannabis licensing',
      'cannabis license lottery',
      'cannabis merit application',
      'cannabis labor peace agreement',
    ],
    related: ['cannabis-trademark-ip-protection', 'cannabis-labor-compliance', 'cannabis-packaging-compliance'],
    readMin: 9,
    date: 'Dec 7, 2026',
    category: 'Compliance & Legal',
    image: '/cannabis finance and compliance.jpg',
    featured: true,
  },
  {
    slug: 'vet-cannabis-supplier-checklist',
    title: 'How to Vet a Cannabis Supplier — 12-Point Due Diligence Checklist',
    excerpt:
      'Choosing the wrong cannabis supplier costs more than money. It costs license risk when products fail testing, customer relationships when product quality varies, and operational chaos when shipments arrive late or short.',
    metaDescription:
      'A 12-point cannabis supplier due-diligence checklist: license verification, COAs, insurance, chain of custody, capacity, references and the paperwork you need before the first PO.',
    keywords: [
      'cannabis supplier due diligence',
      'how to vet cannabis supplier',
      'cannabis wholesale checklist',
      'cannabis COA verification',
      'cannabis supply chain compliance',
      'cannabis vendor vetting',
      'cannabis sourcing',
      'cannabis procurement checklist',
    ],
    related: ['vetting-cannabis-3pl', 'cannabis-packaging-compliance', 'cannabis-banking-dispensaries'],
    readMin: 8,
    date: 'Nov 30, 2026',
    category: 'Supply Chain',
    image:
      'https://wp.nextcannaconnect.com/wp-content/uploads/2026/06/1694074868-istock-1422283189.avif',
  },
  {
    slug: 'cultivation-ipm-best-practices',
    title: 'Integrated Pest Management for Commercial Cannabis Cultivation',
    excerpt:
      'A single aphid outbreak or a missed powdery-mildew spot can wipe out a cycle — and every pesticide used on cannabis is heavily restricted. This is how commercial operators keep rooms clean without relying on chemistry.',
    metaDescription:
      'Integrated pest management for commercial cannabis cultivation: prevention, scouting, biological controls, approved-pesticide reality, and the records regulators actually ask for.',
    keywords: [
      'cannabis IPM',
      'integrated pest management cannabis',
      'cannabis spider mites',
      'cannabis powdery mildew',
      'cannabis russet mites',
      'cannabis biological pest control',
      'approved cannabis pesticides',
      'commercial cannabis cultivation',
    ],
    related: ['indoor-cultivation-energy-efficiency', 'cannabis-extraction-methods', 'best-seed-to-sale-software'],
    readMin: 7,
    date: 'Nov 23, 2026',
    category: 'Cultivation & Growing',
    image: '/cannabis growth and cultivation.jpg',
  },
  {
    slug: 'cannabis-banking-dispensaries',
    title: 'Cannabis Banking 2026 — Best Banks & Payment Processors for Dispensaries',
    excerpt:
      'Cannabis remains federally illegal under the Controlled Substances Act, which means every dispensary in America is still unbanked by the four largest retail banks.',
    metaDescription:
      'Cannabis banking in 2026: which banks actually take dispensary accounts, how FinCEN reporting works, payment processor options, and the cash-handling playbook for licensed operators.',
    keywords: [
      'cannabis banking',
      'dispensary bank account',
      'cannabis payment processor',
      'cannabis FinCEN',
      'cannabis merchant services',
      'marijuana bank',
      'SAFE Banking Act',
      'cannabis cash management',
    ],
    related: ['cannabis-business-insurance', 'section-280e-cannabis-tax', 'cannabis-dispensary-pos'],
    readMin: 6,
    date: 'Nov 16, 2026',
    category: 'Finance & Banking',
    image:
      'https://wp.nextcannaconnect.com/wp-content/uploads/2026/06/Dispensary-Payment-Processing.jpg',
  },
  {
    slug: 'cannabis-labor-compliance',
    title: 'Cannabis Labor Compliance — Labor Peace Agreements, Overtime, and Classification',
    excerpt:
      'Several licensing states now condition a cannabis license on a labor peace agreement with a bona fide union. Operators who treat this as a form-filling exercise end up renegotiating under duress.',
    metaDescription:
      'Cannabis labor compliance: labor peace agreements, wage-and-hour, trimmer classification, overtime on piece-rate, OSHA exposures, and the hiring rules operators keep missing.',
    keywords: [
      'cannabis labor peace agreement',
      'cannabis LPA',
      'cannabis unions',
      'cannabis wage and hour',
      'cannabis trimmer overtime',
      'cannabis OSHA',
      'cannabis employee classification',
      'cannabis labor compliance',
    ],
    related: ['state-cannabis-licensing-guide-2026', 'indoor-cultivation-energy-efficiency', 'vet-cannabis-supplier-checklist'],
    readMin: 8,
    date: 'Nov 9, 2026',
    category: 'Operations',
    image: '/consultants and advisors.jpg',
  },
  {
    slug: 'cannabis-extraction-methods',
    title: 'Cannabis Extraction Methods Compared — CO2, Hydrocarbon, Ethanol, Rosin',
    excerpt:
      'Cannabis extraction transforms biomass into the concentrates, vape oils, edibles, and topicals that drive the majority of category revenue in mature markets.',
    metaDescription:
      'CO2 vs hydrocarbon vs ethanol vs rosin: how each cannabis extraction method compares on yield, capex, throughput, product quality and state regulatory posture.',
    keywords: [
      'cannabis extraction methods',
      'CO2 extraction cannabis',
      'hydrocarbon extraction cannabis',
      'ethanol extraction cannabis',
      'rosin press cannabis',
      'cannabis concentrate processing',
      'cannabis extraction equipment',
      'cannabis oil production',
    ],
    related: ['cultivation-ipm-best-practices', 'best-seed-to-sale-software', 'cannabis-packaging-compliance'],
    readMin: 7,
    date: 'Nov 2, 2026',
    category: 'Extraction & Processing',
    image:
      'https://wp.nextcannaconnect.com/wp-content/uploads/2026/06/1706784413-can-you-legally-grow-medical-cannabis-in-the-uk.avif',
  },
  {
    slug: 'dispensary-loyalty-programs',
    title: 'Dispensary Loyalty Programs That Actually Move Average Ticket',
    excerpt:
      'Discount-stacking burns margin and trains customers to wait for deals. Here is what the dispensary groups that run disciplined, high-retention loyalty programs do differently — and how to measure whether yours is working.',
    metaDescription:
      'Dispensary loyalty programs that actually move average ticket: the three metrics that matter, trigger-based reactivation, tiered structures, and compliance caps by state.',
    keywords: [
      'dispensary loyalty program',
      'cannabis retail loyalty',
      'dispensary CRM',
      'dispensary customer retention',
      'cannabis loyalty compliance',
      'dispensary marketing',
      'cannabis reactivation campaigns',
      'dispensary POS loyalty',
    ],
    related: ['cannabis-dispensary-pos', 'cannabis-banking-dispensaries', 'best-seed-to-sale-software'],
    readMin: 6,
    date: 'Oct 26, 2026',
    category: 'Operations',
    image: '/cannabis retails.jpg',
  },
  {
    slug: 'best-seed-to-sale-software',
    title: 'Seed-to-Sale Software Compared — Metrc, BioTrack, Flowhub for Operators',
    excerpt:
      'Every cannabis plant grown commercially in a regulated state must be tracked from clone to consumer through state-mandated seed-to-sale systems.',
    metaDescription:
      'Metrc vs BioTrack vs Flowhub: how the major seed-to-sale and cannabis ERP systems compare for cultivators, processors and retailers in 2026.',
    keywords: [
      'seed to sale software',
      'cannabis ERP',
      'Metrc integration',
      'BioTrack cannabis',
      'Flowhub dispensary',
      'cannabis track and trace',
      'cannabis inventory software',
      'cannabis compliance software',
    ],
    related: ['cannabis-dispensary-pos', 'cultivation-ipm-best-practices', 'vetting-cannabis-3pl'],
    readMin: 7,
    date: 'Oct 19, 2026',
    category: 'Technology',
    image:
      'https://wp.nextcannaconnect.com/wp-content/uploads/2026/06/Cova-Cannabis-Compliant-POS-Missouri.webp',
  },
  {
    slug: 'hemp-vs-cannabis-interstate-commerce',
    title: 'Hemp vs Cannabis — The Interstate Commerce Question in 2026',
    excerpt:
      'The 2018 Farm Bill opened up intoxicating hemp-derived cannabinoids to ship across state lines, and the 2024 reforms did not close the gap. Operators and buyers need a clear framework for what is legal to move where.',
    metaDescription:
      'Hemp vs cannabis in 2026: what the Farm Bill lets you ship across state lines, which states ban intoxicating hemp cannabinoids, and the sourcing rules dispensary buyers must follow.',
    keywords: [
      'hemp vs cannabis',
      'delta-8 interstate commerce',
      'Farm Bill cannabis',
      'intoxicating hemp cannabinoids',
      'cannabis interstate shipping',
      'hemp derived THC',
      'cannabis commerce clause',
      'cannabis federal law 2026',
    ],
    related: ['state-cannabis-licensing-guide-2026', 'cannabis-packaging-compliance', 'cannabis-trademark-ip-protection'],
    readMin: 8,
    date: 'Oct 12, 2026',
    category: 'Regulatory Updates',
    image: '/cannabis finance and compliance.jpg',
  },
  {
    slug: 'cannabis-packaging-compliance',
    title: 'Cannabis Packaging Compliance — Child-Resistant Requirements by State',
    excerpt:
      'Cannabis packaging is one of the most frequently cited compliance failures in regulatory audits. Penalties range from fines to license suspension for repeat violations.',
    metaDescription:
      'Cannabis packaging compliance: child-resistant requirements by state, labeling rules, warning statements, and the common audit failures that trigger fines or license suspension.',
    keywords: [
      'cannabis packaging compliance',
      'child resistant cannabis packaging',
      'cannabis labeling requirements',
      'cannabis warning labels',
      'ASTM D3475 cannabis',
      'state cannabis packaging rules',
      'cannabis exit bags',
      'cannabis packaging audit',
    ],
    related: ['cannabis-trademark-ip-protection', 'vet-cannabis-supplier-checklist', 'state-cannabis-licensing-guide-2026'],
    readMin: 6,
    date: 'Oct 5, 2026',
    category: 'Compliance & Legal',
    image: 'https://wp.nextcannaconnect.com/wp-content/uploads/2026/06/images-3.png',
  },
  {
    slug: 'vetting-cannabis-3pl',
    title: 'How to Vet a Cannabis 3PL — Distribution, Insurance, and Chain of Custody',
    excerpt:
      'A 3PL partner is a license risk multiplier. Pick one that breaks chain of custody, loses a shipment, or shows up unlicensed and the manifest trail goes straight back to you.',
    metaDescription:
      'How to vet a cannabis 3PL: license verification, insurance with cannabis exclusion waived, chain-of-custody protocol, transit security, and the contract terms to insist on.',
    keywords: [
      'cannabis 3PL',
      'cannabis logistics provider',
      'cannabis distribution compliance',
      'cannabis chain of custody',
      'cannabis transport insurance',
      'cannabis delivery license',
      'cannabis 3PL vetting',
      'cannabis supply chain',
    ],
    related: ['vet-cannabis-supplier-checklist', 'cannabis-business-insurance', 'best-seed-to-sale-software'],
    readMin: 7,
    date: 'Sep 28, 2026',
    category: 'Supply Chain',
    image: '/cannabis transportation.jpg',
  },
  {
    slug: 'cannabis-business-insurance',
    title: 'Cannabis Insurance — Product Liability, Crop, GL Coverage Explained',
    excerpt:
      'Cannabis businesses face the same risks as any commercial operation — slip-and-falls, product defects, theft, fire — but most carriers will not touch the industry, which leaves operators under-covered.',
    metaDescription:
      'Cannabis insurance in plain English: product liability, crop, general liability, property, and the exclusions every cannabis operator should check before signing a policy.',
    keywords: [
      'cannabis insurance',
      'cannabis product liability insurance',
      'cannabis crop insurance',
      'dispensary insurance',
      'cannabis general liability',
      'cannabis business insurance 2026',
      'cannabis property insurance',
      'cannabis insurance brokers',
    ],
    related: ['cannabis-banking-dispensaries', 'vetting-cannabis-3pl', 'section-280e-cannabis-tax'],
    readMin: 8,
    date: 'Sep 21, 2026',
    category: 'Finance & Banking',
    image:
      'https://wp.nextcannaconnect.com/wp-content/uploads/2026/06/1706784131-what-is-medical-cannabis.avif',
  },
  {
    slug: 'cannabis-trademark-ip-protection',
    title: 'Protecting a Cannabis Brand Without Federal Trademark Protection',
    excerpt:
      'The USPTO still refuses trademarks on goods in violation of the Controlled Substances Act. Here is the playbook brand operators actually use — state marks, ancillary classes, common-law rights, and the long game on federal filings.',
    metaDescription:
      'How cannabis brands protect IP without federal trademark registration: state marks, ancillary-class federal filings, licensing structures and enforcement playbook.',
    keywords: [
      'cannabis trademark',
      'cannabis IP protection',
      'cannabis brand protection',
      'state cannabis trademark',
      'cannabis Lanham Act',
      'cannabis ancillary trademark',
      'USPTO cannabis',
      'cannabis brand licensing',
    ],
    related: ['state-cannabis-licensing-guide-2026', 'cannabis-packaging-compliance', 'hemp-vs-cannabis-interstate-commerce'],
    readMin: 7,
    date: 'Sep 14, 2026',
    category: 'Compliance & Legal',
    image: '/cannabis marketing.jpg',
  },
  {
    slug: 'cannabis-dispensary-pos',
    title: "Cannabis Dispensary POS Systems — 2026 Buyer's Guide",
    excerpt:
      'The point-of-sale system is the operational heart of every dispensary. It enforces purchase limits, verifies age, reports to the state, and moves inventory off the shelf.',
    metaDescription:
      "2026 cannabis dispensary POS buyer's guide: Treez, Dutchie, Flowhub, Cova, Blaze and others compared on compliance, hardware, integrations and ticket speed.",
    keywords: [
      'cannabis POS systems',
      'dispensary POS',
      'Dutchie POS',
      'Treez POS',
      'Flowhub POS',
      'Cova POS',
      'cannabis point of sale',
      'dispensary compliance software',
    ],
    related: ['best-seed-to-sale-software', 'dispensary-loyalty-programs', 'cannabis-banking-dispensaries'],
    readMin: 7,
    date: 'Sep 7, 2026',
    category: 'Technology',
    image: 'https://wp.nextcannaconnect.com/wp-content/uploads/2026/06/COVA-POS-2020.jpeg',
  },
  {
    slug: 'indoor-cultivation-energy-efficiency',
    title: 'Energy Efficiency in Indoor Cannabis Cultivation — LEDs, HVAC and Rebates',
    excerpt:
      'Indoor cannabis consumes 10x the electricity per square foot of a commercial office. In some utility territories the cost of power is the single largest line item on the P&L. Here is where operators are actually cutting it.',
    metaDescription:
      'Energy efficiency in indoor cannabis cultivation: LED retrofits, HVAC and dehumidification rightsizing, utility rebates and CO2 enrichment economics.',
    keywords: [
      'indoor cannabis energy efficiency',
      'cannabis LED retrofit',
      'cannabis HVAC',
      'cannabis utility rebates',
      'cannabis kWh per gram',
      'cannabis grow energy cost',
      'cannabis CO2 enrichment',
      'cannabis cultivation efficiency',
    ],
    related: ['cultivation-ipm-best-practices', 'cannabis-extraction-methods', 'cannabis-labor-compliance'],
    readMin: 7,
    date: 'Aug 31, 2026',
    category: 'Cultivation & Growing',
    image: '/cannabis growth and cultivation.jpg',
  },
  {
    slug: 'section-280e-cannabis-tax',
    title: 'Section 280E Tax Survival Guide for Cannabis Operators',
    excerpt:
      'Section 280E of the Internal Revenue Code is the single largest financial burden on legal cannabis businesses — it denies deductions for ordinary business expenses on anything trafficking a Schedule I substance.',
    metaDescription:
      'Section 280E survival guide: what you can and cannot deduct, cost of goods sold strategies, entity structuring, and how to prepare for a 280E audit.',
    keywords: [
      'Section 280E cannabis',
      'cannabis tax 280E',
      'cannabis cost of goods sold',
      'cannabis tax deductions',
      'cannabis IRS audit',
      'cannabis business tax 2026',
      'dispensary tax strategy',
      '280E workaround',
    ],
    related: ['cannabis-banking-dispensaries', 'cannabis-business-insurance', 'state-cannabis-licensing-guide-2026'],
    readMin: 7,
    date: 'Aug 24, 2026',
    category: 'Finance & Banking',
    image:
      'https://wp.nextcannaconnect.com/wp-content/uploads/2026/06/1706785236-cannabis-cultivation-licences-faqs.avif',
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
