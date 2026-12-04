import React from 'react';
import { ArrowRight, Heart } from 'lucide-react';

interface ImpactBannerProps {
  onDonateNow: () => void;
}

export function ImpactBanner({ onDonateNow }: ImpactBannerProps) {
  return (
    <section aria-label="Ocean conservation support" className="py-6 sm:py-8">
      <div className="max-w-[1140px] mx-auto px-6 sm:px-8">
        <div className="rounded-2xl border border-sky-300/15 bg-gradient-to-r from-[#172c46] via-[#0e223d] to-[#081a32] px-6 sm:px-8 py-6 sm:py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-white/15 bg-white/[0.06] flex items-center justify-center shrink-0">
              <Heart className="w-5 h-5 text-slate-100" />
            </div>

            <div>
              <h2 className="font-display font-bold text-lg sm:text-xl text-white tracking-tight">
                You Can Make an Impact
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-300/85">
                Support ocean research, conservation, and education.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onDonateNow}
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#2f7df6] hover:bg-[#3f8bf9] text-white text-xs font-semibold tracking-[0.08em] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 cursor-pointer"
          >
            <span>DONATE NOW</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
