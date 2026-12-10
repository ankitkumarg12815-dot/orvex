import React, { useState } from 'react';
import { ShoppingBag, X } from 'lucide-react';
import { UI_COPY } from '../data/i18n';
import { Language } from '../types/store';
import { OrvixLogo } from './OrvixLogo';

interface NavbarProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  cartCount: number;
  onOpenBag: () => void;
  onOpenOrders: () => void;
  onOpenStudio: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onToggleLang,
  cartCount,
  onOpenBag,
  onOpenOrders,
  onOpenStudio,
}) => {
  const [promoVisible, setPromoVisible] = useState(true);
  const t = UI_COPY[lang];

  return (
    <div className="sticky top-0 z-40 w-full bg-[#FAF9F6]/95 backdrop-blur-md">
      {promoVisible && (
        <div className="flex h-9 items-center justify-between border-b border-black/10 bg-[#121316] px-4 text-xs text-white sm:px-8">
          <p className="truncate font-medium tracking-wide">{t.promoText}</p>
          <div className="flex shrink-0 items-center gap-3 pl-4">
            <div className="flex items-center gap-1 rounded bg-white/10 p-0.5 text-[11px]">
              <button
                type="button"
                onClick={() => onToggleLang('en')}
                className={`rounded px-1.5 py-0.5 font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === 'en' ? 'bg-white text-[#121316]' : 'text-white/80 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onToggleLang('hi')}
                className={`rounded px-1.5 py-0.5 font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === 'hi' ? 'bg-white text-[#121316]' : 'text-white/80 hover:text-white'
                }`}
              >
                हिं
              </button>
            </div>
            <button
              type="button"
              onClick={() => setPromoVisible(false)}
              aria-label="Dismiss announcement"
              className="text-white/70 transition-colors hover:text-white cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Strict 3-zone Top Bar Contract */}
      <header className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 border-b border-black/10 px-4 py-3.5 sm:px-8">
        {/* Zone 1: Brand Wordmark + Monogram */}
        <a
          href="#top"
          aria-label="ORVIX Home"
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
        >
          <OrvixLogo variant="inline" tone="dark" />
        </a>

        {/* Zone 2: 4 concise single-line text nav links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#3F424A]">
          <a
            href="#collection"
            className="transition-colors hover:text-[#121316] hover:underline hover:underline-offset-8 whitespace-nowrap shrink-0"
          >
            {t.navCollection}
          </a>
          <a
            href="#color-craft"
            className="transition-colors hover:text-[#121316] hover:underline hover:underline-offset-8 whitespace-nowrap shrink-0"
          >
            {t.navCraft}
          </a>
          <button
            type="button"
            onClick={onOpenOrders}
            className="cursor-pointer transition-colors hover:text-[#121316] hover:underline hover:underline-offset-8 whitespace-nowrap shrink-0"
          >
            {t.navOrders}
          </button>
          <button
            type="button"
            onClick={onOpenStudio}
            className="cursor-pointer transition-colors hover:text-[#1D4ED8] hover:underline hover:underline-offset-8 whitespace-nowrap shrink-0"
          >
            {t.navStudio}
          </button>
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBag}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg bg-[#121316] px-4 py-2 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>{t.bagLabel}</span>
            <span className="tabular-nums">({cartCount})</span>
          </button>
        </div>
      </header>
    </div>
  );
};
