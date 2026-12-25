import { useState } from 'react';
import { Language, TRANSLATIONS, formatLocalizedPrice } from '../data/i18n';
import { COMING_SOON } from '../data/launch';
import {
  BAYS,
  SERVICES,
  ServiceCategory,
  VEHICLE_CLASSES,
  VehicleClass,
} from '../data/siteData';

interface ServicesSectionProps {
  lang: Language;
  vehicleClass: VehicleClass;
  selectedServiceId: string;
  onVehicleClassChange: (vehicleClass: VehicleClass) => void;
  onSelectService: (serviceId: string, recommendedBayId: string) => void;
}

const SERVICE_TAB_IDS: ServiceCategory[] = ['all', 'body', 'interior', 'complex'];

export function ServicesSection({
  lang,
  vehicleClass,
  selectedServiceId,
  onVehicleClassChange,
  onSelectService,
}: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const t = TRANSLATIONS[lang];

  const filteredServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  const bayNumberById = new Map(BAYS.map((b) => [b.id, b.number]));

  return (
    <section id="services" className="py-20 lg:py-24 bg-[#EFEBE1] border-t hairline-gold">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-[#8A6510] mb-3">
              {t.services.kicker}
            </p>
            <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.12] text-[#1C1A16] text-balance">
              {t.services.title}
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <div
              role="tablist"
              aria-label={t.services.categoryAria}
              className="inline-flex items-center p-1 bg-[#FFFDFA] border hairline-gold overflow-x-auto"
            >
              {SERVICE_TAB_IDS.map((tabId) => {
                const isActive = activeCategory === tabId;
                return (
                  <button
                    key={tabId}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(tabId)}
                    className={`min-h-[38px] px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#1C1A16] text-[#F8F5EE]'
                        : 'text-[#595246] hover:text-[#1C1A16]'
                    }`}
                  >
                    {t.services.categories[tabId]}
                  </button>
                );
              })}
            </div>

            <div
              role="tablist"
              aria-label={t.services.vehicleAria}
              className="inline-flex items-center p-1 bg-[#FFFDFA] border hairline-gold overflow-x-auto"
            >
              {VEHICLE_CLASSES.map((vc) => {
                const isActive = vehicleClass === vc.id;
                return (
                  <button
                    key={vc.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onVehicleClassChange(vc.id)}
                    className={`min-h-[38px] px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#D4AF37] text-[#1C1A16] font-semibold'
                        : 'text-[#595246] hover:text-[#1C1A16]'
                    }`}
                  >
                    {t.services.vehicleLabels[vc.id].label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="border-t border-b hairline-gold divide-y divide-[#9A761C]/20">
          {filteredServices.map((service) => {
            const isSelected = !COMING_SOON && selectedServiceId === service.id;
            const bayNumber = bayNumberById.get(service.recommendedBayId) ?? '01';
            const price = service.prices[vehicleClass];
            const localized = t.services.items[service.id];

            return (
              <div
                key={service.id}
                className={`py-6 sm:py-7 transition-colors duration-200 ${
                  isSelected ? 'bg-[#FFFDFA] px-4 sm:px-6 -mx-4 sm:-mx-6' : ''
                }`}
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start md:items-center">
                  <div className="md:col-span-6">
                    <div className="flex items-center gap-2 text-xs text-[#595246] tabular-nums mb-1.5">
                      <span className="font-semibold text-[#8A6510]">{service.number}.</span>
                      <span>
                        {t.services.cameraPrefix} {bayNumber}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {service.durationMin} {t.services.minSuffix}
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-semibold text-[#1C1A16]">
                      {localized?.title ?? service.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#595246] leading-relaxed max-w-[60ch]">
                      {localized?.description ?? service.description}
                    </p>
                  </div>

                  <div className="md:col-span-3 md:text-right">
                    <span className="font-display text-2xl sm:text-[28px] font-bold text-[#8A6510] tabular-nums whitespace-nowrap">
                      {formatLocalizedPrice(price, lang)}
                    </span>
                  </div>

                  <div className="md:col-span-3 md:flex md:justify-end">
                    {!COMING_SOON && (
                      <button
                        type="button"
                        onClick={() => onSelectService(service.id, service.recommendedBayId)}
                        className={`min-h-[42px] px-5 py-2 text-sm font-semibold transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                          isSelected
                            ? 'bg-[#D4AF37] text-[#1C1A16]'
                            : 'border hairline-gold bg-[#FFFDFA] text-[#1C1A16] hover:bg-[#1C1A16] hover:text-[#F8F5EE]'
                        }`}
                      >
                        {isSelected ? t.services.selectedBtn : t.services.selectBtn}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
