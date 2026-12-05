import React from 'react';
import { ArrowRight, MessageCircle, RefreshCw, ShieldCheck } from 'lucide-react';
import { SECOND_HAND_PHONES, SecondHandPhone } from '../data/storeData';
import { PhoneVectorIllustration } from './VectorArtwork';

interface SecondHandSectionProps {
  onWhatsApp: (message: string, label?: string) => void;
  onStartExchange: () => void;
}

export const SecondHandSection: React.FC<SecondHandSectionProps> = ({
  onWhatsApp,
  onStartExchange,
}) => {
  const handleCheckPrice = (phone: SecondHandPhone) => {
    const message = `Hello AL-SABA MOBILE SALES & SERVICE, please share the latest price and availability for the certified 2nd-hand ${phone.model} (${phone.storage}).`;
    onWhatsApp(message, phone.model);
  };

  return (
    <section id="second-hand" className="border-b border-slate-200 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-amber-700">
              Verified Pre-Owned Collection
            </p>
            <h2
              className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Certified 2nd-Hand Mobiles (Buy &amp; Exchange)
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Every pre-owned smartphone is checked for display authenticity, battery health,
              cameras, speakers, and network signal right at our Wadi (Jn.) counter.
            </p>
          </div>

          <button
            type="button"
            onClick={onStartExchange}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 self-start rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-900 transition-colors hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FACC15] md:self-auto whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A]"
          >
            <RefreshCw className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Sell or Exchange Your Old Phone</span>
          </button>
        </div>

        {/* 4 Clean Smartphone Showcase Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SECOND_HAND_PHONES.map((phone) => (
            <article
              key={phone.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
            >
              {/* Crisp Custom Vector Device Render */}
              <div className="relative">
                <PhoneVectorIllustration variant={phone.deviceVariant} />
                {/* Requested "100% Quality Tested" Badge */}
                <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-md bg-[#FACC15] px-2.5 py-1 text-[11px] font-extrabold text-[#0A0A0A] shadow-sm">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>100% Quality Tested</span>
                </div>
              </div>

              {/* Uniform Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    {phone.brand} · {phone.finishLabel}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-extrabold text-slate-950">
                    {phone.model}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-emerald-700">
                    {phone.condition}
                  </p>

                  {/* Key Specs List */}
                  <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-3.5 text-xs text-slate-600">
                    {phone.specs.map((spec) => (
                      <li key={spec} className="flex items-center gap-2">
                        <span
                          className="h-1 w-1 shrink-0 rounded-full bg-slate-400"
                          aria-hidden="true"
                        />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Working WhatsApp Price Check CTA */}
                <div className="mt-5 pt-2">
                  <button
                    type="button"
                    onClick={() => handleCheckPrice(phone)}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#10B981] px-4 py-2.5 text-sm font-bold text-white transition-colors duration-150 hover:bg-emerald-600 active:scale-[0.99] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Check Price on WhatsApp</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Clean Buyback / Exchange Callout Row */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#0A0A0A] px-6 py-6 text-white sm:flex-row sm:items-center sm:px-8">
          <div>
            <h3 className="font-display text-lg font-bold text-white sm:text-xl">
              Looking for another model or want instant cash for your old phone?
            </h3>
            <p className="mt-1 text-sm text-slate-300">
              Our 2nd-hand stock updates daily. Message us your budget or bring your old mobile
              for an on-the-spot valuation.
            </p>
          </div>
          <button
            type="button"
            onClick={onStartExchange}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#FACC15] px-5 py-2.5 text-sm font-bold text-[#0A0A0A] transition-colors hover:bg-yellow-300 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
          >
            <span>Get Exchange Estimate</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};
