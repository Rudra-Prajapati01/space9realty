import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: '3D Tour', target: '#hero' },
  { label: 'Listings', target: '#properties' },
  { label: 'Advisory', target: '#advisory' },
  { label: 'Market Notes', target: '#market-notes' },
];

export default function Navbar({ onBookVisit }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollTo = (id) => {
    setMobileOpen(false);
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 md:px-12 py-4 sm:py-5 flex items-center justify-between mix-blend-difference text-white pointer-events-none">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="pointer-events-auto font-display text-xs sm:text-sm md:text-base font-semibold tracking-[0.26em] uppercase"
        >
          Aurelia
        </a>

        <nav className="hidden md:flex items-center gap-8 lg:gap-10 text-xs uppercase tracking-[0.18em] font-medium pointer-events-auto">
          {NAV_LINKS.map((link) => (
            <button
              key={link.target}
              type="button"
              onClick={() => scrollTo(link.target)}
              className="hover:opacity-60 transition-opacity cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="pointer-events-auto flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onBookVisit('General Consultation')}
            className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.18em] font-medium border border-white/40 rounded-full px-3.5 sm:px-4 py-1.5 sm:py-2 hover:bg-white hover:text-black transition-colors cursor-pointer"
          >
            <span>Book Visit</span>
            <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-8 h-8 rounded-full border border-white/40 hover:bg-white hover:text-black transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        className={`md:hidden fixed inset-0 z-40 bg-[#0B0B0A]/95 backdrop-blur-md text-[#F6F4EF] flex flex-col justify-between px-6 pt-24 pb-10 transition-all duration-300 ${
          mobileOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <nav className="flex flex-col divide-y divide-white/10">
          {NAV_LINKS.map((link, idx) => (
            <button
              key={link.target}
              type="button"
              onClick={() => scrollTo(link.target)}
              className="py-5 flex items-center justify-between text-left font-display text-2xl tracking-[-0.02em] cursor-pointer"
            >
              <span>{link.label}</span>
              <span className="font-mono text-xs text-[#D91E2A]">
                0{idx + 1}
              </span>
            </button>
          ))}
        </nav>

        <div className="border-t border-white/15 pt-6 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-white/60">
          <span>+91 98765 43210</span>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onBookVisit('General Consultation');
            }}
            className="text-[#D91E2A] font-semibold cursor-pointer"
          >
            Book Visit →
          </button>
        </div>
      </div>
    </>
  );
}
