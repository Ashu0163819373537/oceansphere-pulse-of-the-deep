import React from 'react';

export function OceanSphereLogoIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M5 13.5C5 8.25 9.03 4 14 4C18.97 4 23 8.25 23 13.5C23 14.33 22.33 15 21.5 15H6.5C5.67 15 5 14.33 5 13.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M9 11.5C9.8 8.8 11.7 7.2 14 7.2C16.3 7.2 18.2 8.8 19 11.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M9.5 15.5C9.5 18 8.2 20.5 8.5 23M12.5 15.5C12.5 18.5 13.2 21 12.6 24M15.5 15.5C15.5 18.5 14.8 21 15.4 24M18.5 15.5C18.5 18 19.8 20.5 19.5 23"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function JellyfishBadgeIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M5.5 11.5C5.5 7.9 8.4 5 12 5C15.6 5 18.5 7.9 18.5 11.5C18.5 12.1 18.05 12.5 17.5 12.5H6.5C5.95 12.5 5.5 12.1 5.5 11.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M8.5 13C8.5 15.2 7.8 17 8 19M12 13C12 15.6 12 17.5 12 19.5M15.5 13C15.5 15.2 16.2 17 16 19"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function WavesBadgeIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M3 8.5C4.5 7.2 6.5 7.2 8 8.5C9.5 9.8 11.5 9.8 13 8.5C14.5 7.2 16.5 7.2 18 8.5C19.5 9.8 20.5 9.5 21 9"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M3 12.5C4.5 11.2 6.5 11.2 8 12.5C9.5 13.8 11.5 13.8 13 12.5C14.5 11.2 16.5 11.2 18 12.5C19.5 13.8 20.5 13.5 21 13"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M3 16.5C4.5 15.2 6.5 15.2 8 16.5C9.5 17.8 11.5 17.8 13 16.5C14.5 15.2 16.5 15.2 18 16.5C19.5 17.8 20.5 17.5 21 17"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function InstagramIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
    </svg>
  );
}

export function FacebookIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M14.5 8H16.5V4.5H14C11.5 4.5 10 6 10 8.5V10.5H7.5V14H10V20.5H13.5V14H16L16.5 10.5H13.5V8.8C13.5 8.2 13.9 8 14.5 8Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TwitterIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M21 6.6C20.3 6.9 19.6 7.1 18.8 7.2C19.6 6.7 20.2 6 20.5 5.1C19.8 5.5 18.9 5.9 18.1 6C17.4 5.3 16.4 4.8 15.3 4.8C13.2 4.8 11.5 6.5 11.5 8.6C11.5 8.9 11.5 9.2 11.6 9.5C8.4 9.3 5.6 7.8 3.7 5.5C3.4 6.1 3.2 6.7 3.2 7.4C3.2 8.7 3.9 9.9 4.9 10.6C4.3 10.6 3.7 10.4 3.2 10.1V10.2C3.2 12 4.5 13.6 6.2 13.9C5.9 14 5.6 14 5.2 14C5 14 4.7 14 4.5 13.9C5 15.4 6.4 16.5 8 16.5C6.7 17.5 5.1 18.1 3.3 18.1C3 18.1 2.7 18.1 2.4 18C4.1 19.1 6.1 19.7 8.2 19.7C15.3 19.7 19.2 13.8 19.2 8.7V8.2C20 7.7 20.6 7.2 21 6.6Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TikTokIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M14.5 4V14.2C14.5 16.3 12.8 18 10.7 18C8.6 18 7 16.3 7 14.2C7 12.2 8.6 10.5 10.6 10.5C11 10.5 11.4 10.6 11.8 10.7V7.4C11.4 7.3 11 7.3 10.6 7.3C6.8 7.3 3.8 10.4 3.8 14.2C3.8 18 6.8 21 10.6 21C14.4 21 17.5 18 17.5 14.2V9.2C18.6 10 20 10.4 21.4 10.4V7.3C19.2 7.2 17.5 5.9 17 4H14.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
