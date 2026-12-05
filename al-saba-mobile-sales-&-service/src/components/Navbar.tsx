import React, { useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { NAV_LINKS, STORE_INFO } from '../data/storeData';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace('#', '');
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0A0A0A]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-[72px] sm:gap-6 sm:px-6 lg:gap-8">
        {/* Zone 1: Custom Yellow & Black Logo Badge + Bold Brand Title */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          className="flex min-w-0 flex-1 items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] lg:flex-initial lg:shrink-0"
        >
          <BrandLogo className="h-9 w-9 shrink-0 sm:h-10 sm:w-10" />
          <span className="font-display truncate text-sm font-extrabold tracking-tight text-white sm:text-base xl:text-lg whitespace-nowrap">
            {STORE_INFO.name}
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Smooth-Scroll Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-4 lg:flex xl:gap-6"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="relative rounded py-1 text-sm font-medium text-slate-300 transition-colors duration-150 hover:text-[#FACC15] whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#FACC15] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action CTA (Call) + Mobile Menu Toggle */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={`tel:+${STORE_INFO.primaryPhoneRaw}`}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#FACC15] px-3 py-2 text-xs font-bold text-[#0A0A0A] transition-colors duration-150 hover:bg-yellow-300 active:scale-[0.98] sm:gap-2 sm:px-4 sm:text-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]"
          >
            <Phone className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
            <span className="font-mono tabular-nums">Call: {STORE_INFO.primaryPhoneShort}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white transition-colors hover:border-[#FACC15] hover:text-[#FACC15] lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-white/10 bg-[#0A0A0A] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-medium text-slate-200 transition-colors hover:bg-white/5 hover:text-[#FACC15]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-3 border-t border-white/10 pt-3 flex flex-col gap-2">
            <a
              href={`tel:+${STORE_INFO.secondaryPhoneRaw}`}
              className="flex min-h-[44px] items-center justify-between rounded-lg border border-white/15 px-3 py-2 text-xs font-medium text-slate-300 hover:border-[#FACC15] hover:text-white"
            >
              <span>Secondary Helpline</span>
              <span className="font-mono tabular-nums text-[#FACC15]">
                {STORE_INFO.secondaryPhoneDisplay}
              </span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
