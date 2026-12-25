import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Language, TRANSLATIONS } from '../data/i18n';

interface HeaderProps {
  lang: Language;
  onBookClick: () => void;
}

export function Header({ lang, onBookClick }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = TRANSLATIONS[lang];

  const navLinks = [
    { href: '#bays', label: t.nav.bays },
    { href: '#services', label: t.nav.services },
    { href: '#cafe', label: t.nav.cafe },
    { href: '#contacts', label: t.nav.contacts },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#F8F5EE]/95 backdrop-blur-md border-b hairline-gold">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-display text-[28px] md:text-[32px] font-bold tracking-[0.02em] text-[#1C1A16] whitespace-nowrap shrink-0"
        >
          <span className="text-[#9A7214]">{t.brand}</span>
        </a>

        <nav
          aria-label={t.nav.ariaLabel}
          className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#595246]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#1C1A16] transition-colors duration-200 relative after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-[#B08618] hover:after:w-full after:transition-all after:duration-200 whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onBookClick();
            }}
            className="hidden lg:inline-flex items-center justify-center min-h-[42px] px-5 py-2 text-sm font-semibold text-[#F8F5EE] bg-[#1C1A16] hover:bg-[#322D25] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
          >
            {t.nav.book}
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#1C1A16] border hairline-gold bg-[#FFFDFA] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#FFFDFA] border-t hairline-gold px-5 py-5">
          <nav className="flex flex-col divide-y divide-[#9A761C]/18">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3.5 text-base font-medium text-[#1C1A16] hover:text-[#9A7214] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onBookClick();
                }}
                className="w-full min-h-[46px] px-6 py-3 text-sm font-semibold text-[#F8F5EE] bg-[#1C1A16] hover:bg-[#322D25] transition-colors cursor-pointer"
              >
                {t.nav.book}
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
