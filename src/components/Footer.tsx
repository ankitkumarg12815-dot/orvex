import React, { useState } from 'react';
import { UI_COPY } from '../data/i18n';
import { Language } from '../types/store';
import { OrvixLogo } from './OrvixLogo';

interface FooterProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  onOpenStudio: () => void;
  onOpenOrders: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  onToggleLang,
  onOpenStudio,
  onOpenOrders,
}) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const t = UI_COPY[lang];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="border-t border-black/10 bg-white">
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <OrvixLogo variant="inline" tone="dark" />
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#525660]">
              {t.footerTagline}
            </p>
            <p className="mt-2 text-xs text-[#767A85]">
              {lang === 'en'
                ? 'Studio: Linking Road, Bandra West, Mumbai · care@orvixwear.com'
                : 'स्टूडियो: लिंकिंग रोड, बांद्रा वेस्ट, मुंबई · care@orvixwear.com'}
            </p>
            <div className="mt-5 flex items-center gap-2">
              <button
                type="button"
                onClick={() => onToggleLang('en')}
                className={`min-h-[36px] cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                  lang === 'en'
                    ? 'border-[#121316] bg-[#121316] text-white'
                    : 'border-black/15 text-[#525660]'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onToggleLang('hi')}
                className={`min-h-[36px] cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                  lang === 'hi'
                    ? 'border-[#121316] bg-[#121316] text-white'
                    : 'border-black/15 text-[#525660]'
                }`}
              >
                हिंदी
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 text-sm lg:col-span-3">
            <div className="space-y-2.5">
              <p className="text-xs font-semibold text-[#121316]">
                {lang === 'en' ? 'Storefront' : 'स्टोर'}
              </p>
              <a href="#collection" className="block text-[#525660] hover:text-[#121316]">
                {t.navCollection}
              </a>
              <a href="#color-craft" className="block text-[#525660] hover:text-[#121316]">
                {t.navCraft}
              </a>
            </div>
            <div className="space-y-2.5">
              <p className="text-xs font-semibold text-[#121316]">
                {lang === 'en' ? 'Account & Store' : 'मैनेजमेंट'}
              </p>
              <button
                type="button"
                onClick={onOpenOrders}
                className="block cursor-pointer text-left text-[#525660] hover:text-[#121316]"
              >
                {t.navOrders}
              </button>
              <button
                type="button"
                onClick={onOpenStudio}
                className="block cursor-pointer text-left text-[#525660] hover:text-[#1D4ED8]"
              >
                {t.navStudio}
              </button>
            </div>
          </div>

          <div className="lg:col-span-4">
            <p className="text-sm font-semibold text-[#121316]">{t.newsletterTitle}</p>
            {subscribed ? (
              <p className="mt-3 rounded-lg bg-[#D1FAE5] px-4 py-3 text-xs font-medium text-[#065F46]">
                {t.newsletterThanks}
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-3 flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.newsletterPlaceholder}
                  className="min-h-[42px] flex-1 rounded-lg border border-black/15 px-3.5 text-sm focus:border-[#1D4ED8] focus:outline-none"
                />
                <button
                  type="submit"
                  className="min-h-[42px] cursor-pointer rounded-lg bg-[#121316] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap shrink-0"
                >
                  {t.newsletterButton}
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-6 text-xs text-[#767A85]">
          <p>© 2026 ORVIX Apparel House. Mumbai &amp; Jaipur.</p>
          <p>{lang === 'en' ? 'Prices inclusive of GST' : 'सभी कीमतों में GST शामिल है'}</p>
        </div>
      </div>
    </footer>
  );
};
