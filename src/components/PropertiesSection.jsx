import { ArrowUpRight, CheckCircle2, MapPin, RotateCcw, ShieldCheck } from 'lucide-react';
import { PROPERTIES } from '../data/properties';

function matchesBudget(priceCr, budgetValue) {
  if (!budgetValue || budgetValue === 'any') return true;
  if (budgetValue === 'under-1.2') return priceCr < 1.2;
  if (budgetValue === '1.2-2.5') return priceCr >= 1.2 && priceCr <= 2.5;
  if (budgetValue === '2.5-5') return priceCr > 2.5 && priceCr <= 5;
  if (budgetValue === '5-plus') return priceCr > 5;
  return true;
}

export default function PropertiesSection({ filters, onResetFilters, onBookVisit }) {
  const filtered = PROPERTIES.filter((prop) => {
    if (filters.category && filters.category !== 'BUY' && prop.category !== filters.category) {
      return false;
    }
    if (filters.city && filters.city !== 'All cities' && prop.city !== filters.city) {
      return false;
    }
    if (
      filters.locality &&
      filters.locality !== 'Any locality' &&
      prop.locality !== filters.locality
    ) {
      return false;
    }
    if (filters.bhk && filters.bhk !== 'Any' && prop.bhk !== filters.bhk) {
      return false;
    }
    if (!matchesBudget(prop.priceCr, filters.budget)) {
      return false;
    }
    return true;
  });

  const hasActiveFilters =
    filters.category !== 'BUY' ||
    filters.city !== 'All cities' ||
    filters.locality !== 'Any locality' ||
    filters.bhk !== 'Any' ||
    filters.budget !== 'any';

  return (
    <section
      id="properties"
      className="bg-[#F7F7F5] swiss-grid-bg py-16 sm:py-24 border-b border-[#E5E5E2]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E5E5E2] mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D91E2A] mb-3">
              <ShieldCheck className="w-4 h-4" />
              <span>RERA-VERIFIED INVENTORY</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.03em] text-[#111111]">
              Featured RERA-Verified Properties
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5A5A5A]">
              Showing {filtered.length} of {PROPERTIES.length} projects
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center gap-1.5 bg-white border border-[#E5E5E2] hover:border-[#111111] px-3.5 py-2 text-xs font-semibold text-[#111111] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#D91E2A]" />
                <span>Reset filters</span>
              </button>
            )}
          </div>
        </div>

        {/* Property Cards Grid */}
        {filtered.length === 0 ? (
          <div className="bg-white border border-[#E5E5E2] p-10 text-center">
            <p className="font-display font-bold text-xl text-[#111111]">
              No exact matches for the selected filters.
            </p>
            <p className="mt-2 text-sm text-[#5A5A5A]">
              Reset your filters or book a private consultation for off-market
              RERA shortlists.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-5 inline-flex items-center gap-2 bg-[#D91E2A] hover:bg-[#B81620] text-white text-xs font-semibold uppercase tracking-[0.14em] px-5 py-3 transition-colors cursor-pointer"
            >
              <span>View all verified projects</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filtered.map((prop) => (
              <article
                key={prop.id}
                className="group bg-white border border-[#E5E5E2] flex flex-col justify-between transition-shadow hover:shadow-[0_14px_34px_rgba(17,17,17,0.06)]"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAEAE6]">
                    <img
                      src={prop.image}
                      alt={prop.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 bg-[#111111] text-white text-[10px] font-semibold uppercase tracking-[0.16em] px-2.5 py-1">
                      {prop.category}
                    </span>
                    <span className="absolute top-3 right-3 bg-white/95 text-[#111111] text-[10px] font-semibold uppercase tracking-[0.12em] px-2.5 py-1 border border-[#E5E5E2]">
                      {prop.possession}
                    </span>
                  </div>

                  <div className="p-5 sm:p-6">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-[#5A5A5A] mb-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#D91E2A] shrink-0" />
                      <span>
                        {prop.locality}, {prop.city}
                      </span>
                    </div>

                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display font-bold text-xl text-[#111111] tracking-[-0.02em]">
                        {prop.title}
                      </h3>
                      <span className="font-display font-bold text-lg text-[#D91E2A] whitespace-nowrap">
                        {prop.priceDisplay}
                      </span>
                    </div>

                    <p className="mt-1 text-xs text-[#5A5A5A]">
                      {prop.developer} · {prop.tag}
                    </p>

                    <div className="mt-4 pt-4 border-t border-[#EAEAE6] grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <span className="block text-[10px] uppercase tracking-[0.14em] text-[#5A5A5A]">
                          Configuration
                        </span>
                        <span className="font-semibold text-[#111111]">
                          {prop.bhk}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[10px] uppercase tracking-[0.14em] text-[#5A5A5A]">
                          RERA Carpet
                        </span>
                        <span className="font-semibold text-[#111111]">
                          {prop.carpetArea}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 bg-[#F7F7F5] border border-[#E5E5E2] px-3 py-2 flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D91E2A] shrink-0" />
                      <span className="font-mono text-[10px] text-[#5A5A5A] truncate">
                        RERA: {prop.reraId}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 sm:pb-6">
                  <button
                    type="button"
                    onClick={() => onBookVisit(prop.title)}
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#D91E2A] hover:bg-[#B81620] text-white text-xs font-semibold uppercase tracking-[0.14em] py-3.5 transition-colors cursor-pointer"
                  >
                    <span>Book a site visit</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
