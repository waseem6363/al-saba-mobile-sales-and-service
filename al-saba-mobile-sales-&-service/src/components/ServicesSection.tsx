import React, { useMemo, useState } from 'react';
import {
  Headphones,
  MessageCircle,
  Repeat,
  RotateCcw,
  Search,
  Smartphone,
  Tv,
  Wrench,
  X,
  Zap,
} from 'lucide-react';
import {
  SERVICE_CATEGORIES,
  SERVICES,
  ServiceCategory,
  ServiceItem,
} from '../data/storeData';

interface ServicesSectionProps {
  onWhatsApp: (message: string, label?: string) => void;
}

const SERVICE_ICONS: Record<ServiceItem['iconName'], React.ComponentType<{ className?: string }>> = {
  smartphone: Smartphone,
  wrench: Wrench,
  repeat: Repeat,
  headphones: Headphones,
  tv: Tv,
  zap: Zap,
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onWhatsApp }) => {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SERVICES.filter((service) => {
      const matchesCategory =
        selectedCategory === 'All' || service.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        service.title.toLowerCase().includes(q) ||
        service.description.toLowerCase().includes(q) ||
        service.category.toLowerCase().includes(q) ||
        service.keywords.some((kw) => kw.toLowerCase().includes(q)) ||
        service.highlights.some((h) => h.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, searchQuery]);

  const handleServiceWhatsApp = (service: ServiceItem) => {
    const message = `Hello AL-SABA MOBILE SALES & SERVICE, I would like to enquire about "${service.title}". Please share pricing and availability.`;
    onWhatsApp(message, service.title);
  };

  const resetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
  };

  return (
    <section id="services" className="border-b border-slate-200 bg-[#F8FAFC] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-amber-700">
              Complete Mobile &amp; Electronics Care
            </p>
            <h2
              className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Everything Your Phone &amp; Home Gadgets Need
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Filter by service category or search for any repair, accessory, remote, or
              recharge — and message our counter directly on WhatsApp.
            </p>
          </div>

          {/* Live Keyword Search Input */}
          <div className="w-full lg:w-80 xl:w-96">
            <label htmlFor="service-search" className="sr-only">
              Search services, repairs, accessories, or remotes
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="service-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search display, battery, cover, remote..."
                className="h-12 w-full rounded-xl border border-slate-300 bg-white pl-10 pr-10 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search query"
                  className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Working Category Filter Tabs */}
        <div
          className="mt-8 flex items-center gap-2 overflow-x-auto pb-2"
          role="tablist"
          aria-label="Filter services by category"
        >
          {SERVICE_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[40px] rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] ${
                  isActive
                    ? 'bg-[#0A0A0A] text-[#FACC15] shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Results Meta Line */}
        <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
          <span>
            Showing <strong className="font-mono tabular-nums text-slate-900">{filteredServices.length}</strong> of{' '}
            <span className="font-mono tabular-nums">{SERVICES.length}</span> core services
            {selectedCategory !== 'All' ? ` · ${selectedCategory}` : ''}
          </span>
          {(selectedCategory !== 'All' || searchQuery) && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 font-semibold text-slate-800 hover:text-amber-700 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
        </div>

        {/* 6 Crisp Service Cards Grid */}
        {filteredServices.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service) => {
              const Icon = SERVICE_ICONS[service.iconName];
              return (
                <article
                  key={service.id}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
                >
                  <div>
                    {/* Clean Icon Header + Editorial Index */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0A0A0A] text-[#FACC15] transition-colors duration-200 group-hover:bg-[#FACC15] group-hover:text-[#0A0A0A]">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs font-semibold tabular-nums text-slate-400">
                        {service.index} · {service.category}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <h3 className="mt-5 font-display text-xl font-bold text-slate-950">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {service.description}
                    </p>

                    {/* Clean Unboxed Highlights Metadata */}
                    <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-slate-100 pt-4 text-xs font-medium text-slate-500">
                      {service.highlights.map((item, idx) => (
                        <React.Fragment key={item}>
                          {idx > 0 && <span aria-hidden="true" className="text-slate-300">·</span>}
                          <span>{item}</span>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  {/* Working WhatsApp CTA Button */}
                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => handleServiceWhatsApp(service)}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#10B981] px-4 py-2.5 text-sm font-bold text-white transition-colors duration-150 hover:bg-emerald-600 active:scale-[0.99] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Enquire on WhatsApp</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center">
            <p className="font-display text-lg font-bold text-slate-900">
              No services matched &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="mt-2 text-sm text-slate-600">
              We repair and supply parts for almost every mobile model. Reset your search or
              message us directly on WhatsApp.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-50 cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Show All Services</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  onWhatsApp(
                    `Hello AL-SABA MOBILE SALES & SERVICE, I am looking for: ${searchQuery}. Is it available at your Wadi (Jn.) store?`,
                    'Custom Service Search'
                  )
                }
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#10B981] px-4 py-2 text-sm font-bold text-white hover:bg-emerald-600 cursor-pointer"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Ask About &ldquo;{searchQuery}&rdquo; on WhatsApp</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
