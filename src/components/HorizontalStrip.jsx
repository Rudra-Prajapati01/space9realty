import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { FEATURED_RESIDENCES } from '../data/properties';

gsap.registerPlugin(ScrollTrigger);

export default function HorizontalStrip() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      const getScrollAmount = () =>
        -(track.scrollWidth - window.innerWidth + 96);

      gsap.to(track, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.max(track.scrollWidth - window.innerWidth, 600)}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="residences"
      ref={sectionRef}
      className="relative h-[100dvh] w-full overflow-hidden bg-[#F6F4EF] text-[#111110] flex flex-col justify-between py-12 md:py-16"
    >
      {/* Top Bar */}
      <div className="px-6 md:px-12 flex items-end justify-between border-b border-[#111110]/10 pb-5">
        <div>
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#6E6B64] mb-2">
            Signature Portfolio
          </p>
          <h2 className="font-display text-2xl md:text-4xl font-semibold tracking-[-0.03em]">
            Selected Architectural Works
          </h2>
        </div>
        <span className="hidden sm:inline-block text-xs uppercase tracking-[0.2em] text-[#6E6B64]">
          01 — 05 / Global Listings
        </span>
      </div>

      {/* Horizontal Track */}
      <div className="flex-1 flex items-center overflow-visible">
        <div
          ref={trackRef}
          className="flex items-center gap-8 md:gap-12 pl-6 md:pl-12 pr-12 will-change-transform"
        >
          {FEATURED_RESIDENCES.map((item) => (
            <article
              key={item.id}
              className="group relative flex-shrink-0 w-[82vw] sm:w-[60vw] md:w-[44vw] lg:w-[36vw] flex flex-col"
            >
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#E5E0D5]">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-[#0B0B0A]/80 backdrop-blur-sm text-[#F6F4EF] px-3 py-1 text-[10px] uppercase tracking-[0.22em]">
                  {item.tag}
                </div>
                <div className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-[#F6F4EF] text-[#111110] flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>

              <div className="mt-5 flex items-start justify-between gap-4 border-t border-[#111110]/15 pt-4">
                <div>
                  <div className="flex items-center gap-2.5 text-[11px] uppercase tracking-[0.2em] text-[#6E6B64]">
                    <span>{item.id}</span>
                    <span>·</span>
                    <span>{item.location}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-xl md:text-2xl font-semibold tracking-[-0.02em]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#6E6B64]">{item.specs}</p>
                </div>

                <span className="font-display text-sm md:text-base font-semibold tracking-tight whitespace-nowrap">
                  {item.price}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Bottom Rule */}
      <div className="px-6 md:px-12 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#6E6B64]">
        <span>Private Dossiers Available Upon Request</span>
        <span>Keep Scrolling →</span>
      </div>
    </section>
  );
}
