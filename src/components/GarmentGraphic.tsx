import React, { useState } from 'react';
import { GarmentSilhouette } from '../types/store';

interface GarmentGraphicProps {
  silhouette: GarmentSilhouette;
  colorHex: string;
  label?: string;
}

export const GarmentGraphic: React.FC<GarmentGraphicProps> = ({
  silhouette,
  colorHex,
  label,
}) => {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center bg-[#F2EFE9] p-6 select-none">
      <div
        className="pointer-events-none absolute inset-4 rounded-xl border border-black/[0.06]"
        aria-hidden="true"
      />
      <svg
        viewBox="0 0 240 200"
        className="h-4/5 w-4/5 drop-shadow-[0_12px_20px_rgba(18,19,22,0.12)] transition-transform duration-300 group-hover:scale-[1.03]"
        role="img"
        aria-label={label || 'Apparel technical flat illustration'}
      >
        {silhouette === 'hoodie' && (
          <g>
            {/* Hood */}
            <path
              d="M84 36 C84 18, 156 18, 156 36 L146 62 L94 62 Z"
              fill={colorHex}
              stroke="#121316"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M96 42 C106 30, 134 30, 144 42"
              fill="none"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Body & Sleeves */}
            <path
              d="M90 54 L46 74 L26 138 L48 146 L68 96 L68 172 L172 172 L172 96 L192 146 L214 138 L194 74 L150 54 Z"
              fill={colorHex}
              stroke="#121316"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            {/* Kangaroo Pocket */}
            <path
              d="M86 122 L154 122 L162 154 L78 154 Z"
              fill="rgba(0,0,0,0.12)"
              stroke="#121316"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Ribbed Hem & Drawcords */}
            <line x1="68" y1="162" x2="172" y2="162" stroke="#121316" strokeWidth="2" />
            <line x1="110" y1="60" x2="108" y2="92" stroke="#FAF9F6" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="130" y1="60" x2="132" y2="92" stroke="#FAF9F6" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        )}

        {silhouette === 'bomber' && (
          <g>
            <path
              d="M94 42 L48 64 L26 136 L50 144 L72 92 L72 168 L168 168 L168 92 L190 144 L214 136 L192 64 L146 42 Q120 56 94 42 Z"
              fill={colorHex}
              stroke="#121316"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <line x1="120" y1="50" x2="120" y2="168" stroke="#FAF9F6" strokeWidth="2.5" />
            <line x1="72" y1="156" x2="168" y2="156" stroke="#121316" strokeWidth="2" />
            <path d="M84 120 L102 138" stroke="#FAF9F6" strokeWidth="3" strokeLinecap="round" />
            <path d="M156 120 L138 138" stroke="#FAF9F6" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}

        {silhouette === 'tee' && (
          <g>
            <path
              d="M92 40 Q120 56 148 40 L198 62 L184 98 L162 88 L162 170 L78 170 L78 88 L56 98 L42 62 Z"
              fill={colorHex}
              stroke="#121316"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M92 40 Q120 62 148 40"
              fill="none"
              stroke="#121316"
              strokeWidth="3"
            />
            <rect x="108" y="49" width="24" height="8" rx="1" fill="#FAF9F6" opacity="0.85" />
          </g>
        )}

        {(silhouette === 'coord' || silhouette === 'cardigan') && (
          <g>
            <path
              d="M92 40 L46 62 L28 134 L50 142 L72 92 L72 168 L168 168 L168 92 L190 142 L212 134 L194 62 L148 40 Q120 58 92 40 Z"
              fill={colorHex}
              stroke="#121316"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <line x1="120" y1="50" x2="120" y2="168" stroke="#121316" strokeWidth="2" />
            <circle cx="120" cy="72" r="3.5" fill="#FAF9F6" stroke="#121316" strokeWidth="1.5" />
            <circle cx="120" cy="96" r="3.5" fill="#FAF9F6" stroke="#121316" strokeWidth="1.5" />
            <circle cx="120" cy="120" r="3.5" fill="#FAF9F6" stroke="#121316" strokeWidth="1.5" />
            <circle cx="120" cy="144" r="3.5" fill="#FAF9F6" stroke="#121316" strokeWidth="1.5" />
          </g>
        )}

        {silhouette === 'trouser' && (
          <g>
            <path
              d="M72 32 L168 32 L182 174 L132 174 L120 96 L108 174 L58 174 Z"
              fill={colorHex}
              stroke="#121316"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <line x1="72" y1="48" x2="168" y2="48" stroke="#121316" strokeWidth="2" />
            <line x1="94" y1="48" x2="90" y2="96" stroke="rgba(255,255,255,0.45)" strokeWidth="2" />
            <line x1="146" y1="48" x2="150" y2="96" stroke="rgba(255,255,255,0.45)" strokeWidth="2" />
            <line x1="120" y1="32" x2="120" y2="74" stroke="#121316" strokeWidth="2" />
          </g>
        )}

        {silhouette === 'tote' && (
          <g>
            <path
              d="M90 66 C90 26, 150 26, 150 66"
              fill="none"
              stroke="#121316"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M64 66 L176 66 L184 170 L56 170 Z"
              fill={colorHex}
              stroke="#121316"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <rect
              x="86"
              y="96"
              width="68"
              height="44"
              fill="rgba(255,255,255,0.16)"
              stroke="#121316"
              strokeWidth="1.8"
            />
            <text
              x="120"
              y="123"
              textAnchor="middle"
              fill="#FAF9F6"
              fontSize="12"
              fontWeight="700"
              letterSpacing="2"
            >
              ORVIX
            </text>
          </g>
        )}

        {silhouette === 'cap' && (
          <g>
            <path
              d="M52 122 C52 68, 178 68, 178 122 Z"
              fill={colorHex}
              stroke="#121316"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M115 68 C108 86, 108 104, 110 122"
              fill="none"
              stroke="#121316"
              strokeWidth="2"
            />
            <path
              d="M115 68 C126 86, 128 104, 128 122"
              fill="none"
              stroke="#121316"
              strokeWidth="2"
            />
            <path
              d="M50 122 Q120 112 204 134 Q165 144 108 132 Z"
              fill={colorHex}
              stroke="#121316"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <circle cx="115" cy="66" r="4" fill="#121316" />
          </g>
        )}
      </svg>
    </div>
  );
};

interface ProductImageProps {
  imageUrl?: string;
  silhouette: GarmentSilhouette;
  colorHex: string;
  alt: string;
  className?: string;
}

export const ProductVisual: React.FC<ProductImageProps> = ({
  imageUrl,
  silhouette,
  colorHex,
  alt,
  className = '',
}) => {
  const [failed, setFailed] = useState(false);

  if (!imageUrl || failed) {
    return (
      <div className={`h-full w-full ${className}`}>
        <GarmentGraphic silhouette={silhouette} colorHex={colorHex} label={alt} />
      </div>
    );
  }

  return (
    <img
      src={imageUrl}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover ${className}`}
    />
  );
};
