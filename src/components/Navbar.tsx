import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { OceanSphereLogoIcon } from './Icons';

export type NavTarget = 'welcome' | 'species' | 'explore' | 'contact';

interface NavbarProps {
  activeSection: NavTarget;
  onNavigate: (target: NavTarget) => void;
  onDonateClick: () => void;
}

const NAV_ITEMS: { id: NavTarget; label: string; href: string }[] = [
  { id: 'welcome', label: 'WELCOME', href: '#welcome' },
  { id: 'species', label: 'SPECIES', href: '#our-story' },
  { id: 'explore', label: 'EXPLORE', href: '#discover' },
  { id: 'contact', label: 'CONTACT US', href: '#contact' },
];

export function Navbar({ activeSection, onNavigate, onDonateClick }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: { id: NavTarget; href: string }
  ) => {
    e.preventDefault();
    onNavigate(item.id);
    setMobileMenuOpen(false);
    const el = document.querySelector(item.href);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#041122]/90 backdrop-blur-md border-b border-sky-200/10">
      <div className="max-w-[1140px] mx-auto px-6 sm:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#welcome"
          onClick={(e) => handleLinkClick(e, NAV_ITEMS[0])}
          className="flex items-center gap-2.5 text-white font-display font-bold text-lg tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-md"
        >
          <OceanSphereLogoIcon className="w-6 h-6 text-sky-300" />
          <span>OceanSphere</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item)}
                className={`relative py-1 text-[11px] font-semibold tracking-[0.12em] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm ${
                  isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-sky-400"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onDonateClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2 text-[11px] font-semibold tracking-[0.1em] text-white border border-slate-400/50 rounded-full hover:border-sky-300 hover:bg-sky-400/10 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 cursor-pointer"
          >
            DONATE
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-700 text-slate-200 hover:text-white hover:border-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-sky-200/10 bg-[#041122] px-6 py-4 space-y-2">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => handleLinkClick(e, item)}
              className={`block py-2.5 text-xs font-semibold tracking-[0.12em] ${
                activeSection === item.id ? 'text-sky-300' : 'text-slate-300'
              }`}
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onDonateClick();
            }}
            className="w-full mt-2 py-2.5 text-xs font-semibold tracking-[0.1em] text-white border border-slate-400/50 rounded-full hover:bg-sky-400/10 cursor-pointer"
          >
            DONATE
          </button>
        </div>
      )}
    </header>
  );
}
