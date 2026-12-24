import { ArrowDownRight } from 'lucide-react';
import { Language, TRANSLATIONS } from '../data/i18n';
import { SITE_IMAGES } from '../data/siteData';
import { LanguageSwitch } from './LanguageSwitch';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  onBookClick: () => void;
  onCafeClick: () => void;
}

export function Hero({
  lang,
  onLanguageChange,
  onBookClick,
  onCafeClick,
}: HeroProps) {
  const t = TRANSLATIONS[lang];

  return (
    <section id="top" className="relative bg-[#F8F5EE]">
      <div className="relative min-h-[520px] lg:min-h-[610px] flex flex-col justify-between bg-[#1C1A16]">
        <div className="absolute inset-0 overflow-hidden">
          <ResilientImage
            src={SITE_IMAGES.hero}
            alt={t.hero.imageAlt}
            className="w-full h-full object-cover object-center"
            fallbackTitle={t.brand}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#1C1A16]/85 via-[#1C1A16]/38 to-[#1C1A16]/18"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#1C1A16]/82 via-[#1C1A16]/36 to-transparent"
          />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 pt-6 flex justify-end">
          <LanguageSwitch lang={lang} onChange={onLanguageChange} tone="dark" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 pt-12 pb-14 lg:pb-20">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#E5C662] tracking-[0.02em] mb-4">
              {t.hero.kicker}
            </p>
            <h1 className="font-display text-[clamp(2.35rem,4.6vw,3.9rem)] font-bold leading-[1.08] tracking-[0.01em] text-[#FFFDFA] text-balance">
              {t.hero.title}
            </h1>
            <p className="mt-5 text-base sm:text-[17px] leading-[1.65] text-[#EFECE4] max-w-[54ch]">
              {t.hero.lead}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onBookClick}
                className="min-h-[48px] px-7 py-3 text-sm font-semibold text-[#1C1A16] bg-[#D4AF37] hover:bg-[#E2BE48] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
              >
                {t.hero.primaryCta}
              </button>
              <button
                type="button"
                onClick={onCafeClick}
                className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-[#FFFDFA] hover:text-[#E5C662] border-b border-[#E5C662]/60 hover:border-[#E5C662] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>{t.hero.secondaryCta}</span>
                <ArrowDownRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="border-b hairline-gold bg-[#EFEBE1]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#9A761C]/20">
            {t.hero.summary.map((item) => (
              <div key={item.value} className="py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0">
                <div className="font-display text-2xl font-bold text-[#8A6510] tabular-nums">
                  {item.value}
                </div>
                <p className="mt-1 text-sm text-[#595246] leading-snug">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
