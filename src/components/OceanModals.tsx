import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import {
  CONSERVATION_INITIATIVES,
  DONATION_PRESETS,
  HABITAT_ZONES,
  SPECIES_LIBRARY,
  calculateImpactSummary,
  filterSpeciesByZone,
  validateDonationAmount,
  type OceanZone,
} from '../utils/oceanData';

export type ModalKind =
  | null
  | 'video'
  | 'species'
  | 'habitats'
  | 'conservation'
  | 'story'
  | 'drifting'
  | 'donate';

interface OceanModalsProps {
  activeModal: ModalKind;
  onClose: () => void;
  onOpenDonate: () => void;
}

const ZONE_FILTERS: OceanZone[] = ['All', 'Surface', 'Twilight', 'Deep Sea'];

export function OceanModals({
  activeModal,
  onClose,
  onOpenDonate,
}: OceanModalsProps) {
  const [zoneFilter, setZoneFilter] = useState<OceanZone>('All');
  const [selectedAmount, setSelectedAmount] = useState<number>(35);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [donationError, setDonationError] = useState<string | null>(null);
  const [donatedAmount, setDonatedAmount] = useState<number | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (!activeModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeModal, onClose]);

  useEffect(() => {
    if (activeModal !== 'video') return;
    const videoEl = videoRef.current;
    if (!videoEl) return;
    videoEl.currentTime = 0;
    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        videoEl.muted = true;
        videoEl.play().catch(() => {});
      });
    }
  }, [activeModal]);

  if (!activeModal) {
    return null;
  }

  const effectiveAmount =
    customAmount.trim() !== '' ? Number(customAmount) : selectedAmount;
  const filteredSpecies = filterSpeciesByZone(SPECIES_LIBRARY, zoneFilter);

  const handleDonationSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const check = validateDonationAmount(effectiveAmount);
    if (!check.valid) {
      setDonationError(check.error ?? 'Invalid amount.');
      return;
    }
    setDonationError(null);
    setDonatedAmount(effectiveAmount);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#020914]/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="oceansphere-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl border border-sky-300/20 bg-[#071830] p-6 sm:p-8 text-slate-100 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-sky-200/10 pb-4">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] text-sky-400 uppercase">
              OceanSphere Interactive
            </p>
            <h2
              id="oceansphere-modal-title"
              className="mt-1 font-display font-bold text-2xl text-white"
            >
              {activeModal === 'video' && 'Pulse of the Deep — Underwater Video'}
              {activeModal === 'species' && 'Jellyfish Species Library'}
              {activeModal === 'habitats' && 'Ocean Depth Habitats'}
              {activeModal === 'conservation' && 'Ocean Conservation Initiatives'}
              {activeModal === 'story' && '500 Million Years of Survival'}
              {activeModal === 'drifting' && 'The Biomechanics of Drifting'}
              {activeModal === 'donate' && 'Support Ocean Research & Conservation'}
            </h2>
          </div>

          <button
            type="button"
            aria-label="Close modal"
            onClick={onClose}
            className="w-9 h-9 rounded-full border border-slate-600/60 hover:border-sky-300/60 flex items-center justify-center text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* VIDEO PLAYER */}
        {activeModal === 'video' && (
          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-sky-300/20 bg-[#041122] overflow-hidden">
              <video
                ref={videoRef}
                src={`${import.meta.env.BASE_URL}assets/aistudio/Jellyfish_swimming_underwater_e33a9e90_538406d8.mp4`}
                poster={`${import.meta.env.BASE_URL}src/assets/images/hero_jellyfish_hd_1796297263034.jpg`}
                controls
                autoPlay
                loop
                playsInline
                preload="auto"
                aria-label="Jellyfish swimming underwater"
                className="w-full aspect-video object-cover bg-black"
              />
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              Watch moon jellyfish glide rhythmically through open ocean currents,
              propelling themselves with gentle bell contractions.
            </p>
          </div>
        )}

        {/* SPECIES LIBRARY */}
        {activeModal === 'species' && (
          <div className="mt-6 space-y-5">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by ocean zone">
              {ZONE_FILTERS.map((zone) => {
                const active = zoneFilter === zone;
                return (
                  <button
                    key={zone}
                    type="button"
                    onClick={() => setZoneFilter(zone)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#2f7df6] text-white'
                        : 'bg-[#0c2342] text-slate-300 hover:text-white border border-sky-300/15'
                    }`}
                  >
                    {zone}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredSpecies.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-sky-300/15 bg-[#091f3c] p-4"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display font-semibold text-base text-white">
                      {item.name}
                    </h3>
                    <span className="text-xs text-sky-400 tabular-nums">
                      {item.depthRange}
                    </span>
                  </div>
                  <p className="text-xs italic text-slate-400 mt-0.5">
                    {item.scientificName} · {item.zone} · Bell {item.bellDiameter}
                  </p>
                  <p className="mt-2.5 text-xs text-slate-300 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* HABITATS */}
        {activeModal === 'habitats' && (
          <div className="mt-6 space-y-4">
            {HABITAT_ZONES.map((zone) => (
              <div
                key={zone.id}
                className="rounded-xl border border-sky-300/15 bg-[#091f3c] p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display font-semibold text-base text-white">
                    {zone.name}
                  </h3>
                  <span className="text-xs text-sky-300 tabular-nums">
                    {zone.depth} · {zone.temperature}
                  </span>
                </div>
                <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {zone.description}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* CONSERVATION */}
        {activeModal === 'conservation' && (
          <div className="mt-6 space-y-4">
            {CONSERVATION_INITIATIVES.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-sky-300/15 bg-[#091f3c] p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display font-semibold text-base text-white">
                    {item.title}
                  </h3>
                  <span className="text-xs font-semibold text-sky-400 tabular-nums">
                    {item.metric}
                  </span>
                </div>
                <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={onOpenDonate}
                className="px-5 py-2.5 rounded-full bg-[#2f7df6] hover:bg-[#3f8bf9] text-xs font-semibold text-white cursor-pointer"
              >
                Support Conservation
              </button>
            </div>
          </div>
        )}

        {/* STORY */}
        {activeModal === 'story' && (
          <div className="mt-6 space-y-4 text-sm text-slate-300 leading-relaxed">
            <p>
              Fossilized medusa impressions from Cambrian strata date back more than
              500 million years—long before terrestrial forests or dinosaurs appeared.
            </p>
            <p>
              Composed of roughly 95% water with a decentralized nerve net and no
              heart or bones, jellyfish thrive across polar fjords, tropical lagoons,
              and abyssal trenches alike.
            </p>
          </div>
        )}

        {/* DRIFTING */}
        {activeModal === 'drifting' && (
          <div className="mt-6 space-y-4 text-sm text-slate-300 leading-relaxed">
            <p>
              Hydrodynamic studies show that when a jellyfish relaxes its bell after
              a contraction stroke, a secondary low-pressure vortex forms inside the
              bell and pushes the animal forward without expending extra metabolic energy.
            </p>
            <p>
              This passive energy recapture reduces cost of transport by nearly half
              compared with other swimming marine organisms of similar size.
            </p>
          </div>
        )}

        {/* DONATE */}
        {activeModal === 'donate' && (
          <div className="mt-6">
            {donatedAmount !== null ? (
              <div className="rounded-xl border border-sky-300/25 bg-[#0a2242] p-6 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-sky-400 mx-auto" />
                <h3 className="font-display font-bold text-xl text-white">
                  Thank You for Supporting OceanSphere
                </h3>
                <p className="text-sm text-slate-300">
                  Your pledge of{' '}
                  <span className="font-semibold text-white tabular-nums">
                    ${donatedAmount.toLocaleString()}
                  </span>{' '}
                  {calculateImpactSummary(donatedAmount).replace(/^Funds /, 'funds ')}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setDonatedAmount(null);
                    onClose();
                  }}
                  className="mt-2 px-5 py-2.5 rounded-full bg-[#2f7df6] hover:bg-[#3f8bf9] text-xs font-semibold text-white cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleDonationSubmit} className="space-y-5">
                <div>
                  <span className="block text-xs font-semibold tracking-wider text-slate-300 uppercase mb-2.5">
                    Select Contribution Amount
                  </span>
                  <div className="grid grid-cols-4 gap-2.5">
                    {DONATION_PRESETS.map((amount) => {
                      const active = customAmount.trim() === '' && selectedAmount === amount;
                      return (
                        <button
                          key={amount}
                          type="button"
                          onClick={() => {
                            setSelectedAmount(amount);
                            setCustomAmount('');
                            setDonationError(null);
                          }}
                          className={`py-2.5 rounded-xl text-sm font-semibold tabular-nums transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#2f7df6] text-white'
                              : 'bg-[#0b203d] text-slate-200 border border-sky-300/15 hover:border-sky-300/40'
                          }`}
                        >
                          ${amount}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="custom-donation-input"
                    className="block text-xs font-semibold tracking-wider text-slate-300 uppercase mb-2"
                  >
                    Or Enter Custom Amount (USD)
                  </label>
                  <input
                    id="custom-donation-input"
                    type="number"
                    min="1"
                    step="1"
                    value={customAmount}
                    onChange={(e) => {
                      setCustomAmount(e.target.value);
                      if (donationError) setDonationError(null);
                    }}
                    placeholder="e.g. 50"
                    className="w-full rounded-xl bg-[#0b203d] border border-sky-300/20 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-sky-400"
                  />
                </div>

                <div className="rounded-xl bg-[#0a1e38] border border-sky-300/15 px-4 py-3 text-xs text-sky-200">
                  {calculateImpactSummary(effectiveAmount)}
                </div>

                {donationError && (
                  <p role="alert" className="text-xs text-rose-300">
                    {donationError}
                  </p>
                )}

                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-5 py-2.5 rounded-full border border-slate-600 text-xs font-semibold text-slate-300 hover:text-white cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-full bg-[#2f7df6] hover:bg-[#3f8bf9] text-xs font-semibold text-white cursor-pointer"
                  >
                    Complete Contribution
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
