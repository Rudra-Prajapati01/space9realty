import {
  Building2,
  Home,
  IndianRupee,
  MapPin,
  Search,
  ShieldCheck,
} from 'lucide-react';
import {
  BHK_OPTIONS,
  BUDGET_OPTIONS,
  CITIES,
  POPULAR_LOCALITIES,
  SEARCH_TABS,
} from '../data/properties';

const TICKER_ITEMS = [
  'RERA-REGISTERED LISTINGS ONLY',
  'BACK-TO-BACK SITE VISITS ON ONE DAY',
  'LOAN OFFERS COMPARED SIDE BY SIDE',
  'NRI DOCUMENTATION SUPPORT',
  'AHMEDABAD · GANDHINAGAR · GIFT CITY',
];

export default function SwissHero({ filters, onChangeFilter, onSearch }) {
  const handleSelectLocalityChip = (loc) => {
    onChangeFilter('locality', filters.locality === loc ? 'Any locality' : loc);
    onSearch();
  };

  return (
    <section id="search" className="relative bg-[#F7F7F5] swiss-grid-bg">
      {/* Scrolling Marquee Ticker Strip immediately below 3D Hero */}
      <div className="bg-white border-y border-[#E5E5E2] py-3.5 overflow-hidden">
        <div className="animate-marquee">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center text-[11px] font-semibold uppercase tracking-[0.18em] text-[#111111] whitespace-nowrap"
            >
              <span className="px-4">{item}</span>
              <span className="text-[#D91E2A] font-bold">/</span>
            </span>
          ))}
        </div>
      </div>

      {/* Editorial Intro + Multi-Filter Property Search Section */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20 lg:py-24">
        {/* Top Kicker Badge */}
        <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#D91E2A] mb-5 sm:mb-6">
          <ShieldCheck className="w-4 h-4 shrink-0" />
          <span>AHMEDABAD · GANDHINAGAR · GIFT CITY</span>
        </div>

        {/* Headline + Subheadline + Trust Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end mb-10 sm:mb-12">
          <div className="lg:col-span-8">
            <h2 className="font-display font-bold text-[#111111] text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.05] tracking-[-0.03em]">
              Ahmedabad property, without the guesswork.
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[#5A5A5A] leading-relaxed max-w-2xl">
              We shortlist RERA-registered projects that fit your budget and
              commute, walk the sites with you, and handle the paperwork to
              registration.
            </p>
          </div>

          {/* Key Trust Metrics Row */}
          <div className="lg:col-span-4 grid grid-cols-3 gap-4 sm:gap-6 border-t lg:border-t-0 lg:border-l border-[#E5E5E2] pt-6 lg:pt-0 lg:pl-8">
            <div>
              <p className="font-display font-bold text-2xl sm:text-3xl text-[#111111] tracking-tight">
                500+
              </p>
              <p className="mt-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5A5A5A]">
                PROPERTIES LISTED
              </p>
            </div>
            <div>
              <p className="font-display font-bold text-2xl sm:text-3xl text-[#111111] tracking-tight">
                12+
              </p>
              <p className="mt-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5A5A5A]">
                LOCALITIES COVERED
              </p>
            </div>
            <div>
              <p className="font-display font-bold text-2xl sm:text-3xl text-[#111111] tracking-tight">
                800+
              </p>
              <p className="mt-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5A5A5A]">
                FAMILIES MOVED IN
              </p>
            </div>
          </div>
        </div>

        {/* Tabbed Multi-Filter Search Bar */}
        <div>
          {/* Top Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 mb-0">
            {SEARCH_TABS.map((tab) => {
              const isActive = filters.category === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => onChangeFilter('category', tab)}
                  className={`px-4 sm:px-5 py-2.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#111111] text-white'
                      : 'bg-white text-[#5A5A5A] border border-b-0 border-[#E2E2DF] hover:text-[#111111]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {/* Unified White Horizontal Filter Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onSearch();
            }}
            className="bg-white border border-[#E2E2DF] shadow-[0_10px_30px_rgba(17,17,17,0.04)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12"
          >
            {/* 1. CITY */}
            <label className="lg:col-span-2 flex flex-col justify-center px-4 sm:px-5 py-3.5 border-b sm:border-r border-[#E2E2DF] cursor-pointer">
              <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5A5A5A] mb-1">
                <Building2 className="w-3.5 h-3.5 text-[#D91E2A]" />
                CITY
              </span>
              <select
                value={filters.city}
                onChange={(e) => onChangeFilter('city', e.target.value)}
                className="bg-transparent text-sm font-semibold text-[#111111] focus:outline-none cursor-pointer"
              >
                {CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>

            {/* 2. LOCALITY */}
            <label className="lg:col-span-3 flex flex-col justify-center px-4 sm:px-5 py-3.5 border-b lg:border-r border-[#E2E2DF] cursor-pointer">
              <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5A5A5A] mb-1">
                <MapPin className="w-3.5 h-3.5 text-[#D91E2A]" />
                LOCALITY
              </span>
              <select
                value={filters.locality}
                onChange={(e) => onChangeFilter('locality', e.target.value)}
                className="bg-transparent text-sm font-semibold text-[#111111] focus:outline-none cursor-pointer"
              >
                <option value="Any locality">Any locality</option>
                {POPULAR_LOCALITIES.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </label>

            {/* 3. BHK */}
            <label className="lg:col-span-2 flex flex-col justify-center px-4 sm:px-5 py-3.5 border-b sm:border-b-0 sm:border-r border-[#E2E2DF] cursor-pointer">
              <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5A5A5A] mb-1">
                <Home className="w-3.5 h-3.5 text-[#D91E2A]" />
                BHK
              </span>
              <select
                value={filters.bhk}
                onChange={(e) => onChangeFilter('bhk', e.target.value)}
                className="bg-transparent text-sm font-semibold text-[#111111] focus:outline-none cursor-pointer"
              >
                {BHK_OPTIONS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </label>

            {/* 4. BUDGET */}
            <label className="lg:col-span-3 flex flex-col justify-center px-4 sm:px-5 py-3.5 border-b sm:border-b-0 lg:border-r border-[#E2E2DF] cursor-pointer">
              <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5A5A5A] mb-1">
                <IndianRupee className="w-3.5 h-3.5 text-[#D91E2A]" />
                BUDGET
              </span>
              <select
                value={filters.budget}
                onChange={(e) => onChangeFilter('budget', e.target.value)}
                className="bg-transparent text-sm font-semibold text-[#111111] focus:outline-none cursor-pointer"
              >
                {BUDGET_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>

            {/* Search CTA */}
            <button
              type="submit"
              className="sm:col-span-2 lg:col-span-2 bg-[#D91E2A] hover:bg-[#B81620] text-white font-semibold text-sm flex items-center justify-center gap-2 py-4 lg:py-0 transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span>Search</span>
            </button>
          </form>

          {/* Popular Localities Quick-Filter Chips */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5A5A5A] mr-1">
              POPULAR
            </span>
            {POPULAR_LOCALITIES.map((loc) => {
              const isSelected = filters.locality === loc;
              return (
                <button
                  key={loc}
                  type="button"
                  onClick={() => handleSelectLocalityChip(loc)}
                  className={`px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#111111] text-white border-[#111111]'
                      : 'bg-white text-[#111111] border-[#E5E5E2] hover:border-[#111111]'
                  }`}
                >
                  {loc}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
