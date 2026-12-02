import React from 'react';

interface BrandMarkProps {
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ className = 'h-8 w-8' }) => {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer delicate ring */}
      <circle
        cx="32"
        cy="32"
        r="29"
        stroke="currentColor"
        strokeOpacity="0.45"
        strokeWidth="1.1"
      />
      {/* Inner fine ring */}
      <circle
        cx="32"
        cy="32"
        r="24.5"
        stroke="#C5A059"
        strokeWidth="1.2"
      />
      {/* Top botanical crest diamond */}
      <path
        d="M32 4.5L34.4 8.2L32 11.9L29.6 8.2L32 4.5Z"
        fill="#C5A059"
      />
      {/* Subtle side botanical leaves */}
      <path
        d="M11.5 24C13.5 19.5 17 16.5 21 15C18.5 18.5 16 21.5 11.5 24Z"
        fill="#C5A059"
        fillOpacity="0.75"
      />
      <path
        d="M52.5 24C50.5 19.5 47 16.5 43 15C45.5 18.5 48 21.5 52.5 24Z"
        fill="#C5A059"
        fillOpacity="0.75"
      />
      {/* Interlocking EA editorial monogram */}
      <text
        x="32"
        y="39"
        textAnchor="middle"
        fill="currentColor"
        style={{
          fontFamily: '"Cormorant Garamond", Georgia, serif',
          fontSize: '23px',
          fontWeight: 500,
          letterSpacing: '0.06em',
        }}
      >
        EA
      </text>
    </svg>
  );
};

interface BrandLogoProps {
  markClassName?: string;
  textClassName?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  markClassName = 'h-8 w-8 sm:h-9 sm:w-9',
  textClassName = 'text-xl sm:text-2xl',
}) => {
  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
      <BrandMark className={markClassName} />
      <span className={`font-serif font-medium tracking-[0.22em] ${textClassName}`}>
        EVER AFTER
      </span>
    </span>
  );
};
