import { ArrowUpRight, Check, Phone } from 'lucide-react';
import { ADVISORY_SERVICES, MARKET_NOTES } from '../data/properties';

export default function AdvisoryAndNotes({ onBookVisit }) {
  return (
    <>
      {/* Buy / Sell / NRI Advisory */}
      <section
        id="advisory"
        className="bg-white py-16 sm:py-24 border-b border-[#E5E5E2]"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D91E2A] mb-3">
                END-TO-END REPRESENTATION
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.03em] text-[#111111]">
                Buy, Sell & NRI Advisory
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-[#5A5A5A] leading-relaxed">
              Structured like an institutional real estate desk—transparent
              comparables, RERA due diligence, and single-window loan &amp;
              registration support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {ADVISORY_SERVICES.map((item) => (
              <article
                key={item.index}
                className="bg-[#F7F7F5] border border-[#E5E5E2] p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#E5E5E2] pb-4 mb-6">
                    <span className="font-mono text-xs font-bold text-[#D91E2A]">
                      /{item.index}
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5A5A5A]">
                      AURELIA DESK
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-2xl text-[#111111] tracking-[-0.02em]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#D91E2A]">
                    {item.subtitle}
                  </p>
                  <p className="mt-4 text-sm text-[#5A5A5A] leading-relaxed">
                    {item.description}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {item.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 text-xs font-medium text-[#111111]"
                      >
                        <Check className="w-4 h-4 text-[#D91E2A] shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onBookVisit(item.title)}
                  className="mt-8 inline-flex items-center justify-between w-full bg-white border border-[#E5E5E2] hover:border-[#111111] px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#111111] transition-colors cursor-pointer"
                >
                  <span>Speak with an Advisor</span>
                  <ArrowUpRight className="w-4 h-4 text-[#D91E2A]" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Market Notes */}
      <section
        id="market-notes"
        className="bg-[#F7F7F5] swiss-grid-bg py-16 sm:py-24 border-b border-[#E5E5E2]"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E5E5E2] mb-10">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D91E2A] mb-2">
                RESEARCH &amp; INTELLIGENCE
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] text-[#111111]">
                Market Notes
              </h2>
            </div>
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5A5A5A]">
              Ahmedabad · Gandhinagar · GIFT City
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {MARKET_NOTES.map((note) => (
              <article
                key={note.title}
                className="bg-white border border-[#E5E5E2] p-6 sm:p-7 flex flex-col justify-between hover:border-[#111111] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.16em] mb-4">
                    <span className="text-[#D91E2A]">{note.tag}</span>
                    <span className="text-[#5A5A5A]">{note.date}</span>
                  </div>
                  <h3 className="font-display font-bold text-lg sm:text-xl text-[#111111] leading-snug tracking-[-0.02em]">
                    {note.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#5A5A5A] leading-relaxed">
                    {note.excerpt}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onBookVisit(`Market Brief: ${note.tag}`)}
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#111111] hover:text-[#D91E2A] transition-colors cursor-pointer"
                >
                  <span>Request Full Dossier</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Clean Light Architectural Footer */}
      <footer className="bg-white text-[#111111] border-t border-[#E5E5E2] pt-16 pb-10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#E5E5E2]">
            <div className="md:col-span-5">
              <div className="flex items-center gap-2.5 mb-4">
                <span className="w-7 h-7 bg-[#D91E2A] flex items-center justify-center text-white font-display font-bold text-xs">
                  A
                </span>
                <span className="font-display font-bold text-lg tracking-[-0.02em] text-[#111111]">
                  AURELIA <span className="font-medium text-[#5A5A5A]">Realty</span>
                </span>
              </div>
              <p className="text-sm text-[#5A5A5A] leading-relaxed max-w-md">
                RERA-registered real estate advisory serving Ahmedabad,
                Gandhinagar, and GIFT City. Back-to-back site visits, loan
                comparisons, and registration handled end-to-end.
              </p>
              <a
                href="tel:+919876543210"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#111111] hover:text-[#D91E2A] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#D91E2A]" />
                <span>+91 98765 43210</span>
              </a>
            </div>

            <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-xs">
              <div>
                <p className="uppercase tracking-[0.18em] text-[#5A5A5A] mb-3 font-semibold">
                  Explore
                </p>
                <ul className="space-y-2.5 text-[#111111]">
                  <li>
                    <a href="#hero" className="hover:text-[#D91E2A]">
                      3D Walkthrough
                    </a>
                  </li>
                  <li>
                    <a href="#search" className="hover:text-[#D91E2A]">
                      Property Search
                    </a>
                  </li>
                  <li>
                    <a href="#properties" className="hover:text-[#D91E2A]">
                      RERA Listings
                    </a>
                  </li>
                  <li>
                    <a href="#advisory" className="hover:text-[#D91E2A]">
                      NRI Advisory
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <p className="uppercase tracking-[0.18em] text-[#5A5A5A] mb-3 font-semibold">
                  Key Corridors
                </p>
                <ul className="space-y-2.5 text-[#111111]">
                  <li>Sindhu Bhavan Road</li>
                  <li>SG Highway &amp; Bodakdev</li>
                  <li>Thaltej &amp; Science City</li>
                  <li>GIFT City IFSC</li>
                </ul>
              </div>

              <div>
                <p className="uppercase tracking-[0.18em] text-[#5A5A5A] mb-3 font-semibold">
                  Office
                </p>
                <p className="text-[#111111] leading-relaxed">
                  Monolith One, 9th Floor,
                  <br />
                  Sindhu Bhavan Road,
                  <br />
                  Ahmedabad 380054
                </p>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] uppercase tracking-[0.16em] text-[#5A5A5A]">
            <span>© 2026 AURELIA Realty · Gujarat RERA Registered</span>
            <span>Ahmedabad · Gandhinagar · GIFT City</span>
          </div>
        </div>
      </footer>
    </>
  );
}
