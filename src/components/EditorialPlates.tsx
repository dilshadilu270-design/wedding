import React, { useState } from 'react';
import type { PlateVariant } from '../data/weddingData';

interface WeddingImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export const WeddingImage: React.FC<WeddingImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'Ever After Atelier',
  loading = 'lazy',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F4E6E4] via-[#FAF8F4] to-[#EDE3D2] p-8 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          className="mb-3 text-[#8C6A28]"
          aria-hidden="true"
        >
          <circle cx="24" cy="24" r="21" stroke="currentColor" strokeWidth="1" strokeDasharray="2 3" />
          <path
            d="M24 12C27 17 32 19 32 25C32 29.4 28.4 33 24 33C19.6 33 16 29.4 16 25C16 19 21 17 24 12Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path d="M24 18V33" stroke="currentColor" strokeWidth="1" />
        </svg>
        <span className="font-serif text-lg text-[#181512]">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};

interface EditorialPlateProps {
  variant: PlateVariant;
  className?: string;
}

export const EditorialPlate: React.FC<EditorialPlateProps> = ({ variant, className = '' }) => {
  switch (variant) {
    case 'botanical-peony':
      return (
        <div
          className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#FFFDF9] via-[#F6EFE9] to-[#F4E6E4] p-8 ${className}`}
        >
          <div className="pointer-events-none absolute inset-4 border border-[#C5A059]/30" />
          <svg
            viewBox="0 0 320 320"
            className="h-full max-h-64 w-full max-w-64 text-[#8C6A28]"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M160 275 C160 210, 152 165, 162 110"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <path
              d="M158 220 C125 202, 102 185, 88 158 C115 162, 138 178, 158 202"
              fill="#E8CFCB"
              fillOpacity="0.45"
              stroke="currentColor"
              strokeWidth="1"
            />
            <path
              d="M160 198 C195 182, 222 165, 236 135 C206 142, 182 158, 160 185"
              fill="#E8CFCB"
              fillOpacity="0.35"
              stroke="currentColor"
              strokeWidth="1"
            />
            <circle cx="160" cy="96" r="44" fill="#FFFDF9" stroke="currentColor" strokeWidth="1.1" />
            <path
              d="M160 52 C182 62, 198 85, 185 112 C170 124, 145 124, 134 108 C124 85, 138 60, 160 52 Z"
              fill="#F4E6E4"
              fillOpacity="0.7"
              stroke="currentColor"
              strokeWidth="1"
            />
            <path
              d="M160 66 C174 74, 182 90, 173 104 C162 112, 149 109, 144 98 C139 85, 148 72, 160 66 Z"
              fill="#FFFDF9"
              stroke="currentColor"
              strokeWidth="0.9"
            />
            <circle cx="160" cy="92" r="9" fill="#C5A059" fillOpacity="0.45" stroke="currentColor" strokeWidth="0.8" />
            <path d="M98 250 Q160 236 222 250" stroke="currentColor" strokeWidth="0.7" strokeDasharray="3 4" />
          </svg>
          <span className="mt-3 font-serif text-xs tracking-[0.22em] text-[#575049]">
            PLATE VII · BOTANICAL ARCHIVE
          </span>
        </div>
      );

    case 'couture-silhouette':
      return (
        <div
          className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#FAF6F0] via-[#FFFDF9] to-[#F2E9E4] p-8 ${className}`}
        >
          <div className="pointer-events-none absolute inset-4 border border-[#181512]/10" />
          <svg
            viewBox="0 0 280 380"
            className="h-full max-h-80 w-full text-[#181512]"
            fill="none"
            aria-hidden="true"
          >
            <ellipse cx="140" cy="54" rx="14" ry="18" stroke="#8C6A28" strokeWidth="1" />
            <path d="M126 52 C110 80, 95 145, 76 290" stroke="#C5A059" strokeWidth="0.8" strokeDasharray="2 3" />
            <path d="M154 52 C175 85, 198 155, 224 315" stroke="#C5A059" strokeWidth="0.8" strokeDasharray="2 3" />
            <path
              d="M112 95 C128 88, 152 88, 168 95 L154 142 L126 142 Z"
              fill="#F4E6E4"
              fillOpacity="0.6"
              stroke="currentColor"
              strokeWidth="1.1"
            />
            <path
              d="M126 142 C108 188, 86 268, 70 330 C112 342, 168 342, 214 330 C196 265, 172 188, 154 142 Z"
              fill="#FFFDF9"
              stroke="currentColor"
              strokeWidth="1.15"
            />
            <path d="M140 142 C136 210, 128 275, 122 335" stroke="#8C6A28" strokeWidth="0.7" />
            <path d="M144 142 C152 210, 164 275, 174 334" stroke="#8C6A28" strokeWidth="0.7" />
          </svg>
          <span className="mt-2 font-serif text-xs tracking-[0.22em] text-[#575049]">
            PLATE VIII · ATELIER COUTURE
          </span>
        </div>
      );

    case 'tablescape-candelabra':
      return (
        <div
          className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#F7F2E8] via-[#FAF8F4] to-[#EFE5D5] p-8 ${className}`}
        >
          <div className="pointer-events-none absolute inset-4 border border-[#C5A059]/35" />
          <svg
            viewBox="0 0 320 300"
            className="h-full max-h-64 w-full text-[#8C6A28]"
            fill="none"
            aria-hidden="true"
          >
            <line x1="48" y1="242" x2="272" y2="242" stroke="#181512" strokeOpacity="0.3" strokeWidth="1" />
            <path d="M160 112 V242 M136 242 H184" stroke="currentColor" strokeWidth="1.4" />
            <path d="M160 170 C130 170, 114 150, 114 128" stroke="currentColor" strokeWidth="1.2" />
            <path d="M160 170 C190 170, 206 150, 206 128" stroke="currentColor" strokeWidth="1.2" />
            <rect x="108" y="88" width="12" height="40" fill="#FFFDF9" stroke="currentColor" strokeWidth="0.9" />
            <rect x="154" y="72" width="12" height="40" fill="#FFFDF9" stroke="currentColor" strokeWidth="0.9" />
            <rect x="200" y="88" width="12" height="40" fill="#FFFDF9" stroke="currentColor" strokeWidth="0.9" />
            <path d="M114 74 C118 80, 118 85, 114 87 C110 85, 110 80, 114 74 Z" fill="#C5A059" />
            <path d="M160 58 C164 64, 164 69, 160 71 C156 69, 156 64, 160 58 Z" fill="#C5A059" />
            <path d="M206 74 C210 80, 210 85, 206 87 C202 85, 202 80, 206 74 Z" fill="#C5A059" />
            <path d="M68 192 H96 C96 208, 88 216, 82 216 C76 216, 68 208, 68 192 Z" fill="#F4E6E4" fillOpacity="0.5" stroke="#181512" strokeOpacity="0.45" strokeWidth="0.9" />
            <path d="M82 216 V242 M72 242 H92" stroke="#181512" strokeOpacity="0.45" strokeWidth="0.9" />
            <ellipse cx="240" cy="236" rx="22" ry="6" fill="#FFFDF9" stroke="currentColor" strokeWidth="0.9" />
          </svg>
          <span className="mt-2 font-serif text-xs tracking-[0.22em] text-[#575049]">
            PLATE IX · TABLESCAPE STUDY
          </span>
        </div>
      );

    case 'floral-stage-elevation':
      return (
        <div
          className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-tr from-[#F4E6E4]/65 via-[#FAF8F4] to-[#F3EAD8] p-8 ${className}`}
        >
          <div className="pointer-events-none absolute inset-4 border border-[#C5A059]/35" />
          <svg
            viewBox="0 0 420 260"
            className="h-full max-h-60 w-full text-[#181512]"
            fill="none"
            aria-hidden="true"
          >
            <path d="M60 220 H360" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
            <path d="M82 220 V110 C82 54, 148 36, 210 36 C272 36, 338 54, 338 110 V220" stroke="#8C6A28" strokeWidth="1.2" />
            <path d="M116 220 V120 C116 78, 162 62, 210 62 C258 62, 304 78, 304 120 V220" stroke="#8C6A28" strokeOpacity="0.55" strokeWidth="1" />
            <circle cx="96" cy="112" r="22" fill="#E8CFCB" fillOpacity="0.6" stroke="#8C6A28" strokeWidth="0.8" />
            <circle cx="122" cy="76" r="26" fill="#FFFDF9" fillOpacity="0.9" stroke="#8C6A28" strokeWidth="0.8" />
            <circle cx="210" cy="46" r="28" fill="#F4E6E4" fillOpacity="0.85" stroke="#8C6A28" strokeWidth="0.9" />
            <circle cx="298" cy="76" r="26" fill="#FFFDF9" fillOpacity="0.9" stroke="#8C6A28" strokeWidth="0.8" />
            <circle cx="324" cy="112" r="22" fill="#E8CFCB" fillOpacity="0.6" stroke="#8C6A28" strokeWidth="0.8" />
            <rect x="166" y="182" width="88" height="38" fill="#FFFDF9" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
          </svg>
          <span className="mt-2 font-serif text-xs tracking-[0.22em] text-[#575049]">
            PLATE X · STAGE ELEVATION
          </span>
        </div>
      );

    case 'calligraphy-wax-seal':
      return (
        <div
          className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#FFFDF9] via-[#F7F1E8] to-[#F4E6E4]/80 p-8 ${className}`}
        >
          <div className="pointer-events-none absolute inset-4 border border-[#C5A059]/30" />
          <div className="relative flex h-48 w-40 flex-col items-center justify-between border border-[#181512]/15 bg-[#FFFDF9] p-5 shadow-sm">
            <div className="w-full space-y-2 pt-2 text-center">
              <div className="mx-auto h-px w-12 bg-[#C5A059]/60" />
              <p className="font-serif text-sm italic text-[#181512]">Menu du Soir</p>
              <p className="text-[9px] tracking-[0.24em] text-[#575049]">VILLA BALBIANELLO</p>
              <div className="mx-auto h-px w-20 bg-[#181512]/10" />
              <p className="font-serif text-xs text-[#575049]">Burrata &amp; Fig Tartine</p>
              <p className="font-serif text-xs text-[#575049]">Risotto al Tartufo</p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#8C6A28] bg-[#C5A059]/25 font-serif text-xs font-semibold text-[#8C6A28]">
              EA
            </div>
          </div>
          <span className="mt-4 font-serif text-xs tracking-[0.22em] text-[#575049]">
            PLATE XI · BESPOKE PAPETERIE
          </span>
        </div>
      );

    case 'villa-archway':
    default:
      return (
        <div
          className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#FAF8F4] via-[#F5EFE6] to-[#EADFD3] p-8 ${className}`}
        >
          <div className="pointer-events-none absolute inset-4 border border-[#8C6A28]/25" />
          <svg
            viewBox="0 0 280 340"
            className="h-full max-h-72 w-full text-[#8C6A28]"
            fill="none"
            aria-hidden="true"
          >
            <rect x="44" y="34" width="192" height="268" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" />
            <path d="M74 302 V154 C74 106, 104 82, 140 82 C176 82, 206 106, 206 154 V302" fill="#FFFDF9" fillOpacity="0.7" stroke="currentColor" strokeWidth="1.2" />
            <path d="M84 268 Q140 245 196 268" stroke="currentColor" strokeOpacity="0.45" strokeWidth="0.9" />
            <path d="M98 286 Q140 264 182 286" stroke="currentColor" strokeOpacity="0.45" strokeWidth="0.9" />
            <circle cx="140" cy="186" r="24" fill="#F4E6E4" fillOpacity="0.55" stroke="currentColor" strokeWidth="0.8" />
            <path d="M140 162 V210 M116 186 H164" stroke="currentColor" strokeOpacity="0.4" strokeWidth="0.7" />
          </svg>
          <span className="mt-2 font-serif text-xs tracking-[0.22em] text-[#575049]">
            PLATE XII · ARCHITECTURAL LOGGIA
          </span>
        </div>
      );
  }
};
