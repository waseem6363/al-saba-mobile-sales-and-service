import React from 'react';
import { SecondHandPhone } from '../data/storeData';

/**
 * High-contrast technical smartphone & diagnostics showcase for the Hero section.
 * Pure inline SVG — zero external dependencies, instant load.
 */
export const HeroDeviceShowcase: React.FC = () => {
  return (
    <div className="relative flex h-full min-h-[340px] w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#121214] p-6 sm:p-8">
      {/* Subtle Architectural Blueprint Grid */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern id="heroGrid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path
              d="M 32 0 L 0 0 0 32"
              fill="none"
              stroke="rgba(250, 204, 21, 0.22)"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#heroGrid)" />
      </svg>

      {/* Main Precision Smartphone + Display Layer Vector */}
      <svg
        viewBox="0 0 420 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 h-auto w-full max-w-[400px]"
        role="img"
        aria-label="Smartphone display replacement and hardware service diagram"
      >
        {/* Subtle Gold Halo Behind Device */}
        <circle cx="210" cy="170" r="126" fill="url(#goldGlow)" />
        <defs>
          <radialGradient id="goldGlow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(210 170) rotate(90) scale(126)">
            <stop stopColor="#FACC15" stopOpacity="0.22" />
            <stop offset="1" stopColor="#FACC15" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Back Chassis Shadow Layer (Exploded Display Effect) */}
        <rect
          x="150"
          y="40"
          width="148"
          height="268"
          rx="26"
          fill="#1B1B1F"
          stroke="#FACC15"
          strokeOpacity="0.35"
          strokeWidth="1.5"
          strokeDasharray="6 4"
        />

        {/* Primary Smartphone Frame */}
        <rect
          x="122"
          y="26"
          width="148"
          height="268"
          rx="26"
          fill="#0A0A0A"
          stroke="#FACC15"
          strokeWidth="2.5"
        />

        {/* Inner AMOLED Display Glass */}
        <rect
          x="131"
          y="36"
          width="130"
          height="248"
          rx="19"
          fill="#17171B"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1"
        />

        {/* Dynamic Island / Top Speaker */}
        <rect x="174" y="45" width="44" height="10" rx="5" fill="#0A0A0A" />
        <circle cx="207" cy="50" r="2.5" fill="#334155" />

        {/* Screen Brand Emblem & Diagnostic Visual */}
        <rect x="145" y="72" width="102" height="72" rx="12" fill="#0A0A0A" stroke="rgba(250,204,21,0.4)" strokeWidth="1" />
        <path
          d="M174 106L196 89L218 106"
          stroke="#FACC15"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="188" y="102" width="16" height="24" rx="3" fill="#FACC15" />
        <path
          d="M193 114L195.5 116.5L199.5 111.5"
          stroke="#0A0A0A"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Clean Diagnostic Bars inside Phone Screen */}
        <rect x="145" y="158" width="102" height="32" rx="8" fill="#1E2028" />
        <rect x="155" y="168" width="52" height="4" rx="2" fill="#FACC15" />
        <rect x="155" y="177" width="82" height="4" rx="2" fill="#334155" />
        <rect x="155" y="177" width="74" height="4" rx="2" fill="#10B981" />

        <rect x="145" y="198" width="47" height="44" rx="8" fill="#1E2028" />
        <rect x="154" y="208" width="18" height="18" rx="4" fill="#FACC15" fillOpacity="0.18" />
        <path d="M160 217H166M163 214V220" stroke="#FACC15" strokeWidth="1.8" strokeLinecap="round" />
        <rect x="154" y="232" width="29" height="3.5" rx="1.75" fill="#94A3B8" />

        <rect x="200" y="198" width="47" height="44" rx="8" fill="#1E2028" />
        <rect x="209" y="208" width="18" height="18" rx="4" fill="#10B981" fillOpacity="0.18" />
        <path d="M214 217L217 220L222 214" stroke="#10B981" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="209" y="232" width="29" height="3.5" rx="1.75" fill="#94A3B8" />

        {/* Home Gesture Bar */}
        <rect x="174" y="272" width="44" height="3.5" rx="1.75" fill="#64748B" />

        {/* Left Callout Tag: Original Display */}
        <g>
          <line x1="88" y1="104" x2="122" y2="104" stroke="#FACC15" strokeWidth="1.5" />
          <circle cx="122" cy="104" r="3.5" fill="#FACC15" />
          <rect x="12" y="84" width="96" height="40" rx="8" fill="#0A0A0A" stroke="rgba(255,255,255,0.18)" />
          <text x="24" y="101" fill="#FACC15" fontSize="10" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            DISPLAY
          </text>
          <text x="24" y="115" fill="#E2E8F0" fontSize="9.5" fontFamily="DM Sans, sans-serif">
            Same-Day Fit
          </text>
        </g>

        {/* Right Callout Tag: Quality Tested */}
        <g>
          <line x1="270" y1="192" x2="310" y2="192" stroke="#10B981" strokeWidth="1.5" />
          <circle cx="270" cy="192" r="3.5" fill="#10B981" />
          <rect x="304" y="172" width="104" height="40" rx="8" fill="#0A0A0A" stroke="rgba(255,255,255,0.18)" />
          <text x="316" y="189" fill="#10B981" fontSize="10" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            2ND-HAND
          </text>
          <text x="316" y="203" fill="#E2E8F0" fontSize="9.5" fontFamily="DM Sans, sans-serif">
            100% Tested
          </text>
        </g>

        {/* Bottom Left Accessory Accent: Fast Charger Plug */}
        <g>
          <rect x="24" y="232" width="76" height="44" rx="8" fill="#0A0A0A" stroke="rgba(255,255,255,0.15)" />
          <path d="M40 250H54V258C54 261.314 51.3137 264 48 264H46C42.6863 264 40 261.314 40 258V250Z" fill="#FACC15" />
          <path d="M43 245V250M51 245V250" stroke="#FACC15" strokeWidth="2" strokeLinecap="round" />
          <text x="61" y="252" fill="#FFFFFF" fontSize="9.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
            All
          </text>
          <text x="61" y="264" fill="#94A3B8" fontSize="9" fontFamily="DM Sans, sans-serif">
            Spares
          </text>
        </g>

        {/* Top Right Remote / Recharge Accent */}
        <g>
          <rect x="316" y="64" width="90" height="44" rx="8" fill="#0A0A0A" stroke="rgba(255,255,255,0.15)" />
          <rect x="328" y="74" width="16" height="24" rx="3" stroke="#FACC15" strokeWidth="1.6" />
          <circle cx="336" cy="81" r="2" fill="#FACC15" />
          <circle cx="333" cy="88" r="1.2" fill="#94A3B8" />
          <circle cx="339" cy="88" r="1.2" fill="#94A3B8" />
          <circle cx="336" cy="93" r="1.2" fill="#94A3B8" />
          <text x="352" y="84" fill="#FFFFFF" fontSize="9.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
            TV & AC
          </text>
          <text x="352" y="96" fill="#94A3B8" fontSize="9" fontFamily="DM Sans, sans-serif">
            Remotes
          </text>
        </g>
      </svg>
    </div>
  );
};

