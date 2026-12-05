import React from 'react';
import {
  ArrowDownRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  Star,
  Zap,
} from 'lucide-react';
import { HERO_SHOP_PHOTO, STORE_INFO } from '../data/storeData';

interface HeroSectionProps {
  onWhatsApp: (message: string, label?: string) => void;
  onScrollToEnquiry: () => void;
}

const TRUST_HIGHLIGHTS = [
  {
    icon: Smartphone,
    title: 'Same-Day Display Replacement',
    detail: 'Original & high-grade screens fitted fast with full touch & color check',
  },
  {
    icon: ShieldCheck,
    title: 'Tested 2nd-Hand Phones',
    detail: 'Every pre-owned smartphone undergoes thorough hardware & battery checks',
  },
  {
    icon: CheckCircle2,
    title: 'All Mobile Models Supported',
    detail: 'Apple, Samsung, Xiaomi, OnePlus, Vivo, Oppo, Pixel & all major brands',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onWhatsApp,
  onScrollToEnquiry,
}) => {
  const handleHeroWhatsApp = () => {
    const message =
      'Assalamu Alaikum / Hello AL-SABA MOBILE SALES & SERVICE, I visited your website and would like to enquire about your mobile sales, repair, or accessory services.';
    onWhatsApp(message, 'WhatsApp Greeting');
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#0A0A0A] text-white"
    >
      {/* Subtle Top Gold Hairline */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FACC15]/50 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-6 pb-12 pt-10 sm:pb-16 sm:pt-14 lg:pb-20 lg:pt-16">
        {/* Main 55% / 45% Hero Split — Zero Overflow, Aligned Cleanly */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,55fr)_minmax(0,45fr)] lg:gap-12">
          {/* Left Copy Column (55% on Desktop) */}
          <div className="min-w-0 flex flex-col justify-center">
            {/* Top Location Pill Badge */}
            <div className="mb-5">
              <a
                href={STORE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#FACC15]/35 bg-[#FACC15]/10 px-4 py-1.5 text-xs font-semibold text-[#FACC15] transition-colors hover:bg-[#FACC15]/20 sm:text-sm"
              >
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{STORE_INFO.locationShort}</span>
              </a>
            </div>

            {/* Dominant Display Headline */}
            <h1
              className="font-display font-extrabold tracking-tight text-white"
              style={{
                fontSize: 'clamp(2.15rem, 3.8vw, 3.55rem)',
                lineHeight: 1.08,
                textWrap: 'balance',
              }}
            >
              The One-Stop Shop for All Your{' '}
              <span className="text-[#FACC15]">Gadget Needs</span>
            </h1>

            {/* Crisp Subheadline */}
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Fast Display Replacement, Expert Hardware Repair, Certified 2nd-Hand
              Mobiles, All Types of Remotes, Recharges &amp; Mobile Accessories Under
              One Roof.
            </p>

            {/* Two Prominent Working CTA Buttons */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={handleHeroWhatsApp}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[#10B981] px-6 py-3 text-sm font-bold text-white transition-all duration-150 hover:bg-emerald-400 hover:text-[#0A0A0A] active:scale-[0.98] sm:text-base whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]"
              >
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={onScrollToEnquiry}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[#FACC15] px-6 py-3 text-sm font-bold text-[#0A0A0A] transition-all duration-150 hover:bg-yellow-300 active:scale-[0.98] sm:text-base whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]"
              >
                <span>Get Instant Repair Quote</span>
                <ArrowDownRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </button>
            </div>

            {/* Quiet Unboxed Store Helpline & Timings Line */}
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400 sm:text-sm">
              <span>{STORE_INFO.timings}</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <a
                href={`tel:+${STORE_INFO.primaryPhoneRaw}`}
                className="font-mono tabular-nums text-slate-200 transition-colors hover:text-[#FACC15]"
              >
                {STORE_INFO.primaryPhoneDisplay}
              </a>
              <span aria-hidden="true" className="text-slate-600">/</span>
              <a
                href={`tel:+${STORE_INFO.secondaryPhoneRaw}`}
                className="font-mono tabular-nums text-slate-300 transition-colors hover:text-[#FACC15]"
              >
                {STORE_INFO.secondaryPhoneDisplay}
              </a>
            </div>
          </div>

          {/* Right Real Shop Photo Showcase Card (45% on Desktop) */}
          <div className="relative min-w-0">
            {/* Subtle Golden Ambient Glow behind Hero Photo Card */}
            <div
              className="pointer-events-none absolute -inset-4 rounded-3xl bg-yellow-400/15 blur-3xl"
              aria-hidden="true"
            />

            {/* Luxury Dark Glass Photo Frame */}
            <div className="group relative overflow-hidden rounded-2xl border border-yellow-400/40 bg-[#121215]/90 p-1.5 backdrop-blur-sm shadow-[0_20px_50px_rgba(250,204,21,0.12)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[12px] bg-[#0A0A0A]">
                <img
                  src={HERO_SHOP_PHOTO.src}
                  alt={HERO_SHOP_PHOTO.alt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-[center_20%] contrast-[1.08] saturate-[1.12] brightness-[1.03] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />

                {/* Smooth Bottom Dark Gradient Vignette */}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"
                  aria-hidden="true"
                />

                {/* Floating Glass Trust Badges Overlapping Photo Corners */}
                <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-xl border border-yellow-400/35 bg-[#0A0A0A]/80 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-md shadow-lg">
                  <Star
                    className="h-3.5 w-3.5 shrink-0 fill-[#FACC15] text-[#FACC15]"
                    aria-hidden="true"
                  />
                  <span className="whitespace-nowrap">4.9★ Rated in Wadi Jn.</span>
                </div>

                <div className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/35 bg-[#0A0A0A]/80 px-3 py-1.5 text-xs font-bold text-emerald-300 backdrop-blur-md shadow-lg">
                  <Zap className="h-3.5 w-3.5 shrink-0 text-[#FACC15]" aria-hidden="true" />
                  <span className="whitespace-nowrap">Same-Day Repair</span>
                </div>

                {/* Crystal-Clear Bottom Caption Overlay */}
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 px-4 pb-4 pt-8 sm:px-5">
                  <div className="min-w-0">
                    <span className="inline-block rounded-md bg-[#FACC15] px-2.5 py-0.5 font-display text-[11px] font-extrabold text-[#0A0A0A]">
                      Our Storefront &amp; Main Counter
                    </span>
                    <p className="mt-1.5 truncate text-xs font-medium text-slate-200 sm:text-sm">
                      {STORE_INFO.locationShort}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] font-semibold tabular-nums text-yellow-300">
                    9:00 AM – 9:00 PM · 7 Days
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 3-Column Trust Strip Below Hero Split */}
        <div className="mt-10 grid grid-cols-1 gap-4 border-t border-white/10 pt-8 md:grid-cols-3 lg:mt-14 lg:gap-6">
          {TRUST_HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-4 rounded-xl border border-white/10 bg-[#141416] p-5 transition-colors duration-150 hover:border-[#FACC15]/40"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#FACC15]/15 text-[#FACC15]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h2 className="font-display text-sm font-bold text-white sm:text-base">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400 sm:text-sm">
                    {item.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
