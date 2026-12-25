import { useState } from 'react';
import { Check, Plus } from 'lucide-react';
import { Language, TRANSLATIONS, formatLocalizedPrice } from '../data/i18n';
import { COMING_SOON } from '../data/launch';
import { CAFE_MENU, CafeCategory, SITE_IMAGES } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface CafeSectionProps {
  lang: Language;
  cafeItemIds: string[];
  onToggleCafeItem: (itemId: string) => void;
  onProceedToBooking: () => void;
}

type CafeFilter = 'all' | CafeCategory;

const ALL_LABEL: Record<Language, string> = {
  ru: 'Все блюда',
  ky: 'Бардыгы',
  en: 'All Dishes',
};

const ALSO_LABEL: Record<Language, string> = {
  ru: 'Также в меню',
  ky: 'Менюда дагы',
  en: 'Also on the menu',
};

const CAFE_TABS: CafeFilter[] = ['all', 'drinks', 'hot', 'bakery'];

export function CafeSection({
  lang,
  cafeItemIds,
  onToggleCafeItem,
  onProceedToBooking,
}: CafeSectionProps) {
  const [activeTab, setActiveTab] = useState<CafeFilter>('all');
  const t = TRANSLATIONS[lang];

  const matchingItems =
    activeTab === 'all'
      ? CAFE_MENU
      : CAFE_MENU.filter((item) => item.category === activeTab);

  const photoItems = matchingItems.filter((item) => Boolean(item.image));
  const extraItems = matchingItems.filter((item) => !item.image);

  const selectedTotal = CAFE_MENU.filter((item) => cafeItemIds.includes(item.id)).reduce(
    (sum, item) => sum + item.price,
    0,
  );

  return (
    <section id="cafe" className="py-20 lg:py-24 bg-[#F8F5EE] border-t hairline-gold">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch mb-12">
          <div className="min-w-0 lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-sm font-semibold text-[#8A6510] mb-3">
                {t.cafe.kicker}
              </p>
              <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.12] text-[#1C1A16] text-balance">
                {t.cafe.title}
              </h2>
              <p className="mt-4 text-sm sm:text-[15px] leading-[1.65] text-[#595246] max-w-[56ch]">
                {t.cafe.lead}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#595246] tabular-nums">
                <span className="font-medium text-[#8A6510]">{t.cafe.badgeNote}</span>
                <span aria-hidden="true">·</span>
                <span>{t.cafe.hoursNote}</span>
              </div>
            </div>

            <div className="mt-8">
              <div
                role="tablist"
                aria-label={t.cafe.menuAria}
                className="inline-flex items-center p-1 bg-[#FFFDFA] border hairline-gold overflow-x-auto max-w-full"
              >
                {CAFE_TABS.map((tabId) => {
                  const isActive = activeTab === tabId;
                  const label = tabId === 'all' ? ALL_LABEL[lang] : t.cafe.categories[tabId];
                  return (
                    <button
                      key={tabId}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(tabId)}
                      className={`min-h-[40px] px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-[#D4AF37] text-[#1C1A16] font-semibold'
                          : 'text-[#595246] hover:text-[#1C1A16]'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <div className="w-full aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[260px] border hairline-gold bg-[#EFEBE1] overflow-hidden">
              <ResilientImage
                src={SITE_IMAGES.cafe}
                alt={t.cafe.imageAlt}
                className="w-full h-full object-cover object-center"
                fallbackTitle={t.cafe.cafeTitle}
              />
            </div>
          </div>
        </div>

        <div
          className={`grid grid-cols-1 sm:grid-cols-2 ${
            photoItems.length <= 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'
          } gap-6 items-stretch`}
        >
          {photoItems.map((item) => {
            const isAdded = cafeItemIds.includes(item.id);
            const localized = t.cafe.items[item.id];
            const itemName = localized?.name ?? item.name;
            const itemDesc = localized?.description ?? item.description;
            const itemPortion = localized?.portion ?? item.portion;

            return (
              <article
                key={item.id}
                className={`group flex flex-col bg-[#FFFDFA] border transition-colors duration-200 ${
                  isAdded ? 'hairline-gold-strong' : 'hairline-gold hover:border-[#9A761C]/50'
                }`}
              >
                <div className="aspect-[4/3] relative overflow-hidden bg-[#EFEBE1]">
                  <ResilientImage
                    src={item.image!}
                    alt={itemName}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    fallbackTitle={itemName}
                  />
                </div>

                <div className="flex flex-col flex-1 justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#595246] tabular-nums mb-1.5">
                      <span>{t.cafe.categories[item.category]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{itemPortion}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {item.prepMinutes} {t.cafe.minSuffix}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[#1C1A16] leading-snug">
                      {itemName}
                    </h3>
                    <p className="mt-2 text-sm text-[#595246] leading-relaxed">
                      {itemDesc}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t hairline-gold flex items-center justify-between gap-4">
                    <span className="font-display text-2xl font-bold text-[#8A6510] tabular-nums whitespace-nowrap">
                      {formatLocalizedPrice(item.price, lang)}
                    </span>
                    {!COMING_SOON && (
                      <button
                        type="button"
                        onClick={() => onToggleCafeItem(item.id)}
                        aria-pressed={isAdded}
                        className={`inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                          isAdded
                            ? 'bg-[#D4AF37] text-[#1C1A16]'
                            : 'border hairline-gold bg-[#F8F5EE] text-[#1C1A16] hover:bg-[#1C1A16] hover:text-[#F8F5EE]'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-4 h-4" />
                            <span>{t.cafe.addedBtn}</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-4 h-4" />
                            <span>{t.cafe.addBtn}</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {extraItems.length > 0 && (
          <div className="mt-10 pt-8 border-t hairline-gold">
            <h3 className="text-sm font-semibold text-[#8A6510] mb-5">
              {ALSO_LABEL[lang]}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {extraItems.map((item) => {
                const isAdded = cafeItemIds.includes(item.id);
                const localized = t.cafe.items[item.id];
                const itemName = localized?.name ?? item.name;
                const itemPortion = localized?.portion ?? item.portion;

                return (
                  <div
                    key={item.id}
                    className={`flex flex-col justify-between p-5 bg-[#FFFDFA] border transition-colors duration-200 ${
                      isAdded ? 'hairline-gold-strong' : 'hairline-gold'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#595246] tabular-nums mb-1">
                        <span>{itemPortion}</span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {item.prepMinutes} {t.cafe.minSuffix}
                        </span>
                      </div>
                      <h4 className="text-base font-semibold text-[#1C1A16]">
                        {itemName}
                      </h4>
                      <p className="mt-1 text-sm text-[#595246] leading-relaxed">
                        {localized?.description ?? item.description}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t hairline-gold flex items-center justify-between gap-3">
                      <span className="font-display text-xl font-bold text-[#8A6510] tabular-nums whitespace-nowrap">
                        {formatLocalizedPrice(item.price, lang)}
                      </span>
                      {!COMING_SOON && (
                        <button
                          type="button"
                          onClick={() => onToggleCafeItem(item.id)}
                          aria-pressed={isAdded}
                          className={`inline-flex items-center gap-1 min-h-[38px] px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                            isAdded
                              ? 'bg-[#D4AF37] text-[#1C1A16]'
                              : 'border hairline-gold bg-[#F8F5EE] text-[#1C1A16] hover:bg-[#1C1A16] hover:text-[#F8F5EE]'
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>{t.cafe.addedBtn}</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5" />
                              <span>{t.cafe.addBtn}</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {cafeItemIds.length > 0 && (
          <div className="mt-10 p-6 bg-[#1C1A16] text-[#F8F5EE] flex flex-col sm:flex-row sm:items-center justify-between gap-4 border hairline-gold-dark">
            <div className="text-sm sm:text-base tabular-nums">
              {t.cafe.summaryPrefix} {cafeItemIds.length}, {t.cafe.summaryTotal}{' '}
              <span className="font-semibold text-[#E5C662]">
                {formatLocalizedPrice(selectedTotal, lang)}
              </span>
            </div>
            <button
              type="button"
              onClick={onProceedToBooking}
              className="min-h-[44px] px-6 py-2.5 text-sm font-semibold text-[#1C1A16] bg-[#D4AF37] hover:bg-[#E2BE48] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {t.cafe.proceedBtn}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
