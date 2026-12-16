import { useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';

export default function SiteVisitModal({ project, onClose }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!project) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Schedule Site Visit"
    >
      <div className="bg-white border border-[#E5E5E2] w-full max-w-md p-6 sm:p-8 relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center border border-[#E5E5E2] text-[#111111] hover:border-[#111111] cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <CheckCircle2 className="w-10 h-10 text-[#D91E2A] mx-auto mb-3" />
            <h3 className="font-display font-bold text-2xl text-[#111111]">
              Site Visit Requested
            </h3>
            <p className="mt-2 text-sm text-[#5A5A5A] leading-relaxed">
              Thank you, <span className="font-semibold text-[#111111]">{name}</span>.
              Our Ahmedabad advisor will call{' '}
              <span className="font-semibold text-[#111111]">{phone}</span>{' '}
              shortly to confirm your tour for{' '}
              <span className="font-semibold text-[#111111]">{project}</span>.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 w-full bg-[#111111] text-white text-xs font-semibold uppercase tracking-[0.14em] py-3.5 cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D91E2A] mb-1.5">
              AURELIA PRIVATE TOUR
            </p>
            <h3 className="font-display font-bold text-2xl text-[#111111] tracking-[-0.02em]">
              Schedule Site Visit
            </h3>
            <p className="mt-1 text-xs text-[#5A5A5A]">
              Project / Brief:{' '}
              <span className="font-semibold text-[#111111]">{project}</span>
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5A5A5A] mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Aarav Patel"
                  className="w-full border border-[#E5E5E2] px-3.5 py-2.5 text-sm text-[#111111] focus:outline-none focus:border-[#111111]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5A5A5A] mb-1.5">
                  Phone / WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full border border-[#E5E5E2] px-3.5 py-2.5 text-sm text-[#111111] focus:outline-none focus:border-[#111111]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5A5A5A] mb-1.5">
                  Preferred Date
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full border border-[#E5E5E2] px-3.5 py-2.5 text-sm text-[#111111] focus:outline-none focus:border-[#111111]"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#D91E2A] hover:bg-[#B81620] text-white text-xs font-semibold uppercase tracking-[0.14em] py-3.5 transition-colors cursor-pointer"
              >
                Confirm Site Visit
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
