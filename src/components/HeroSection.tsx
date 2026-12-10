import React, { useState } from 'react';
import { ArrowRight, Store } from 'lucide-react';
import { UI_COPY } from '../data/i18n';
import { HERO_CAMPAIGN_IMAGE } from '../data/initialProducts';
import { Language } from '../types/store';

interface HeroSectionProps {
  lang: Language;
  onOpenStudio: () => void;
  onSelectColorFilter: (color: 'Cobalt' | 'Saffron' | 'Emerald' | 'Crimson') => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  onOpenStudio,
  onSelectColorFilter,
}) => {
  const [imgError, setImgError] = useState(false);
  const t = UI_COPY[lang];

  const proofItems = [
    { title: t.proof1Title, desc: t.proof1Desc, accent: '#1E40AF' },
    { title: t.proof2Title, desc: t.proof2Desc, accent: '#D97706' },
    { title: t.proof3Title, desc: t.proof3Desc, accent: '#047857' },
    { title: t.proof4Title, desc: t.proof4Desc, accent: '#DC2626' },
  ];

  const colorBlocks: Array<{
    key: 'Cobalt' | 'Saffron' | 'Emerald' | 'Crimson';
    hex: string;
    label: string;
  }> = [
    { key: 'Cobalt', hex: '#1E40AF', label: lang === 'en' ? 'Cobalt' : 'कोबाल्ट' },
    { key: 'Saffron', hex: '#D97706', label: lang === 'en' ? 'Saffron' : 'केसरिया' },
    { key: 'Emerald', hex: '#047857', label: lang === 'en' ? 'Emerald' : 'पन्ना' },
    { key: 'Crimson', hex: '#DC2626', label: lang === 'en' ? 'Crimson' : 'सिंदूरी' },
  ];

  return (
    <section id="top" className="mx-auto max-w-[1440px] px-4 pt-6 pb-12 sm:px-8 lg:pt-10 lg:pb-16">
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Editorial Column */}
        <div className="flex flex-col justify-between rounded-2xl border border-black/10 bg-white p-7 sm:p-10 lg:col-span-5">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#525660]">{t.heroKicker}</p>
            <h1
              className="mt-4 font-display font-bold leading-[1.06] tracking-tight text-[#121316]"
              style={{ fontSize: 'clamp(2.25rem, 3.6vw, 3.5rem)', textWrap: 'balance' }}
            >
              {t.heroTitle}
            </h1>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-[#454852]">
              {t.heroSubtitle}
            </p>
          </div>

          {/* Interactive Pigment Strip + CTAs */}
          <div className="mt-8 space-y-6">
            <div>
              <div className="grid grid-cols-4 gap-2">
                {colorBlocks.map((block) => (
                  <button
                    key={block.key}
                    type="button"
                    onClick={() => onSelectColorFilter(block.key)}
                    className="group cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121316]"
                  >
                    <div
                      className="h-3 w-full rounded-sm transition-transform duration-150 group-hover:scale-y-125"
                      style={{ backgroundColor: block.hex }}
                    />
                    <span className="mt-1.5 block text-xs font-medium text-[#525660] group-hover:text-[#121316] whitespace-nowrap">
                      {block.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#collection"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#1D4ED8] px-6 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] whitespace-nowrap shrink-0"
              >
                <span>{t.heroPrimaryCta}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={onOpenStudio}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-black/15 bg-[#FAF9F6] px-5 py-3 text-sm font-semibold text-[#121316] transition-colors duration-150 hover:border-black/30 hover:bg-[#F2EFE9] whitespace-nowrap shrink-0"
              >
                <Store className="h-4 w-4 text-[#D97706]" />
                <span>{t.heroSecondaryCta}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Editorial Campaign Photograph */}
        <div className="relative min-h-[320px] overflow-hidden rounded-2xl border border-black/10 bg-[#EDEAE2] lg:col-span-7">
          {!imgError ? (
            <img
              src={HERO_CAMPAIGN_IMAGE}
              alt="ORVIX colorful contemporary streetwear campaign featuring cobalt blazer, saffron knitwear, and emerald trousers"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-center lg:h-full"
            />
          ) : (
            <div className="flex h-full min-h-[380px] flex-col items-center justify-center bg-gradient-to-br from-[#1E40AF] via-[#047857] to-[#D97706] p-8 text-white">
              <p className="font-display text-3xl font-bold">ORVIX 2026</p>
              <p className="mt-2 text-sm text-white/90">Cobalt · Saffron · Emerald · Vermilion</p>
            </div>
          )}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/65 via-black/25 to-transparent"
            aria-hidden="true"
          />
          <div className="absolute right-6 bottom-5 left-6 flex items-end justify-between text-white">
            <p className="text-xs font-medium tracking-wide text-white/95">
              {lang === 'en'
                ? 'Cobalt Tailored Outerwear · Marigold Knit · Emerald Linen'
                : 'कोबाल्ट आउटरवेयर · केसरिया निट · पन्ना लिनेन'}
            </p>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Studio Assurance Strip */}
      <div className="mt-6 grid grid-cols-1 divide-y divide-black/10 rounded-xl border border-black/10 bg-white sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
        {proofItems.map((item) => (
          <div key={item.title} className="p-5 sm:p-6">
            <div className="h-1 w-8 rounded-full" style={{ backgroundColor: item.accent }} />
            <h2 className="mt-3 text-sm font-semibold text-[#121316]">{item.title}</h2>
            <p className="mt-1 text-xs leading-relaxed text-[#525660]">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
