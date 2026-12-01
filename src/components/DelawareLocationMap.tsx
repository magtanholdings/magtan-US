'use client';

import { useState } from 'react';

const DELAWARE_EMBED_URL =
  'https://maps.google.com/maps?q=Delaware,+United+States&t=m&z=7&ie=UTF8&iwloc=&output=embed';
const DELAWARE_EXTERNAL_URL =
  'https://www.google.com/maps/search/?api=1&query=Delaware,+United+States';

/**
 * Interactive Google Maps embed centered on Delaware, United States,
 * styled to match the site's dark cyber-glass interface.
 */
export default function DelawareLocationMap() {
  const [darkMap, setDarkMap] = useState(true);

  return (
    <div className="max-w-5xl mx-auto bg-[#071325]/90 border border-cyan-500/30 rounded-2xl overflow-hidden backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.55)] hover:border-cyan-400/60 hover:shadow-[0_0_35px_rgba(0,240,255,0.2)] transition-[border-color,box-shadow] duration-500">
      {/* Top Controls Bar */}
      <div className="px-3.5 sm:px-4 py-2 border-b border-cyan-500/20 bg-[#040D1A]/90 flex flex-wrap items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => setDarkMap((prev) => !prev)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-400/30 text-xs font-medium text-cyan-300 hover:bg-cyan-500/20 hover:border-cyan-300/60 hover:text-white transition-all cursor-pointer"
          aria-pressed={darkMap}
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden="true">
            {darkMap ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
            )}
          </svg>
          <span>{darkMap ? 'Standard Map' : 'Dark Map'}</span>
        </button>

        <a
          href={DELAWARE_EXTERNAL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/15 border border-cyan-400/40 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/25 hover:border-cyan-300 hover:text-white transition-all"
        >
          <span>Open Map</span>
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
          </svg>
        </a>
      </div>

      {/* Live Map Frame */}
      <div className="relative w-full h-[300px] sm:h-[340px] lg:h-[380px] bg-[#040D1A]">
        <iframe
          title="Live map of Delaware, United States"
          src={DELAWARE_EMBED_URL}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className={`w-full h-full border-0 transition-[filter] duration-300 ${
            darkMap ? '[filter:invert(92%)_hue-rotate(180deg)_brightness(95%)_contrast(94%)]' : ''
          }`}
        />
        <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-cyan-500/20" />
      </div>
    </div>
  );
}
