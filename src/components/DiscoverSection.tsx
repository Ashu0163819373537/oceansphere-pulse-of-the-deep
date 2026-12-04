import React from 'react';
import { ArrowRight } from 'lucide-react';
import { DISCOVER_CARDS, type DiscoverCard } from '../utils/oceanData';

interface DiscoverSectionProps {
  onExploreSpecies: () => void;
  onCardSelect: (cardId: DiscoverCard['id']) => void;
}

export function DiscoverSection({
  onExploreSpecies,
  onCardSelect,
}: DiscoverSectionProps) {
  return (
    <section id="discover" className="py-12 sm:py-16">
      <div className="max-w-[1140px] mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left intro & CTA */}
          <div className="lg:col-span-4">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-sky-400/85 uppercase">
              DISCOVER THE MAGIC
            </p>

            <h2 className="mt-2.5 font-display font-bold text-3xl sm:text-[2.15rem] text-white tracking-tight leading-[1.15] text-balance">
              Explore. Learn. Protect.
            </h2>

            <p className="mt-4 text-sm text-slate-300/85 leading-relaxed">
              From the shallow shores to the darkest depths, jellyfish play a vital
              role in marine ecosystems. Learn their stories, explore their habitats,
              and join us in protecting the delicate balance of our oceans.
            </p>

            <button
              type="button"
              onClick={onExploreSpecies}
              className="mt-6 inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-sky-300/35 hover:border-sky-300/75 hover:bg-sky-400/10 text-white text-xs font-semibold tracking-[0.08em] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 cursor-pointer"
            >
              <span>EXPLORE SPECIES</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Right 3-card interactive grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {DISCOVER_CARDS.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => onCardSelect(card.id)}
                className="group text-left rounded-2xl border border-sky-300/20 bg-gradient-to-b from-[#031d47] via-[#061c3f] to-[#05142d] overflow-hidden flex flex-col justify-between transition-transform duration-150 hover:-translate-y-0.5 hover:border-sky-300/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 cursor-pointer"
              >
                <div className="w-full aspect-[4/3] overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.03] [mask-image:linear-gradient(to_bottom,black_58%,transparent_98%)]"
                  />
                </div>

                <div className="px-4 pb-5 pt-2 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display font-semibold text-base text-white tracking-tight">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-[11px] sm:text-xs text-slate-300/85 leading-relaxed">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center text-sky-300 group-hover:text-white transition-colors">
                    <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
