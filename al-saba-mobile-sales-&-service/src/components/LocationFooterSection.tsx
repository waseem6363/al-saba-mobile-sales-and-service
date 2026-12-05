import React from 'react';
import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { NAV_LINKS, SERVICES, STORE_INFO } from '../data/storeData';
import { BrandLogo } from './BrandLogo';
import { WadiLandmarkMap } from './VectorArtwork';

interface LocationFooterSectionProps {
  onNavigate: (sectionId: string) => void;
  onWhatsApp: (message: string, label?: string) => void;
}

export const LocationFooterSection: React.FC<LocationFooterSectionProps> = ({
  onNavigate,
  onWhatsApp,
}) => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href.replace('#', ''));
  };

  return (
    <>
      {/* Section 8A: Split Location & Contact Card */}
      <section id="location" className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-amber-700">
              Visit Our Store Today
            </p>
            <h2
              className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Find Us Beside Jamia Masjid Main Gate
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Walk in any day of the week for fast screen fitting, certified 2nd-hand
              phones, covers, chargers, remotes, and instant recharges.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 items-stretch overflow-hidden rounded-2xl border border-slate-200 bg-white lg:grid-cols-12">
            {/* Left Split: Store Details & Action Buttons */}
            <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-6">
              <div className="space-y-6">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0A0A0A] text-[#FACC15]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold text-slate-950">
                      Store Address
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {STORE_INFO.address}
                    </p>
                  </div>
                </div>

                {/* Timings */}
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0A0A0A] text-[#FACC15]">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold text-slate-950">
                      Shop Timings
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {STORE_INFO.timings}
                    </p>
                  </div>
                </div>

                {/* Contact Numbers */}
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0A0A0A] text-[#FACC15]">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold text-slate-950">
                      Contact Numbers
                    </h3>
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-sm font-semibold tabular-nums sm:text-base">
                      <a
                        href={`tel:+${STORE_INFO.primaryPhoneRaw}`}
                        className="text-slate-950 underline decoration-[#FACC15] decoration-2 underline-offset-4 hover:text-amber-700"
                      >
                        {STORE_INFO.primaryPhoneDisplay}
                      </a>
                      <span className="text-slate-300" aria-hidden="true">/</span>
                      <a
                        href={`tel:+${STORE_INFO.secondaryPhoneRaw}`}
                        className="text-slate-700 hover:text-slate-950"
                      >
                        {STORE_INFO.secondaryPhoneDisplay}
                      </a>
                    </div>
                    <p className="mt-1 text-xs text-slate-500">
                      Primary WhatsApp &amp; Call ({STORE_INFO.primaryPhoneDisplay}) · Secondary Helpline ({STORE_INFO.secondaryPhoneDisplay})
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons Row */}
              <div className="mt-8 flex flex-col gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:flex-wrap">
                <a
                  href={STORE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#FACC15] px-5 py-3 text-sm font-bold text-[#0A0A0A] transition-colors hover:bg-yellow-300 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A]"
                >
                  <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Get Directions on Google Maps</span>
                </a>

                <button
                  type="button"
                  onClick={() =>
                    onWhatsApp(
                      'Hello AL-SABA MOBILE SALES & SERVICE, I am heading to your shop beside Jamia Masjid Main Gate, Wadi (Jn.) and wanted to check store availability.',
                      'Store Directions Enquiry'
                    )
                  }
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#10B981] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-emerald-600 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </button>
              </div>
            </div>

            {/* Right Split: Custom Stylized Landmark Map (Zero Iframes) */}
            <div className="relative min-h-[300px] border-t border-slate-200 bg-[#111318] lg:col-span-6 lg:border-l lg:border-t-0">
              <WadiLandmarkMap />
              <a
                href={STORE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute right-4 top-4 inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/15 bg-[#0A0A0A]/90 px-3.5 py-2 text-xs font-bold text-[#FACC15] backdrop-blur-sm transition-colors hover:bg-[#FACC15] hover:text-[#0A0A0A]"
              >
                <span>Open Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 8B: Sleek Dark Footer */}
      <footer className="bg-[#0A0A0A] text-slate-300">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand Column */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <BrandLogo className="h-10 w-10 shrink-0" />
                <span className="font-display text-lg font-extrabold tracking-tight text-white">
                  {STORE_INFO.name}
                </span>
              </div>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
                Wadi Junction&rsquo;s trusted destination for same-day mobile display
                replacement, precision hardware repairs, certified 2nd-hand smartphones,
                accessories, TV &amp; AC remotes, and instant recharges.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={`tel:+${STORE_INFO.primaryPhoneRaw}`}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#FACC15] px-4 py-2 font-mono text-xs font-bold tabular-nums text-[#0A0A0A] hover:bg-yellow-300 transition-colors"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{STORE_INFO.primaryPhoneDisplay}</span>
                </a>
                <a
                  href={`tel:+${STORE_INFO.secondaryPhoneRaw}`}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 px-4 py-2 font-mono text-xs font-semibold tabular-nums text-slate-200 hover:border-[#FACC15] hover:text-white transition-colors"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{STORE_INFO.secondaryPhoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="font-display text-sm font-bold text-white">Quick Links</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="text-slate-400 transition-colors hover:text-[#FACC15]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services Quick List */}
            <div className="lg:col-span-3">
              <h3 className="font-display text-sm font-bold text-white">Our Services</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {SERVICES.map((service) => (
                  <li key={service.id}>
                    <a
                      href="#services"
                      onClick={(e) => handleNavClick(e, '#services')}
                      className="text-slate-400 transition-colors hover:text-[#FACC15]"
                    >
                      {service.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Store Address Column */}
            <div className="lg:col-span-2">
              <h3 className="font-display text-sm font-bold text-white">Store Location</h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                {STORE_INFO.address}
              </p>
              <p className="mt-3 text-xs font-medium text-[#FACC15]">
                {STORE_INFO.timings}
              </p>
              <a
                href={STORE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-white underline decoration-[#FACC15] underline-offset-4 hover:text-[#FACC15]"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Credit Bar */}
        <div className="border-t border-white/10 bg-[#050505]">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-center text-xs text-slate-400 sm:flex-row sm:px-6 sm:text-left lg:px-8">
            <p>
              &copy; {new Date().getFullYear()} {STORE_INFO.name}. All rights reserved.
            </p>
            <p className="font-semibold text-slate-200">
              {STORE_INFO.developerCredit}{' '}
              <span className="text-slate-500" aria-hidden="true">|</span>{' '}
              Contact / WhatsApp:{' '}
              <a
                href={STORE_INFO.developerWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono tabular-nums text-[#FACC15] underline decoration-[#FACC15]/60 underline-offset-4 transition-colors hover:text-emerald-400 hover:decoration-emerald-400"
              >
                {STORE_INFO.developerPhoneDisplay}
              </a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};
