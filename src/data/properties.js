export const POPULAR_LOCALITIES = [
  'SG Highway',
  'Prahlad Nagar',
  'Bodakdev',
  'Thaltej',
  'Shela',
  'South Bopal',
  'Science City',
  'Sindhu Bhavan Road',
];

export const SEARCH_TABS = ['BUY', 'NEW LAUNCH', 'READY TO MOVE', 'COMMERCIAL'];

export const CITIES = ['All cities', 'Ahmedabad', 'Gandhinagar', 'GIFT City'];

export const BHK_OPTIONS = ['Any', '2 BHK', '3 BHK', '4 BHK', '5 BHK / Penthouse', 'Commercial'];

export const BUDGET_OPTIONS = [
  { label: 'Any budget', value: 'any' },
  { label: 'Under ₹1.2 Cr', value: 'under-1.2' },
  { label: '₹1.2 Cr – ₹2.5 Cr', value: '1.2-2.5' },
  { label: '₹2.5 Cr – ₹5 Cr', value: '2.5-5' },
  { label: '₹5 Cr+', value: '5-plus' },
];

export const PROPERTIES = [
  {
    id: 'prop-1',
    title: 'The Verandah Residences',
    developer: 'Aurelia Landmark Studio',
    city: 'Ahmedabad',
    locality: 'Sindhu Bhavan Road',
    category: 'NEW LAUNCH',
    bhk: '4 BHK',
    carpetArea: '2,680 sq.ft.',
    priceCr: 3.45,
    priceDisplay: '₹3.45 Cr',
    reraId: 'PR/GJ/AHMEDABAD/AHMEDABAD CITY/AUDA/RAA12408/180624',
    possession: 'Dec 2027',
    tag: 'Corner Plot · Sky Deck',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'prop-2',
    title: 'Bodakdev Monolith',
    developer: 'Kanso Buildcorp',
    city: 'Ahmedabad',
    locality: 'Bodakdev',
    category: 'READY TO MOVE',
    bhk: '4 BHK',
    carpetArea: '2,420 sq.ft.',
    priceCr: 2.85,
    priceDisplay: '₹2.85 Cr',
    reraId: 'PR/GJ/AHMEDABAD/AHMEDABAD CITY/AUDA/RAA10912/041122',
    possession: 'Ready Possession',
    tag: 'Low-Density · 2 Flats/Floor',
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'prop-3',
    title: 'Thaltej Crest Pavilions',
    developer: 'Shilp Architectural',
    city: 'Ahmedabad',
    locality: 'Thaltej',
    category: 'BUY',
    bhk: '5 BHK / Penthouse',
    carpetArea: '3,950 sq.ft.',
    priceCr: 5.6,
    priceDisplay: '₹5.60 Cr',
    reraId: 'PR/GJ/AHMEDABAD/AHMEDABAD CITY/AUDA/RAA11845/220324',
    possession: 'Ready Possession',
    tag: 'Private Lift · Plunge Pool',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'prop-4',
    title: 'Prahlad Nagar One',
    developer: 'Aurelia Commercial',
    city: 'Ahmedabad',
    locality: 'Prahlad Nagar',
    category: 'COMMERCIAL',
    bhk: 'Commercial',
    carpetArea: '1,850 sq.ft.',
    priceCr: 2.15,
    priceDisplay: '₹2.15 Cr',
    reraId: 'PR/GJ/AHMEDABAD/AHMEDABAD CITY/AUDA/CAA11502/090923',
    possession: 'Ready Possession',
    tag: 'Grade-A · SG Highway Front',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'prop-5',
    title: 'Shela Courtyard Homes',
    developer: 'Surya Estates',
    city: 'Ahmedabad',
    locality: 'Shela',
    category: 'NEW LAUNCH',
    bhk: '3 BHK',
    carpetArea: '1,480 sq.ft.',
    priceCr: 1.08,
    priceDisplay: '₹1.08 Cr',
    reraId: 'PR/GJ/AHMEDABAD/SANAND/AUDA/RAA12611/140824',
    possession: 'Jun 2027',
    tag: 'Central Park · 65% Open',
    image:
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'prop-6',
    title: 'GIFT IFSC Skyline',
    developer: 'Aurelia Global',
    city: 'GIFT City',
    locality: 'SG Highway',
    category: 'BUY',
    bhk: '3 BHK',
    carpetArea: '1,740 sq.ft.',
    priceCr: 1.95,
    priceDisplay: '₹1.95 Cr',
    reraId: 'PR/GJ/GANDHINAGAR/GANDHINAGAR/GIFT/RAA12104/300124',
    possession: 'Mar 2026',
    tag: 'IFSC Walkable · River View',
    image:
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85',
  },
];

export const ADVISORY_SERVICES = [
  {
    index: '01',
    title: 'Curated Buying',
    subtitle: 'Shortlists Built Around Commute & RERA',
    description:
      'We inspect carpet-to-super-built-up ratios, builder delivery track records, and AUDA/RERA filings before you step onto a site.',
    points: ['Zero brokerage on new launches', 'Back-to-back single-day site tours', 'Side-by-side home loan comparison'],
  },
  {
    index: '02',
    title: 'Precision Selling',
    subtitle: 'Architectural Positioning & Vetted Buyers',
    description:
      'From architectural photography and floor-plan audits to qualified buyer screening and agreement-to-sale execution.',
    points: ['Comparable transaction benchmarking', 'Pre-verified HNI buyer network', 'End-to-end stamp duty & registration'],
  },
  {
    index: '03',
    title: 'NRI & GIFT City Desk',
    subtitle: 'Cross-Border Documentation & Repatriation',
    description:
      'Dedicated legal and CA coordination for POA execution, NRE/NRO funding, TDS Form 26QB compliance, and GIFT IFSC acquisitions.',
    points: ['Remote video site walkthroughs', 'Power of Attorney drafting support', 'FEMA & banking coordination'],
  },
];

export const MARKET_NOTES = [
  {
    tag: 'INFRASTRUCTURE',
    date: 'DEC 2026',
    title: 'Why Sindhu Bhavan Road & Ambli-Bopal still command peak end-user liquidity',
    excerpt:
      'With Metro Phase 2 connectivity and limited large-parcel zoning, 4 BHK+ low-density projects along SBR saw 14% YoY absorption.',
  },
  {
    tag: 'RERA AUDIT',
    date: 'NOV 2026',
    title: 'Decoding Carpet Area vs. Super Built-Up in Ahmedabad High-Rises',
    excerpt:
      'Why loading percentages vary between 36% and 48% across West Ahmedabad—and how to calculate true per-sq-ft value.',
  },
  {
    tag: 'GIFT CITY',
    date: 'OCT 2026',
    title: 'Rental yields in GIFT City vs. SG Highway: A 5-year institutional view',
    excerpt:
      'Examining IFSC banking expansion, residential supply pipelines, and furnished corporate lease demand through 2030.',
  },
];
