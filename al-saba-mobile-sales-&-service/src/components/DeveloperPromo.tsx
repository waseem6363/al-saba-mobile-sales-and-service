import React from 'react';
import { ExternalLink, MessageCircle } from 'lucide-react';
import { STORE_INFO } from '../data/storeData';

/**
 * Slim dark charcoal (#111111) top announcement strip above the sticky navbar.
 */
export const TopAnnouncementStrip: React.FC = () => {
  return (
    <div className="border-b border-white/10 bg-[#111111] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <a
          href={STORE_INFO.developerWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex min-h-[36px] flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 py-2 text-center text-xs font-medium tracking-tight text-slate-200 transition-colors hover:text-white sm:text-[13px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
        >
          <span>Need a website for your business?</span>
          <span className="font-semibold text-white">Designed by Waseem Patel</span>
          <span className="text-[#FACC15]" aria-hidden="true">•</span>
          <span className="inline-flex items-center gap-1 font-mono font-bold tabular-nums text-[#FACC15] underline decoration-[#FACC15]/60 underline-offset-2 group-hover:text-yellow-300">
            <span>WhatsApp: {STORE_INFO.developerPhoneDisplay}</span>
            <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
          </span>
        </a>
      </div>
    </div>
  );
};

/**
 * Sleek fixed vertical edge tab along the middle-left edge on desktop,
 * and a compact bottom-left floating pill on mobile so it never overlaps
 * the shop's bottom-right green WhatsApp button.
 */
export const DeveloperEdgeTab: React.FC = () => {
  return (
    <>
      {/* Desktop Middle-Left Vertical Edge Tab */}
      <a
        href={STORE_INFO.developerWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Web Design by Waseem Patel, WhatsApp ${STORE_INFO.developerPhoneDisplay}`}
        className="group fixed left-0 top-1/2 z-40 hidden -translate-y-1/2 items-center gap-2 rounded-r-xl border border-l-0 border-[#FACC15]/50 bg-[#0A0A0A]/95 px-2 py-3.5 text-xs font-bold text-white shadow-[0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-150 hover:border-[#FACC15] hover:bg-[#141417] hover:pl-3 md:flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
        style={{ writingMode: 'vertical-rl' }}
      >
        <span className="inline-flex rotate-180 items-center gap-2 whitespace-nowrap">
          <MessageCircle
            className="h-3.5 w-3.5 shrink-0 text-[#FACC15]"
            aria-hidden="true"
          />
          <span className="text-slate-200 group-hover:text-white">
            Web Design:{' '}
            <strong className="font-extrabold text-[#FACC15]">Waseem Patel</strong>{' '}
            <span className="font-mono tabular-nums text-slate-300">
              ({STORE_INFO.developerPhoneDisplay})
            </span>
          </span>
        </span>
      </a>

      {/* Mobile Compact Bottom-Left Floating Pill */}
      <a
        href={STORE_INFO.developerWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Web Design by Waseem Patel, WhatsApp ${STORE_INFO.developerPhoneDisplay}`}
        className="fixed bottom-4 left-4 z-40 inline-flex min-h-[42px] max-w-[calc(100vw-205px)] items-center gap-1.5 rounded-full border border-[#FACC15]/55 bg-[#0A0A0A]/95 px-3 py-2 text-[11px] font-bold text-white shadow-lg shadow-black/40 backdrop-blur-md transition-colors hover:border-[#FACC15] md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
      >
        <MessageCircle
          className="h-3.5 w-3.5 shrink-0 text-[#FACC15]"
          aria-hidden="true"
        />
        <span className="truncate">
          Web Design: <span className="text-[#FACC15]">Waseem Patel</span> ({STORE_INFO.developerPhoneDisplay})
        </span>
      </a>
    </>
  );
};
