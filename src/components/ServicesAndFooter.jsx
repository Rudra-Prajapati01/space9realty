import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES_GRID } from '../data/properties';

gsap.registerPlugin(ScrollTrigger);

export default function ServicesAndFooter() {
  const gridRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRefs.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: grid,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, grid);

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* 3-Card Vertical Services Grid */}
      <section
        id="services"
        ref={gridRef}
        className="bg-[#F6F4EF] text-[#111110] py-24 md:py-36 px-6 md:px-12"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-20">
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#B89B72] mb-3">
                Integrated Advisory
              </p>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em]">
                Beyond the Transaction
              </h2>
            </div>
            <p className="text-sm md:text-base text-[#6E6B64] max-w-md leading-relaxed">
              Dedicated specialists across private lending, estate stewardship,
              and landmark commercial acquisitions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {SERVICES_GRID.map((service, idx) => (
              <article
                key={service.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="group flex flex-col cursor-pointer"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#E5E0D5]">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0A]/65 via-transparent to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500" />
                  <div className="absolute top-5 left-5 right-5 flex items-center justify-between text-[#F6F4EF]">
                    <span className="font-mono text-xs tracking-widest">
                      {service.index}
                    </span>
                    <span className="w-9 h-9 rounded-full border border-white/40 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors duration-300">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                  <div className="absolute bottom-6 left-6 right-6 text-[#F6F4EF]">
                    <p className="text-[11px] uppercase tracking-[0.22em] text-[#B89B72]">
                      {service.subtitle}
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl md:text-3xl font-semibold tracking-[-0.02em]">
                      {service.title}
                    </h3>
                  </div>
                </div>

                <p className="mt-5 text-sm text-[#6E6B64] leading-relaxed">
                  {service.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Giant Typographic Footer */}
      <footer
        id="footer"
        className="bg-[#0B0B0A] text-[#F6F4EF] pt-20 md:pt-28 pb-10 px-6 md:px-12 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/15">
            <div className="md:col-span-5">
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#B89B72] mb-4">
                Private Client Desk
              </p>
              <h3 className="font-display text-2xl md:text-3xl font-medium tracking-[-0.02em] leading-snug max-w-md">
                Acquire, divest, or commission your next architectural
                residence.
              </h3>
              <a
                href="mailto:concierge@aureliaestates.com"
                className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] border border-white/30 rounded-full px-6 py-3 hover:bg-[#F6F4EF] hover:text-[#0B0B0A] transition-colors"
              >
                <span>concierge@aureliaestates.com</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-white/40 mb-4">
                  Navigation
                </p>
                <ul className="space-y-2.5 text-white/80">
                  <li>
                    <a
                      href="#residences"
                      className="hover:text-[#B89B72] transition-colors"
                    >
                      Residences
                    </a>
                  </li>
                  <li>
                    <a
                      href="#editorial"
                      className="hover:text-[#B89B72] transition-colors"
                    >
                      Philosophy
                    </a>
                  </li>
                  <li>
                    <a
                      href="#showcase"
                      className="hover:text-[#B89B72] transition-colors"
                    >
                      Buy / Sell / Rent
                    </a>
                  </li>
                  <li>
                    <a
                      href="#services"
                      className="hover:text-[#B89B72] transition-colors"
                    >
                      Advisory
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-white/40 mb-4">
                  Offices
                </p>
                <ul className="space-y-2.5 text-white/80">
                  <li>New York — SoHo</li>
                  <li>Los Angeles — Beverly Hills</li>
                  <li>Aspen — Red Mountain</li>
                  <li>Zurich — Paradeplatz</li>
                </ul>
              </div>

              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-white/40 mb-4">
                  Social
                </p>
                <ul className="space-y-2.5 text-white/80">
                  <li>Instagram</li>
                  <li>Architectural Digest</li>
                  <li>LinkedIn</li>
                  <li>Private Journal</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Giant Typographic Wordmark */}
          <div className="pt-10 pb-6 select-none">
            <p className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.82] text-[18.5vw] md:text-[15.2vw] text-center text-[#F6F4EF] whitespace-nowrap">
              AURELIA
            </p>
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] uppercase tracking-[0.2em] text-white/45">
            <span>© 2026 Aurelia Architectural Real Estate</span>
            <span>All Rights Reserved · Equal Housing Opportunity</span>
          </div>
        </div>
      </footer>
    </>
  );
}
