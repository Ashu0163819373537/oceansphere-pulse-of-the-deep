import React from 'react';
import { ArrowRight, Clock, Globe } from 'lucide-react';
import { STORY_PILLARS, type StoryPillar } from '../utils/oceanData';
import { JellyfishBadgeIcon } from './Icons';

interface StorySectionProps {
  onLearnMore: () => void;
}

function renderPillarIcon(icon: StoryPillar['icon']) {
  switch (icon) {
    case 'clock':
      return <Clock className="w-4 h-4 text-slate-200" />;
    case 'jellyfish':
      return <JellyfishBadgeIcon className="w-4 h-4 text-slate-200" />;
    case 'globe':
      return <Globe className="w-4 h-4 text-slate-200" />;
  }
}

export function StorySection({ onLearnMore }: StorySectionProps) {
  return (
    <section id="our-story" className="py-12 sm:py-16">
      <div className="max-w-[1140px] mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left framed jellyfish portrait */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-sky-400/25 bg-[#041b3d] overflow-hidden aspect-square max-w-[440px] mx-auto lg:mx-0">
              <img
                src={`${import.meta.env.BASE_URL}src/assets/images/story_jellyfish_hd_1796297264345.jpg`}
                alt="Pair of glowing blue jellyfish floating side by side"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right editorial story & 3 mini pillars */}
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-sky-400/85 uppercase">
              OUR STORY
            </p>

            <h2 className="mt-2.5 font-display font-bold text-3xl sm:text-4xl text-white tracking-tight leading-[1.15] text-balance max-w-lg">
              The Ancient Travelers of the Sea
            </h2>

            <p className="mt-4 text-sm sm:text-[15px] text-slate-300/85 leading-relaxed max-w-xl">
              Long before the first dinosaurs walked the Earth, jellyfish were already
              floating through prehistoric oceans. Their incredible longevity as a
              species is a testament to their simple yet highly effective design.
            </p>

            <button
              type="button"
              onClick={onLearnMore}
              className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.12em] text-sky-400 hover:text-sky-300 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm cursor-pointer"
            >
              <span>LEARN MORE</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <div className="mt-9 grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2">
              {STORY_PILLARS.map((pillar) => (
                <div key={pillar.id} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full border border-slate-400/25 bg-white/[0.04] flex items-center justify-center shrink-0 mt-0.5">
                    {renderPillarIcon(pillar.icon)}
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-white leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="mt-0.5 text-[11px] text-slate-400 leading-snug">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
