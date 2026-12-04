import React from 'react';
import { Play, ArrowRight } from 'lucide-react';
import { JellyfishBadgeIcon } from './Icons';

interface HeroSectionProps {
  onExploreNow: () => void;
  onWatchVideo: () => void;
  onLearnMoreFact: () => void;
}

export function HeroSection({
  onExploreNow,
  onWatchVideo,
  onLearnMoreFact,
}: HeroSectionProps) {
  return (
    <section id="welcome" className="pt-8 pb-10 sm:pt-12 sm:pb-12">
      <div className="max-w-[1140px] mx-auto px-6 sm:px-8">
        <p className="text-[11px] font-semibold tracking-[0.18em] text-sky-400/80 mb-5 flex items-center gap-2">
          <span aria-hidden="true" className="inline-block w-[2px] h-3.5 bg-sky-400/70" />
          <span>WELCOME TO OCEANSPHERE</span>
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
          {/* Left column: JELLY display + intro + CTAs */}
          <div className="lg:col-span-5 relative z-10">
            <h1 className="font-display font-black text-white tracking-[-0.02em] leading-[0.92] text-6xl sm:text-7xl xl:text-[5.25rem]">
              JELLY
              <span className="lg:hidden">FISH</span>
            </h1>

            <p className="mt-5 font-display font-medium text-lg sm:text-xl text-slate-100 leading-snug max-w-md text-balance">
              Pulse of the Deep: Discovering the Enchanting World of Jellyfish
            </p>

            <p className="mt-4 text-sm text-slate-300/85 leading-relaxed max-w-md">
              Beneath the ocean&apos;s shimmering surface drifts one of nature&apos;s most
              captivating creatures—the jellyfish. With their graceful movements,
              translucent bodies, and mesmerizing glow, these ancient animals have
              fascinated scientists and ocean lovers for centuries.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onExploreNow}
                className="px-6 py-3 rounded-full bg-[#2f7df6] hover:bg-[#3f8bf9] text-white text-xs font-semibold tracking-[0.08em] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 cursor-pointer"
              >
                EXPLORE NOW
              </button>

              <button
                type="button"
                onClick={onWatchVideo}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-slate-400/40 hover:border-slate-200/70 hover:bg-white/5 text-slate-100 text-xs font-semibold tracking-[0.08em] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 cursor-pointer"
              >
                <span className="inline-flex items-center justify-center w-4 h-4 rounded-full border border-slate-300/80">
                  <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
                </span>
                <span>WATCH VIDEO</span>
              </button>
            </div>
          </div>

          {/* Center column: Luminous Hero Jellyfish pair */}
          <div className="lg:col-span-4 flex justify-center items-center relative">
            <div className="relative w-[270px] sm:w-[320px] lg:w-full max-w-[360px] aspect-[3/4]">
              <img
                src={`${import.meta.env.BASE_URL}src/assets/images/hero_jellyfish_hd_1796297263034.jpg`}
                alt="Two glowing translucent blue jellyfish drifting vertically in deep ocean water"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain mix-blend-screen [mask-image:radial-gradient(closest-side,black_60%,transparent_98%)]"
              />
            </div>
          </div>

          {/* Right column: FISH display + DID YOU KNOW cardless callout */}
          <div className="lg:col-span-3 flex flex-col items-start lg:pl-2">
            <div
              aria-hidden="true"
              className="hidden lg:block font-display font-black text-white tracking-[-0.02em] leading-[0.92] text-6xl xl:text-[5rem] mb-7"
            >
              FISH
            </div>

            <div className="w-10 h-10 rounded-full border border-slate-400/35 bg-white/[0.03] flex items-center justify-center text-slate-200 mb-3.5">
              <JellyfishBadgeIcon className="w-5 h-5" />
            </div>

            <h2 className="text-xs font-semibold tracking-[0.14em] text-sky-400/85 uppercase">
              DID YOU KNOW
            </h2>

            <p className="mt-2 text-xs sm:text-[13px] text-slate-300/85 leading-relaxed max-w-[230px]">
              Jellyfish have been around for over 500 million years — even before
              dinosaurs.
            </p>

            <button
              type="button"
              onClick={onLearnMoreFact}
              className="mt-3.5 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.12em] text-sky-400 hover:text-sky-300 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm cursor-pointer"
            >
              <span>LEARN MORE</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
