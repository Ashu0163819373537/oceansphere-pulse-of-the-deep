import React from 'react';
import { Eye, Sparkles } from 'lucide-react';
import { STATS_ITEMS, type StatItem } from '../utils/oceanData';
import { WavesBadgeIcon } from './Icons';

function renderStatIcon(icon: StatItem['icon']) {
  switch (icon) {
    case 'waves-species':
    case 'waves-ocean':
      return <WavesBadgeIcon className="w-4 h-4 text-slate-200" />;
    case 'origin':
      return <Sparkles className="w-4 h-4 text-slate-200" />;
    case 'eye':
      return <Eye className="w-4 h-4 text-slate-200" />;
  }
}

export function StatsStrip() {
  return (
    <section aria-label="OceanSphere marine statistics" className="py-4">
      <div className="max-w-[1140px] mx-auto px-6 sm:px-8">
        <div className="rounded-2xl border border-sky-300/15 bg-[#07172d]/85 overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-sky-300/12">
            {STATS_ITEMS.map((stat) => (
              <div
                key={stat.id}
                className="px-6 py-7 flex flex-col items-center text-center"
              >
                <div className="w-9 h-9 rounded-full border border-slate-400/30 bg-white/[0.04] flex items-center justify-center mb-3.5">
                  {renderStatIcon(stat.icon)}
                </div>

                <div className="font-display font-bold text-2xl sm:text-[1.75rem] text-sky-400 tabular-nums tracking-tight">
                  {stat.value}
                </div>

                <div className="mt-1 text-[11px] font-semibold tracking-[0.12em] text-white uppercase">
                  {stat.label}
                </div>

                <p className="mt-1 text-[11px] text-slate-400">{stat.sublabel}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
