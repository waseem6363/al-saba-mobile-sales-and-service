import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SUPPORTED_BRANDS } from '../data/storeData';

interface BrandsSectionProps {
  onSelectBrand: (brandName: string) => void;
}

export const BrandsSection: React.FC<BrandsSectionProps> = ({ onSelectBrand }) => {
  return (
    <section id="brands" className="border-b border-slate-200 bg-[#F8FAFC] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-amber-700">
            Multi-Brand Parts &amp; Repair Expertise
          </p>
          <h2
            className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            All Major Smartphone Brands Supported
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            From flagship AMOLED displays to everyday charging ports, covers, and batteries —
            select your brand below to jump straight to our instant repair quote form.
          </p>
        </div>

        {/* 12 Crisp Brand Cards Grid */}
        <div className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 lg:gap-4">
          {SUPPORTED_BRANDS.map((brand) => (
            <button
              key={brand.name}
              type="button"
              onClick={() => onSelectBrand(brand.name)}
              className="group flex flex-col items-start justify-between rounded-xl border border-slate-200 bg-white p-4 text-left transition-all duration-150 hover:-translate-y-0.5 hover:border-[#0A0A0A] hover:shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A]"
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-slate-400 group-hover:text-amber-600 transition-colors">
                  {brand.shortMark}
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-slate-300 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#0A0A0A]"
                  aria-hidden="true"
                />
              </div>

              <div className="mt-4">
                <span className="font-display block text-base font-extrabold text-slate-950">
                  {brand.name}
                </span>
                <span className="mt-0.5 block text-xs text-slate-500">
                  {brand.specialty}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
