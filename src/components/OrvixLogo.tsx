import React, { useId } from 'react';

interface OrvixLogoProps {
  variant?: 'inline' | 'crest';
  tone?: 'dark' | 'light';
  showTagline?: boolean;
  className?: string;
}

export const OrvixEmblemSvg: React.FC<{
  tone?: 'dark' | 'light';
  className?: string;
}> = ({ tone = 'dark', className = 'h-8 w-auto' }) => {
  const gradId = useId();
  const accentGradId = useId();

  return (
    <svg
      viewBox="0 0 128 84"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="12" y1="8" x2="116" y2="76" gradientUnits="userSpaceOnUse">
          {tone === 'light' ? (
            <>
              <stop offset="0%" stopColor="#FAF8F5" />
              <stop offset="48%" stopColor="#E2DDD4" />
              <stop offset="100%" stopColor="#A9A39A" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#121316" />
              <stop offset="60%" stopColor="#272A34" />
              <stop offset="100%" stopColor="#121316" />
            </>
          )}
        </linearGradient>
        <linearGradient id={accentGradId} x1="40" y1="26" x2="122" y2="12" gradientUnits="userSpaceOnUse">
          {tone === 'light' ? (
            <>
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="55%" stopColor="#DCD7CE" />
              <stop offset="100%" stopColor="#B8B2A8" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#1E40AF" />
              <stop offset="55%" stopColor="#121316" />
              <stop offset="100%" stopColor="#1D4ED8" />
            </>
          )}
        </linearGradient>
      </defs>

      {/* Sculptural sweeping O ring */}
      <path
        d="M84 22 C73 10, 50 8, 33 17 C16 26, 10 46, 19 61 C28 75, 51 78, 69 70 C79 65, 87 56, 91 45 C86 48, 82 51, 78 55 C72 64, 59 69, 46 66 C32 63, 24 51, 27 38 C30 24, 46 15, 64 17 C73 18, 79 21, 84 22 Z"
        fill={`url(#${gradId})`}
      />

      {/* Interlocked dynamic V swoosh wing */}
      <path
        d="M39 30 L50 30 L64 59 C76 41, 96 20, 122 10 C103 24, 83 47, 67 77 L59 77 L39 30 Z"
        fill={`url(#${accentGradId})`}
      />
    </svg>
  );
};

export const OrvixLogo: React.FC<OrvixLogoProps> = ({
  variant = 'inline',
  tone = 'dark',
  showTagline = false,
  className = '',
}) => {
  const textColor = tone === 'light' ? 'text-[#F5F3EE]' : 'text-[#121316]';
  const subColor = tone === 'light' ? 'text-[#D6D1C7]' : 'text-[#525660]';
  const lineColor = tone === 'light' ? 'bg-white/25' : 'bg-black/20';

  if (variant === 'crest') {
    return (
      <div className={`inline-flex flex-col items-center select-none ${className}`}>
        <OrvixEmblemSvg tone={tone} className="h-14 w-auto sm:h-16" />
        <div className="mt-2 flex items-start gap-0.5">
          <span
            className={`font-display text-3xl font-bold tracking-[0.22em] sm:text-4xl ${textColor}`}
          >
            ORVIX
          </span>
          <span className={`mt-1 text-[9px] font-semibold ${subColor}`}>TM</span>
        </div>
        {showTagline && (
          <div className="mt-2 flex w-full max-w-[230px] items-center gap-2.5">
            <span className={`h-px flex-1 ${lineColor}`} aria-hidden="true" />
            <span className={`text-[10px] font-medium tracking-[0.22em] whitespace-nowrap ${subColor}`}>
              Wear the Unseen
            </span>
            <span className={`h-px flex-1 ${lineColor}`} aria-hidden="true" />
          </div>
        )}
      </div>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}>
      <OrvixEmblemSvg tone={tone} className="h-7 w-auto" />
      <span className={`font-display text-xl font-bold tracking-[0.16em] ${textColor}`}>
        ORVIX
      </span>
    </span>
  );
};
