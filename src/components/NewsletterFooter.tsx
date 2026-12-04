import React, { useState } from 'react';
import { Check, Mail } from 'lucide-react';
import { validateEmail } from '../utils/oceanData';
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  TwitterIcon,
} from './Icons';

interface NewsletterFooterProps {
  onSocialSelect: (platform: string) => void;
}

const SOCIAL_LINKS = [
  { id: 'instagram', label: 'Follow OceanSphere on Instagram', name: 'Instagram', Icon: InstagramIcon },
  { id: 'facebook', label: 'Follow OceanSphere on Facebook', name: 'Facebook', Icon: FacebookIcon },
  { id: 'twitter', label: 'Follow OceanSphere on Twitter', name: 'Twitter', Icon: TwitterIcon },
  { id: 'tiktok', label: 'Follow OceanSphere on TikTok', name: 'TikTok', Icon: TikTokIcon },
];

export function NewsletterFooter({ onSocialSelect }: NewsletterFooterProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = validateEmail(email);
    if (!result.valid) {
      setError(result.error ?? 'Please enter a valid email address.');
      return;
    }
    setError(null);
    setSubscribedEmail(email.trim());
  };

  return (
    <footer id="contact" className="pt-4 pb-12 sm:pb-16">
      <div className="max-w-[1140px] mx-auto px-6 sm:px-8">
        <div className="rounded-2xl border border-sky-300/15 bg-gradient-to-r from-[#13263e] via-[#0c1d34] to-[#08172c] px-6 sm:px-8 py-6 sm:py-7">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left: Stay in the Loop */}
            <div className="lg:col-span-4 flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl border border-white/15 bg-white/[0.06] flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-slate-100" />
              </div>
              <div>
                <h2 className="font-display font-semibold text-base text-white">
                  Stay in the Loop
                </h2>
                <p className="mt-0.5 text-xs text-slate-300/80 leading-snug">
                  Get the latest discoveries and ocean stories delivered to your inbox.
                </p>
              </div>
            </div>

            {/* Center: Email pill subscription form */}
            <div className="lg:col-span-5">
              <form onSubmit={handleSubmit} noValidate className="w-full">
                <div className="flex items-center rounded-full bg-[#112541] border border-sky-200/15 p-1 focus-within:border-sky-400/60 transition-colors">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                      if (subscribedEmail) setSubscribedEmail(null);
                    }}
                    placeholder="Enter your email"
                    className="flex-1 min-w-0 bg-transparent px-4 py-2 text-xs sm:text-sm text-white placeholder:text-slate-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className={`inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 cursor-pointer ${
                      subscribedEmail
                        ? 'bg-[#2f7df6] text-white'
                        : 'bg-[#2f7df6] hover:bg-[#3f8bf9] text-white'
                    }`}
                  >
                    {subscribedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Subscribed</span>
                      </>
                    ) : (
                      <span>Subscribe</span>
                    )}
                  </button>
                </div>

                {error && (
                  <p role="alert" className="mt-2 px-3 text-xs text-rose-300">
                    {error}
                  </p>
                )}

                {subscribedEmail && !error && (
                  <p role="status" className="mt-2 px-3 text-xs text-sky-300">
                    Subscribed {subscribedEmail} for OceanSphere dispatches.
                  </p>
                )}
              </form>
            </div>

            {/* Right: FOLLOW US + social circle buttons */}
            <div className="lg:col-span-3 flex flex-col lg:items-end">
              <span className="text-[10px] font-semibold tracking-[0.14em] text-sky-400/80 uppercase mb-2.5">
                FOLLOW US
              </span>
              <div className="flex items-center gap-2.5">
                {SOCIAL_LINKS.map(({ id, label, name, Icon }) => (
                  <button
                    key={id}
                    type="button"
                    aria-label={label}
                    onClick={() => onSocialSelect(name)}
                    className="w-9 h-9 rounded-full border border-sky-200/15 bg-white/[0.03] hover:bg-sky-400/15 hover:border-sky-300/40 text-slate-200 hover:text-white flex items-center justify-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 cursor-pointer"
                  >
                    <Icon className="w-4 h-4" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
