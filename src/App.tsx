/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { BaysSection } from './components/BaysSection';
import { BookingSection } from './components/BookingSection';
import { CafeSection } from './components/CafeSection';
import { ChatWidget } from './components/ChatWidget';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LocationSection } from './components/LocationSection';
import { SelfServiceSection } from './components/SelfServiceSection';
import { ServicesSection } from './components/ServicesSection';
import { WaitlistSection } from './components/WaitlistSection';
import { Language, TRANSLATIONS } from './data/i18n';
import { COMING_SOON } from './data/launch';
import { BookingRecord, VehicleClass } from './data/siteData';

const STORAGE_KEY = 'sulayman_carwash_bookings_v1';
const LANG_STORAGE_KEY = 'sulayman_lang_v1';

function loadBookings(): BookingRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadLanguage(): Language {
  try {
    const raw = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (raw === 'ru' || raw === 'ky' || raw === 'en') {
      return raw;
    }
    return 'ru';
  } catch {
    return 'ru';
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>(loadLanguage);
  const [selectedBayId, setSelectedBayId] = useState<string>('bay-1');
  const [selectedServiceId, setSelectedServiceId] = useState<string>('complex-gold');
  const [vehicleClass, setVehicleClass] = useState<VehicleClass>('sedan');
  const [cafeItemIds, setCafeItemIds] = useState<string[]>([]);
  const [bookings, setBookings] = useState<BookingRecord[]>(loadBookings);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors in restricted browsing contexts.
    }
  }, [bookings]);

  useEffect(() => {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors.
    }
    document.documentElement.lang = lang;
    document.title = TRANSLATIONS[lang].documentTitle;
  }, [lang]);

  function scrollToSection(id: string) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function handleSelectBay(bayId: string) {
    setSelectedBayId(bayId);
    scrollToSection('booking');
  }

  function handleSelectService(serviceId: string, recommendedBayId: string) {
    setSelectedServiceId(serviceId);
    setSelectedBayId(recommendedBayId);
    scrollToSection('booking');
  }

  function handleToggleCafeItem(itemId: string) {
    setCafeItemIds((prev) =>
      prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId],
    );
  }

  function handleRemoveCafeItem(itemId: string) {
    setCafeItemIds((prev) => prev.filter((id) => id !== itemId));
  }

  function handleCreateBooking(newBooking: BookingRecord) {
    setBookings((prev) => [newBooking, ...prev]);
    setCafeItemIds([]);
  }

  function handleCancelBooking(bookingId: string) {
    setBookings((prev) => prev.filter((b) => b.id !== bookingId));
  }

  return (
    <div className="min-h-screen bg-[#F8F5EE] text-[#1C1A16]">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header lang={lang} onBookClick={() => scrollToSection('booking')} />

      <main>
        <Hero
          lang={lang}
          onLanguageChange={setLang}
          onBookClick={() => scrollToSection('booking')}
          onCafeClick={() => scrollToSection('cafe')}
        />

        {COMING_SOON ? (
          <SelfServiceSection lang={lang} />
        ) : (
          <>
            <BaysSection
              lang={lang}
              selectedBayId={selectedBayId}
              onSelectBay={handleSelectBay}
            />

            <ServicesSection
              lang={lang}
              vehicleClass={vehicleClass}
              selectedServiceId={selectedServiceId}
              onVehicleClassChange={setVehicleClass}
              onSelectService={handleSelectService}
            />
          </>
        )}

        <CafeSection
          lang={lang}
          cafeItemIds={cafeItemIds}
          onToggleCafeItem={handleToggleCafeItem}
          onProceedToBooking={() => scrollToSection('booking')}
        />

        {COMING_SOON ? (
          <WaitlistSection lang={lang} />
        ) : (
          <BookingSection
            lang={lang}
            selectedBayId={selectedBayId}
            selectedServiceId={selectedServiceId}
            vehicleClass={vehicleClass}
            cafeItemIds={cafeItemIds}
            bookings={bookings}
            onBayChange={setSelectedBayId}
            onServiceChange={setSelectedServiceId}
            onVehicleClassChange={setVehicleClass}
            onRemoveCafeItem={handleRemoveCafeItem}
            onCreateBooking={handleCreateBooking}
            onCancelBooking={handleCancelBooking}
          />
        )}

        <LocationSection lang={lang} />
      </main>

      <Footer lang={lang} onLanguageChange={setLang} />

      <ChatWidget lang={lang} onBookClick={() => scrollToSection('booking')} />
    </div>
  );
}
