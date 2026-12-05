import React from 'react';

interface BrandLogoProps {
  className?: string;
}

/**
 * Custom yellow-and-black house-with-smartphone logo badge
 * matching the official AL-SABA MOBILE SALES & SERVICE shop banner.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({ className = 'h-10 w-10' }) => {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Badge Base */}
      <rect width="64" height="64" rx="14" fill="#FACC15" />
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="12"
        stroke="#0A0A0A"
        strokeWidth="2.5"
      />
      {/* House Roof & Walls in Jet Black */}
      <path
        d="M11 30.5L32 13L53 30.5"
        stroke="#0A0A0A"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17 26.5V49C17 50.6569 18.3431 52 20 52H44C45.6569 52 47 50.6569 47 49V26.5"
        stroke="#0A0A0A"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Smartphone Centered Inside House */}
      <rect
        x="24.5"
        y="25.5"
        width="15"
        height="22.5"
        rx="3"
        fill="#0A0A0A"
      />
      {/* Smartphone Screen */}
      <rect x="26.75" y="28.5" width="10.5" height="14.5" rx="1.2" fill="#FACC15" />
      {/* Speaker Notch & Home Pill */}
      <rect x="29.75" y="26.8" width="4.5" height="1" rx="0.5" fill="#FACC15" />
      <circle cx="32" cy="45.4" r="1.25" fill="#FACC15" />
      {/* Signal Arc inside Screen */}
      <path
        d="M29.2 35.8L31.4 38L35 33.4"
        stroke="#0A0A0A"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
