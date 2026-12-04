import React from 'react';
import { ArrowRight } from 'lucide-react';

interface DriftingSectionProps {
  onLearnMore: () => void;
}

export function DriftingSection({ onLearnMore }: DriftingSectionProps) {
  return (
    <section className="py-10 sm:py-14">
      <div className="max-w-[1140px] mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left editorial copy */}
          <div className="lg:col-span-5">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight leading-tight text-balance">
              The Art of Drifting
            </h2>

            <p className="mt-4 text-sm sm:text-[15px] text-slate-300/85 leading-relaxed max-w-md">
              One of the most mesmerizing qualities of jellyfish is the way they move.
              By rhythmically contracting and relaxing their bell-shaped bodies, they
              create a gentle pulsing motion that propels them through the water.
            </p>

            <button
              type="button"
              onClick={onLearnMore}
              className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.12em] text-sky-400 hover:text-sky-300 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm cursor-pointer"
            >
              <span>LEARN MORE</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Right wide iridescent jellyfish banner */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-sky-400/25 bg-[#041b3d] overflow-hidden aspect-video">
              <img
                src={`${import.meta.env.BASE_URL}src/assets/images/drifting_jellyfish_hd_1796297264028.jpg`}
                alt="Two iridescent violet and pink jellyfish pulsing forward through deep blue water"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
