import { LANGUAGES, Language, TRANSLATIONS } from '../data/i18n';

interface LanguageSwitchProps {
  lang: Language;
  onChange: (lang: Language) => void;
  compact?: boolean;
  tone?: 'dark' | 'light';
}

export function LanguageSwitch({
  lang,
  onChange,
  compact = false,
  tone = 'dark',
}: LanguageSwitchProps) {
  const t = TRANSLATIONS[lang];
  const containerClass =
    tone === 'light'
      ? 'bg-[#FFFDFA] border hairline-gold'
      : 'bg-[#1C1A16]/85 backdrop-blur-sm border hairline-gold-dark';

  return (
    <div
      role="group"
      aria-label={t.languageAria}
      className={`inline-flex items-center p-1 ${containerClass}`}
    >
      {LANGUAGES.map((item) => {
        const isActive = lang === item.code;
        return (
          <button
            key={item.code}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(item.code)}
            className={`${
              compact ? 'min-h-[34px] px-2.5 text-xs' : 'min-h-[36px] px-3 text-xs sm:text-sm'
            } py-1 font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
              isActive
                ? 'bg-[#D4AF37] text-[#1C1A16] font-semibold'
                : tone === 'light'
                  ? 'text-[#595246] hover:text-[#1C1A16]'
                  : 'text-[#EAE4D7] hover:text-[#FFFFFF]'
            }`}
          >
            {item.shortLabel}
          </button>
        );
      })}
    </div>
  );
}
