/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar, type NavTarget } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StatsStrip } from './components/StatsStrip';
import { StorySection } from './components/StorySection';
import { DriftingSection } from './components/DriftingSection';
import { ImpactBanner } from './components/ImpactBanner';
import { DiscoverSection } from './components/DiscoverSection';
import { NewsletterFooter } from './components/NewsletterFooter';
import { OceanModals, type ModalKind } from './components/OceanModals';

export default function App() {
  const [activeNav, setActiveNav] = useState<NavTarget>('welcome');
  const [activeModal, setActiveModal] = useState<ModalKind>(null);
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  const handleExploreNow = () => {
    setActiveNav('explore');
    document.getElementById('discover')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSocialSelect = (platform: string) => {
    setSocialNotice(`OceanSphere @oceansphere on ${platform} — community feed coming soon.`);
    window.setTimeout(() => {
      setSocialNotice((prev) =>
        prev?.includes(platform) ? null : prev
      );
    }, 3500);
  };

  return (
    <div className="min-h-screen bg-[#041122] text-slate-100 flex flex-col">
      <Navbar
        activeSection={activeNav}
        onNavigate={setActiveNav}
        onDonateClick={() => setActiveModal('donate')}
      />

      <main className="flex-1">
        <HeroSection
          onExploreNow={handleExploreNow}
          onWatchVideo={() => setActiveModal('video')}
          onLearnMoreFact={() => {
            setActiveNav('species');
            setActiveModal('story');
          }}
        />

        <StatsStrip />

        <StorySection onLearnMore={() => setActiveModal('story')} />

        <DriftingSection onLearnMore={() => setActiveModal('drifting')} />

        <ImpactBanner onDonateNow={() => setActiveModal('donate')} />

        <DiscoverSection
          onExploreSpecies={() => setActiveModal('species')}
          onCardSelect={(cardId) => setActiveModal(cardId)}
        />
      </main>

      <NewsletterFooter onSocialSelect={handleSocialSelect} />

      {socialNotice && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-40 rounded-xl border border-sky-300/25 bg-[#0a2140] px-4 py-3 text-xs text-sky-100 shadow-lg"
        >
          {socialNotice}
        </div>
      )}

      <OceanModals
        activeModal={activeModal}
        onClose={() => setActiveModal(null)}
        onOpenDonate={() => setActiveModal('donate')}
      />
    </div>
  );
}