/**
 * Bespoke crisp industrial vector illustrations for each Featured 2nd-Hand Phone.
 */
export const PhoneVectorIllustration: React.FC<{
  variant: SecondHandPhone['deviceVariant'];
}> = ({ variant }) => {
  return (
    <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-t-xl bg-[#0F1115] p-5">
      {/* Subtle architectural dot backdrop */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`dots-${variant}`} width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="#FACC15" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#dots-${variant})`} />
      </svg>

      {variant === 'iphone13' && (
        <svg viewBox="0 0 220 165" className="relative z-10 h-full w-auto" fill="none" aria-hidden="true">
          {/* Front + Back Overlapping iPhone 13 Silhouette */}
          <rect x="44" y="14" width="76" height="138" rx="14" fill="#18181B" stroke="#3F3F46" strokeWidth="2" />
          {/* Diagonal Camera Module */}
          <rect x="52" y="22" width="32" height="32" rx="8" fill="#09090B" stroke="#52525B" strokeWidth="1.2" />
          <circle cx="61.5" cy="31.5" r="5.5" fill="#1E293B" stroke="#FACC15" strokeWidth="1.2" />
          <circle cx="74.5" cy="44.5" r="5.5" fill="#1E293B" stroke="#FACC15" strokeWidth="1.2" />
          <circle cx="74.5" cy="31" r="2.2" fill="#FEF08A" />
          {/* Front Screen Card */}
          <rect x="96" y="22" width="78" height="134" rx="14" fill="#0A0A0A" stroke="#FACC15" strokeWidth="2" />
          <rect x="102" y="28" width="66" height="122" rx="10" fill="url(#iphoneScreen)" />
          <path d="M121 28H149V33C149 35.2 147.2 37 145 37H125C122.8 37 121 35.2 121 33V28Z" fill="#0A0A0A" />
          <rect x="122" y="142" width="26" height="2.5" rx="1.25" fill="#FFFFFF" fillOpacity="0.7" />
          <defs>
            <linearGradient id="iphoneScreen" x1="102" y1="28" x2="168" y2="150" gradientUnits="userSpaceOnUse">
              <stop stopColor="#1E293B" />
              <stop offset="0.55" stopColor="#0F172A" />
              <stop offset="1" stopColor="#334155" />
            </linearGradient>
          </defs>
        </svg>
      )}

      {variant === 'galaxya54' && (
        <svg viewBox="0 0 220 165" className="relative z-10 h-full w-auto" fill="none" aria-hidden="true">
          {/* Back Floating Vertical Triple Lens (Galaxy A54 signature) */}
          <rect x="44" y="14" width="76" height="138" rx="13" fill="#1E293B" stroke="#475569" strokeWidth="2" />
          <circle cx="62" cy="32" r="6" fill="#09090B" stroke="#94A3B8" strokeWidth="1.4" />
          <circle cx="62" cy="48" r="6" fill="#09090B" stroke="#94A3B8" strokeWidth="1.4" />
          <circle cx="62" cy="64" r="6" fill="#09090B" stroke="#94A3B8" strokeWidth="1.4" />
          <circle cx="75" cy="40" r="2.2" fill="#FEF08A" />
          {/* Front Infinity-O Super AMOLED Screen */}
          <rect x="96" y="22" width="78" height="134" rx="13" fill="#0A0A0A" stroke="#FACC15" strokeWidth="2" />
          <rect x="102" y="28" width="66" height="122" rx="9" fill="url(#galaxyScreen)" />
          <circle cx="135" cy="35" r="2.5" fill="#0A0A0A" />
          <circle cx="135" cy="92" r="22" fill="#FACC15" fillOpacity="0.14" stroke="#FACC15" strokeOpacity="0.45" />
          <defs>
            <linearGradient id="galaxyScreen" x1="102" y1="28" x2="168" y2="150" gradientUnits="userSpaceOnUse">
              <stop stopColor="#0F172A" />
              <stop offset="1" stopColor="#1E293B" />
            </linearGradient>
          </defs>
        </svg>
      )}

      {variant === 'nordce3' && (
        <svg viewBox="0 0 220 165" className="relative z-10 h-full w-auto" fill="none" aria-hidden="true">
          {/* OnePlus Nord CE 3 Dual Circular Ring Back */}
          <rect x="44" y="14" width="76" height="138" rx="13" fill="#134E4A" stroke="#2DD4BF" strokeOpacity="0.5" strokeWidth="2" />
          <circle cx="63" cy="35" r="9" fill="#0A0A0A" stroke="#99F6E4" strokeWidth="1.4" />
          <circle cx="63" cy="35" r="4" fill="#1E293B" />
          <circle cx="63" cy="57" r="9" fill="#0A0A0A" stroke="#99F6E4" strokeWidth="1.4" />
          <circle cx="60" cy="57" r="2.8" fill="#1E293B" />
          <circle cx="66" cy="57" r="2.8" fill="#1E293B" />
          <circle cx="79" cy="46" r="2.3" fill="#FEF08A" />
          {/* Front 120Hz Fluid AMOLED */}
          <rect x="96" y="22" width="78" height="134" rx="13" fill="#0A0A0A" stroke="#FACC15" strokeWidth="2" />
          <rect x="102" y="28" width="66" height="122" rx="9" fill="url(#nordScreen)" />
          <circle cx="135" cy="34" r="2.3" fill="#0A0A0A" />
          <path d="M112 115L158 70" stroke="#FACC15" strokeOpacity="0.4" strokeWidth="2" />
          <path d="M112 126L158 81" stroke="#10B981" strokeOpacity="0.45" strokeWidth="2" />
          <defs>
            <linearGradient id="nordScreen" x1="102" y1="28" x2="168" y2="150" gradientUnits="userSpaceOnUse">
              <stop stopColor="#042F2E" />
              <stop offset="1" stopColor="#0F172A" />
            </linearGradient>
          </defs>
        </svg>
      )}

      {variant === 'vivov27pro' && (
        <svg viewBox="0 0 220 165" className="relative z-10 h-full w-auto" fill="none" aria-hidden="true">
          {/* Vivo V27 Pro Rectangular Island + Aura Light Ring */}
          <rect x="44" y="14" width="76" height="138" rx="14" fill="#18181B" stroke="#52525B" strokeWidth="2" />
          <rect x="52" y="22" width="28" height="48" rx="6" fill="#09090B" stroke="#71717A" strokeWidth="1.2" />
          <circle cx="62" cy="33" r="4.5" fill="#1E293B" stroke="#CBD5E1" strokeWidth="1" />
          <circle cx="62" cy="46" r="4.5" fill="#1E293B" stroke="#CBD5E1" strokeWidth="1" />
          <circle cx="62" cy="59" r="4.5" fill="#1E293B" stroke="#CBD5E1" strokeWidth="1" />
          {/* Signature Aura Light Ring */}
          <circle cx="73" cy="33" r="4" stroke="#FACC15" strokeWidth="2" />
          {/* Front 3D Curved AMOLED */}
          <rect x="96" y="22" width="78" height="134" rx="14" fill="#0A0A0A" stroke="#FACC15" strokeWidth="2" />
          <rect x="101" y="27" width="68" height="124" rx="10" fill="url(#vivoScreen)" />
          <circle cx="135" cy="34" r="2.2" fill="#0A0A0A" />
          <circle cx="135" cy="88" r="18" stroke="#FACC15" strokeWidth="2" strokeOpacity="0.65" />
          <defs>
            <linearGradient id="vivoScreen" x1="101" y1="27" x2="169" y2="151" gradientUnits="userSpaceOnUse">
              <stop stopColor="#1E1B4B" />
              <stop offset="1" stopColor="#0F172A" />
            </linearGradient>
          </defs>
        </svg>
      )}
    </div>
  );
};

/**
 * Clean architectural vector frames for the 4 "Inside AL-SABA" gallery slots,
 * styled as crisp visual frames ready for real shop photos.
 */
export const ShopGalleryArtwork: React.FC<{
  variant: 'storefront' | 'workbench' | 'shelves' | 'coverwall';
}> = ({ variant }) => {
  return (
    <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[#0E1014]">
      <svg viewBox="0 0 360 225" className="h-full w-full" fill="none" aria-hidden="true">
        <rect width="360" height="225" fill="#0E1014" />
        {/* Top Ambient Track Lights */}
        <line x1="24" y1="22" x2="336" y2="22" stroke="#27272A" strokeWidth="2" />
        <circle cx="84" cy="22" r="3" fill="#FACC15" />
        <circle cx="180" cy="22" r="3" fill="#FACC15" />
        <circle cx="276" cy="22" r="3" fill="#FACC15" />

        {variant === 'storefront' && (
          <>
            {/* Shop Banner Signboard */}
            <rect x="44" y="38" width="272" height="36" rx="6" fill="#0A0A0A" stroke="#FACC15" strokeWidth="2" />
            <rect x="56" y="46" width="20" height="20" rx="4" fill="#FACC15" />
            <path d="M60 56L66 50.5L72 56" stroke="#0A0A0A" strokeWidth="2" strokeLinecap="round" />
            <text x="86" y="61" fill="#FACC15" fontSize="13" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
              AL-SABA MOBILE SALES &amp; SERVICE
            </text>
            {/* Glass Display Counter */}
            <rect x="52" y="122" width="256" height="72" rx="8" fill="#18181B" stroke="#3F3F46" strokeWidth="1.5" />
            <rect x="64" y="132" width="232" height="26" rx="4" fill="#0F172A" stroke="#FACC15" strokeOpacity="0.4" />
            {/* Phones inside glass counter */}
            <rect x="82" y="138" width="24" height="14" rx="2" fill="#334155" />
            <rect x="122" y="138" width="24" height="14" rx="2" fill="#334155" />
            <rect x="162" y="138" width="24" height="14" rx="2" fill="#FACC15" fillOpacity="0.85" />
            <rect x="202" y="138" width="24" height="14" rx="2" fill="#334155" />
            <rect x="242" y="138" width="24" height="14" rx="2" fill="#334155" />
            {/* Entrance Steps */}
            <rect x="40" y="194" width="280" height="8" rx="2" fill="#27272A" />
          </>
        )}

        {variant === 'workbench' && (
          <>
            {/* ESD Anti-Static Mat */}
            <rect x="42" y="114" width="276" height="82" rx="8" fill="#111827" stroke="#334155" strokeWidth="1.5" />
            <rect x="62" y="128" width="144" height="54" rx="6" fill="#0F172A" stroke="#10B981" strokeOpacity="0.55" />
            {/* Open Smartphone Chassis on Mat */}
            <rect x="92" y="138" width="84" height="34" rx="5" fill="#1E293B" stroke="#FACC15" strokeWidth="1.5" />
            <rect x="102" y="145" width="28" height="20" rx="2" fill="#FACC15" fillOpacity="0.25" />
            <rect x="138" y="145" width="28" height="20" rx="2" fill="#10B981" fillOpacity="0.25" />
            {/* Hot Air / Soldering Station */}
            <rect x="224" y="128" width="74" height="54" rx="6" fill="#18181B" stroke="#52525B" />
            <rect x="234" y="138" width="38" height="16" rx="3" fill="#0A0A0A" />
            <text x="239" y="150" fill="#FACC15" fontSize="10" fontFamily="JetBrains Mono, monospace">
              340°C
            </text>
            <circle cx="283" cy="146" r="5" fill="#FACC15" />
            <circle cx="283" cy="164" r="5" fill="#10B981" />
            {/* Overhead Magnifier Lamp */}
            <path d="M110 42L146 84H214" stroke="#52525B" strokeWidth="3" strokeLinecap="round" />
            <rect x="154" y="76" width="68" height="14" rx="7" fill="#FACC15" />
          </>
        )}

        {variant === 'shelves' && (
          <>
            {/* 3 Illuminated Retail Shelves */}
            <rect x="46" y="48" width="268" height="8" rx="2" fill="#27272A" />
            <rect x="46" y="106" width="268" height="8" rx="2" fill="#27272A" />
            <rect x="46" y="164" width="268" height="8" rx="2" fill="#27272A" />
            {/* Shelf 1: Fast Charger Boxes */}
            {[64, 108, 152, 196, 240, 276].map((x, idx) => (
              <rect
                key={x}
                x={x}
                y="24"
                width="26"
                height="24"
                rx="4"
                fill={idx % 2 === 0 ? '#1E293B' : '#FACC15'}
                fillOpacity={idx % 2 === 0 ? 1 : 0.9}
                stroke="#334155"
              />
            ))}
            {/* Shelf 2: Neckbands & Audio */}
            {[68, 132, 196, 256].map((x) => (
              <g key={x}>
                <path
                  d={`M${x} 96C${x} 82 ${x + 36} 82 ${x + 36} 96`}
                  stroke="#FACC15"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx={x} cy="98" r="4" fill="#E2E8F0" />
                <circle cx={x + 36} cy="98" r="4" fill="#E2E8F0" />
              </g>
            ))}
            {/* Shelf 3: TV & AC Remotes Row */}
            {[66, 106, 146, 186, 226, 266].map((x, idx) => (
              <rect
                key={x}
                x={x}
                y="124"
                width="22"
                height="40"
                rx="4"
                fill={idx === 2 ? '#FACC15' : '#18181B'}
                stroke="#52525B"
                strokeWidth="1.2"
              />
            ))}
          </>
        )}

        {variant === 'coverwall' && (
          <>
            {/* Pegboard Back Cover Display Wall */}
            <rect x="40" y="38" width="280" height="156" rx="8" fill="#141418" stroke="#27272A" strokeWidth="1.5" />
            {[58, 100, 142, 184, 226, 268].map((x, colIdx) => (
              <React.Fragment key={x}>
                {/* Row 1 Covers */}
                <rect
                  x={x}
                  y="52"
                  width="30"
                  height="56"
                  rx="6"
                  fill={colIdx === 1 || colIdx === 4 ? '#FACC15' : colIdx === 3 ? '#10B981' : '#27272A'}
                  stroke="rgba(255,255,255,0.16)"
                />
                <rect x={x + 5} y="58" width="9" height="12" rx="2.5" fill="#0A0A0A" />
                {/* Row 2 Covers */}
                <rect
                  x={x}
                  y="122"
                  width="30"
                  height="56"
                  rx="6"
                  fill={colIdx === 2 ? '#FACC15' : colIdx === 5 ? '#334155' : '#1E293B'}
                  stroke="rgba(255,255,255,0.16)"
                />
                <rect x={x + 5} y="128" width="9" height="12" rx="2.5" fill="#0A0A0A" />
              </React.Fragment>
            ))}
          </>
        )}
      </svg>
    </div>
  );
};

/**
 * Stylized vector street landmark map for Wadi (Jn.) — Jamia Masjid Main Gate.
 * Zero external iframes so preview always renders cleanly.
 */
export const WadiLandmarkMap: React.FC = () => {
  return (
    <svg
      viewBox="0 0 520 360"
      className="h-full w-full object-cover"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Map diagram showing AL-SABA MOBILE SALES & SERVICE beside Jamia Masjid Main Gate, Wadi Junction"
    >
      <rect width="520" height="360" fill="#111318" />

      {/* Subtle Map Grid */}
      <defs>
        <pattern id="mapGrid" width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M 28 0 L 0 0 0 28" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="520" height="360" fill="url(#mapGrid)" />

      {/* City Blocks */}
      <rect x="28" y="34" width="142" height="92" rx="10" fill="#191C24" />
      <rect x="218" y="34" width="274" height="92" rx="10" fill="#191C24" />
      <rect x="28" y="188" width="142" height="134" rx="10" fill="#191C24" />
      <rect x="218" y="188" width="274" height="134" rx="10" fill="#191C24" />

      {/* Roads: Main Road & Station Approach Road */}
      <rect x="0" y="138" width="520" height="38" fill="#232833" />
      <line x1="0" y1="157" x2="520" y2="157" stroke="#FACC15" strokeOpacity="0.45" strokeWidth="2" strokeDasharray="10 8" />

      <rect x="178" y="0" width="32" height="360" fill="#232833" />
      <line x1="194" y1="0" x2="194" y2="360" stroke="#94A3B8" strokeOpacity="0.3" strokeWidth="1.5" strokeDasharray="8 8" />

      {/* Road Labels */}
      <text x="244" y="161" fill="#CBD5E1" fontSize="11" fontWeight="600" fontFamily="DM Sans, sans-serif">
        JAMIA MASJID MAIN GATE ROAD · WADI (JN.)
      </text>

      {/* Landmark: Jamia Masjid Main Gate */}
      <rect x="234" y="54" width="124" height="54" rx="8" fill="#0F172A" stroke="#334155" strokeWidth="1.5" />
      <path d="M250 86V76C250 71.5 256 68 256 68C256 68 262 71.5 262 76V86" stroke="#10B981" strokeWidth="2" />
      <text x="272" y="77" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        Jamia Masjid
      </text>
      <text x="272" y="92" fill="#94A3B8" fontSize="10" fontFamily="DM Sans, sans-serif">
        Main Gate Landmark
      </text>

      {/* Landmark: Wadi Junction Railway Station Direction */}
      <rect x="44" y="214" width="110" height="44" rx="8" fill="#0F172A" stroke="#334155" strokeWidth="1.2" />
      <text x="58" y="233" fill="#E2E8F0" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        Wadi Junction
      </text>
      <text x="58" y="247" fill="#94A3B8" fontSize="9.5" fontFamily="DM Sans, sans-serif">
        Karnataka 585225
      </text>

      {/* Pin Marker: AL-SABA MOBILE SALES & SERVICE */}
      <g transform="translate(384, 88)">
        <circle cx="0" cy="0" r="34" fill="#FACC15" fillOpacity="0.16" />
        <circle cx="0" cy="0" r="18" fill="#FACC15" />
        <path
          d="M-6 -1L0 -6.5L6 -1M-4.5 -2V6H4.5V-2"
          stroke="#0A0A0A"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Shop Callout Card */}
      <rect x="242" y="206" width="236" height="94" rx="12" fill="#0A0A0A" stroke="#FACC15" strokeWidth="2" />
      <text x="260" y="231" fill="#FACC15" fontSize="12" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
        AL-SABA MOBILE SALES &amp; SERVICE
      </text>
      <text x="260" y="251" fill="#E2E8F0" fontSize="11" fontFamily="DM Sans, sans-serif">
        Beside Jamia Masjid Main Gate
      </text>
      <text x="260" y="268" fill="#94A3B8" fontSize="10.5" fontFamily="DM Sans, sans-serif">
        Wadi (Jn.), Karnataka 585225
      </text>
      <text x="260" y="287" fill="#10B981" fontSize="9.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
        9:00 AM – 9:00 PM (Open All 7 Days)
      </text>

      {/* Connector Line from Pin to Card */}
      <path d="M384 106V206" stroke="#FACC15" strokeWidth="2" strokeDasharray="4 4" />
    </svg>
  );
};
