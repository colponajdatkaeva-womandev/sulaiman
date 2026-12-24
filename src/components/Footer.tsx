import { Language, TRANSLATIONS } from '../data/i18n';
import { LanguageSwitch } from './LanguageSwitch';

interface FooterProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
}

export function Footer({ lang, onLanguageChange }: FooterProps) {
  const t = TRANSLATIONS[lang];

  return (
    <footer id="contacts" className="bg-[#1C1A16] border-t hairline-gold-dark pt-16 pb-12 text-[#EAE4D7]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b hairline-gold-dark">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-display text-4xl font-bold tracking-[0.02em] text-[#D4AF37]"
            >
              {t.brand}
            </a>
            <p className="mt-3 text-sm leading-relaxed text-[#CFC8B9] max-w-sm">
              {t.footer.description}
            </p>
            <div className="mt-5">
              <LanguageSwitch lang={lang} onChange={onLanguageChange} compact tone="dark" />
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-[#FFFDFA] mb-4">
              {t.footer.sectionsTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CFC8B9]">
              <li>
                <a href="#bays" className="hover:text-[#E5C662] transition-colors">
                  {t.footer.links.bays}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#E5C662] transition-colors">
                  {t.footer.links.services}
                </a>
              </li>
              <li>
                <a href="#cafe" className="hover:text-[#E5C662] transition-colors">
                  {t.footer.links.cafe}
                </a>
              </li>
              <li>
                <a href="#booking" className="hover:text-[#E5C662] transition-colors">
                  {t.footer.links.booking}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-[#FFFDFA] mb-4">
              {t.footer.contactsTitle}
            </h3>
            <dl className="space-y-2.5 text-sm text-[#CFC8B9]">
              <div>
                <dt className="sr-only">{t.footer.addressLabel}</dt>
                <dd>{t.footer.address}</dd>
              </div>
              <div>
                <dt className="sr-only">{t.footer.phoneLabel}</dt>
                <dd>
                  <a
                    href="tel:+996558857565"
                    className="text-[#FFFDFA] hover:text-[#E5C662] transition-colors tabular-nums"
                  >
                    +996 558 857 565
                  </a>
                </dd>
              </div>
              <div>
                <dt className="sr-only">{t.footer.hoursLabel}</dt>
                <dd className="tabular-nums">{t.footer.hours}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#ABA393]">
          <p>{t.footer.copyright(new Date().getFullYear())}</p>
          <p>{t.footer.note}</p>
        </div>
      </div>
    </footer>
  );
}
