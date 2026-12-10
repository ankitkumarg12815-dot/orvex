import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { UI_COPY } from '../data/i18n';
import { Language } from '../types/store';
import { OrvixLogo } from './OrvixLogo';

interface ColorCraftSectionProps {
  lang: Language;
  selectedColor: string;
  onSelectColorAndScroll: (color: string) => void;
}

const PIGMENT_STORIES = [
  {
    colorId: 'Cobalt',
    hex: '#1E40AF',
    titleEn: 'Coastal Cobalt',
    titleHi: 'कोस्टल कोबाल्ट',
    noteEn: 'Deep mineral indigo vat-dyed on 420 GSM cotton twill.',
    noteHi: '420 GSM कॉटन ट्विल पर गहरे मिनरल इंडिगो की रंगाई।',
  },
  {
    colorId: 'Saffron',
    hex: '#D97706',
    titleEn: 'Marigold Saffron',
    titleHi: 'मैरीगोल्ड केसरिया',
    noteEn: 'Warm festive ochre formulated for crisp French terry loops.',
    noteHi: 'फ्रेंच टेरी हुडीज़ के लिए चमकदार केसरिया शेड।',
  },
  {
    colorId: 'Emerald',
    hex: '#047857',
    titleEn: 'Botanical Emerald',
    titleHi: 'पन्ना हरा',
    noteEn: 'Rich monsoon foliage green woven into breathable flax linen.',
    noteHi: 'सांस लेने योग्य फ्लैक्स लिनेन पर गहरा मॉनसून हरा रंग।',
  },
  {
    colorId: 'Crimson',
    hex: '#DC2626',
    titleEn: 'Vermilion Crimson',
    titleHi: 'सिंदूरी लाल',
    noteEn: 'High-clarity reactive scarlet built for heavyweight tees.',
    noteHi: 'हैवीवेट टी-शर्ट्स के लिए पक्का और आकर्षक सिंदूरी लाल।',
  },
];

export const ColorCraftSection: React.FC<ColorCraftSectionProps> = ({
  lang,
  selectedColor,
  onSelectColorAndScroll,
}) => {
  const t = UI_COPY[lang];

  return (
    <section
      id="color-craft"
      className="mx-auto max-w-[1440px] border-t border-black/10 px-4 py-14 sm:px-8 lg:py-20"
    >
      <div className="grid grid-cols-1 items-center gap-10 rounded-2xl bg-[#121316] p-7 text-white sm:p-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="mb-7">
            <OrvixLogo variant="crest" tone="light" showTagline />
          </div>
          <p className="text-xs font-semibold tracking-wide text-[#F59E0B]">{t.craftKicker}</p>
          <h2
            className="mt-2 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            {t.craftTitle}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-white/75">{t.craftDesc}</p>
          <p className="mt-6 text-xs font-medium text-white/60">{t.craftHint}</p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
          {PIGMENT_STORIES.map((pigment) => {
            const active = selectedColor === pigment.colorId;
            return (
              <button
                key={pigment.colorId}
                type="button"
                onClick={() => onSelectColorAndScroll(pigment.colorId)}
                style={{ backgroundColor: pigment.hex }}
                className={`group flex min-h-[156px] cursor-pointer flex-col justify-between rounded-xl p-6 text-left text-white transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  active ? 'ring-2 ring-white ring-offset-2 ring-offset-[#121316]' : ''
                }`}
              >
                <div className="flex items-start justify-between">
                  <span className="font-display text-xl font-bold">
                    {lang === 'en' ? pigment.titleEn : pigment.titleHi}
                  </span>
                  <ArrowUpRight className="h-5 w-5 opacity-80 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <p className="mt-4 text-xs leading-relaxed text-white/90">
                  {lang === 'en' ? pigment.noteEn : pigment.noteHi}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
