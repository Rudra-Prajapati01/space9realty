import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SHOWCASE_MODES } from '../data/properties';

export default function InteractiveShowcase() {
  const [activeId, setActiveId] = useState(SHOWCASE_MODES[0].id);
  const activeMode =
    SHOWCASE_MODES.find((m) => m.id === activeId) || SHOWCASE_MODES[0];

  return (
    <section
      id="showcase"
      className="relative bg-[#0B0B0A] text-[#F6F4EF] py-24 md:py-36 px-6 md:px-12 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/15 pb-8 mb-14 md:mb-20 gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#B89B72] mb-3">
              Bespoke Representation
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-semibold tracking-[-0.03em]">
              Every Threshold, Covered
            </h2>
          </div>
          <p className="text-sm text-white/60 max-w-sm leading-relaxed">
            Hover or select a discipline to preview our private client
            representation across acquisitions, dispositions, and seasonal
            leases.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Interactive Buy / Sell / Rent Triggers */}
          <div className="lg:col-span-6 flex flex-col divide-y divide-white/10">
            {SHOWCASE_MODES.map((mode) => {
              const isActive = mode.id === activeId;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onMouseEnter={() => setActiveId(mode.id)}
                  onFocus={() => setActiveId(mode.id)}
                  onClick={() => setActiveId(mode.id)}
                  className="group text-left py-8 md:py-10 transition-colors cursor-pointer focus:outline-none"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="flex items-baseline gap-5">
                      <span
                        className={`font-mono text-xs transition-colors duration-300 ${
                          isActive ? 'text-[#B89B72]' : 'text-white/30'
                        }`}
                      >
                        {mode.index}
                      </span>
                      <span
                        className={`font-display text-5xl sm:text-6xl md:text-7xl font-semibold tracking-[-0.04em] transition-all duration-300 ${
                          isActive
                            ? 'text-[#F6F4EF] translate-x-2'
                            : 'text-white/25 group-hover:text-white/60'
                        }`}
                      >
                        {mode.label}
                      </span>
                    </div>

                    <ArrowUpRight
                      className={`w-6 h-6 transition-all duration-300 ${
                        isActive
                          ? 'text-[#B89B72] opacity-100 translate-x-0'
                          : 'text-white/25 opacity-40 -translate-x-2'
                      }`}
                    />
                  </div>

                  <div
                    className={`grid transition-all duration-500 ease-out ${
                      isActive
                        ? 'grid-rows-[1fr] opacity-100 mt-5'
                        : 'grid-rows-[0fr] opacity-0 mt-0'
                    }`}
                  >
                    <div className="overflow-hidden pl-9">
                      <p className="text-xs uppercase tracking-[0.2em] text-[#B89B72] mb-2">
                        {mode.subtitle}
                      </p>
                      <p className="text-sm md:text-base text-white/70 leading-relaxed max-w-md">
                        {mode.description}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#F6F4EF] border-b border-[#B89B72] pb-1">
                        {mode.cta}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Dynamic Preview Image */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#141413]">
              {SHOWCASE_MODES.map((mode) => {
                const isActive = mode.id === activeId;
                return (
                  <img
                    key={mode.id}
                    src={mode.image}
                    alt={`${mode.label} architectural preview`}
                    loading="lazy"
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out will-change-transform ${
                      isActive
                        ? 'opacity-100 scale-100 z-10'
                        : 'opacity-0 scale-105 z-0 pointer-events-none'
                    }`}
                  />
                );
              })}

              <div className="absolute inset-0 z-20 bg-gradient-to-t from-[#0B0B0A]/85 via-transparent to-transparent pointer-events-none" />

              <div className="absolute bottom-6 left-6 right-6 z-30 flex items-end justify-between gap-4 pointer-events-none">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.24em] text-[#B89B72]">
                    {activeMode.location}
                  </p>
                  <p className="mt-1 font-display text-xl md:text-2xl font-medium text-[#F6F4EF]">
                    {activeMode.subtitle}
                  </p>
                </div>
                <span className="font-mono text-xs text-white/60">
                  {activeMode.index} / 03
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
