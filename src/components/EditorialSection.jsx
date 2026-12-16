import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EDITORIAL_CHAPTERS } from '../data/properties';

gsap.registerPlugin(ScrollTrigger);

export default function EditorialSection() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { y: 48, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 82%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="editorial"
      ref={sectionRef}
      className="relative bg-[#F6F4EF] text-[#111110] border-t border-[#111110]/10 py-24 md:py-36 px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
        {/* Left Sticky Column */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#B89B72] font-medium mb-4">
            Our Philosophy
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.035em] leading-[1.02]">
            Real Estate,
            <br />
            Reimagined.
          </h2>
          <p className="mt-6 text-base md:text-lg text-[#6E6B64] leading-relaxed max-w-md">
            We treat every residence as an enduring work of spatial craft—uniting
            architectural provenance, quiet discretion, and institutional-grade
            advisory.
          </p>

          <div className="mt-10 pt-8 border-t border-[#111110]/15 grid grid-cols-2 gap-6 max-w-sm">
            <div>
              <p className="font-display text-2xl md:text-3xl font-semibold tracking-tight">
                $4.2B
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#6E6B64]">
                Advisory Volume
              </p>
            </div>
            <div>
              <p className="font-display text-2xl md:text-3xl font-semibold tracking-tight">
                18
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#6E6B64]">
                Global Markets
              </p>
            </div>
          </div>
        </div>

        {/* Right Scrolling Editorial Column */}
        <div className="lg:col-span-7 flex flex-col gap-20 md:gap-28">
          {EDITORIAL_CHAPTERS.map((chapter, idx) => (
            <article
              key={chapter.number}
              ref={(el) => {
                cardsRef.current[idx] = el;
              }}
              className="group"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E5E0D5]">
                <img
                  src={chapter.image}
                  alt={chapter.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#6E6B64]">
                <span>{chapter.caption}</span>
                <span className="text-[#111110] font-medium">
                  {chapter.stat}
                </span>
              </div>

              <div className="mt-6 flex items-baseline gap-4">
                <span className="font-mono text-xs text-[#B89B72]">
                  /{chapter.number}
                </span>
                <h3 className="font-display text-2xl md:text-3xl font-semibold tracking-[-0.025em]">
                  {chapter.title}
                </h3>
              </div>

              <p className="mt-4 text-base text-[#6E6B64] leading-relaxed max-w-2xl pl-0 md:pl-9">
                {chapter.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
