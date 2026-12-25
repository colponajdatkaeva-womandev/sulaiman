import { ArrowUpRight } from 'lucide-react';
import { Language, LocalizedBay, TRANSLATIONS } from '../data/i18n';
import { BAYS } from '../data/siteData';
import { COMING_SOON } from '../data/launch';
import { ResilientImage } from './ResilientImage';

interface BaysSectionProps {
  lang: Language;
  selectedBayId: string;
  onSelectBay: (bayId: string) => void;
}

function BayCard({
  bay,
  image,
  cameraLabel,
  selectedNote,
  selectedBtn,
  selectBtn,
  isSelected,
  onSelect,
  featured,
}: {
  bay: LocalizedBay;
  image: string;
  cameraLabel: string;
  selectedNote: string;
  selectedBtn: string;
  selectBtn: string;
  isSelected: boolean;
  onSelect: () => void;
  featured?: boolean;
}) {
  return (
    <article
      className={`group flex flex-col bg-[#FFFDFA] border transition-colors duration-200 ${
        isSelected ? 'hairline-gold-strong' : 'hairline-gold hover:border-[#9A761C]/48'
      } ${featured ? 'lg:col-span-2 lg:grid lg:grid-cols-12 lg:items-stretch' : ''}`}
    >
      <div
        className={`relative overflow-hidden bg-[#1C1A16] ${
          featured ? 'aspect-[16/9] lg:aspect-auto lg:col-span-7 lg:h-full' : 'aspect-[4/3]'
        }`}
      >
        <ResilientImage
          src={image}
          alt={bay.imageAlt}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          fallbackTitle={bay.fullName}
        />
      </div>

      <div
        className={`flex flex-col justify-between p-6 sm:p-8 ${
          featured ? 'lg:col-span-5' : 'flex-1'
        }`}
      >
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-[#8A6510] tabular-nums mb-3">
            <span>
              {cameraLabel} {bay.number}
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-[#595246]">{bay.durationRange}</span>
          </div>

          <h3 className="font-display text-2xl sm:text-[27px] font-bold leading-tight text-[#1C1A16]">
            {bay.title}
          </h3>
          <p className="mt-3 text-sm sm:text-[15px] leading-[1.6] text-[#595246]">
            {bay.description}
          </p>

          <ul className="mt-5 pt-5 border-t hairline-gold space-y-2 text-sm text-[#2A2620]">
            {bay.equipment.map((spec) => (
              <li key={spec} className="flex items-center justify-between gap-3">
                <span>{spec}</span>
                <span aria-hidden="true" className="w-3 h-px bg-[#B08618]/65 shrink-0" />
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-7 pt-5 border-t hairline-gold flex items-center justify-between gap-4">
          <span className="text-xs text-[#595246]">
            {isSelected ? selectedNote : bay.focus}
          </span>
          {!COMING_SOON && (
            <button
              type="button"
              onClick={onSelect}
              className={`inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 text-sm font-semibold transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                isSelected
                  ? 'bg-[#D4AF37] text-[#1C1A16]'
                  : 'text-[#1C1A16] border hairline-gold hover:bg-[#1C1A16] hover:text-[#F8F5EE]'
              }`}
            >
              <span>{isSelected ? selectedBtn : selectBtn}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export function BaysSection({ lang, selectedBayId, onSelectBay }: BaysSectionProps) {
  const t = TRANSLATIONS[lang];

  return (
    <section id="bays" className="py-20 lg:py-24 bg-[#F8F5EE]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#8A6510] mb-3">
              {t.bays.kicker}
            </p>
            <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.12] text-[#1C1A16] text-balance">
              {t.bays.title}
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] leading-[1.6] text-[#595246] max-w-md">
            {t.bays.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {BAYS.map((bay) => {
            const localized = t.bays.items[bay.id];
            if (!localized) return null;
            return (
              <BayCard
                key={bay.id}
                bay={localized}
                image={bay.image}
                cameraLabel={t.bays.cameraLabel}
                selectedNote={t.bays.selectedNote}
                selectedBtn={t.bays.selectedBtn}
                selectBtn={t.bays.selectBtn}
                featured={bay.featured}
                isSelected={!COMING_SOON && selectedBayId === bay.id}
                onSelect={() => onSelectBay(bay.id)}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
