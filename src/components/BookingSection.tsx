import { FormEvent, useMemo, useState } from 'react';
import { Check, Trash2, X } from 'lucide-react';
import {
  Language,
  TRANSLATIONS,
  formatLocalizedDate,
  formatLocalizedPrice,
} from '../data/i18n';
import {
  BAYS,
  BookingRecord,
  CAFE_MENU,
  SERVICES,
  TIME_SLOTS,
  VEHICLE_CLASSES,
  VehicleClass,
  getTodayISO,
} from '../data/siteData';

interface BookingSectionProps {
  lang: Language;
  selectedBayId: string;
  selectedServiceId: string;
  vehicleClass: VehicleClass;
  cafeItemIds: string[];
  bookings: BookingRecord[];
  onBayChange: (bayId: string) => void;
  onServiceChange: (serviceId: string) => void;
  onVehicleClassChange: (vehicleClass: VehicleClass) => void;
  onRemoveCafeItem: (itemId: string) => void;
  onCreateBooking: (booking: BookingRecord) => void;
  onCancelBooking: (bookingId: string) => void;
}

export function BookingSection({
  lang,
  selectedBayId,
  selectedServiceId,
  vehicleClass,
  cafeItemIds,
  bookings,
  onBayChange,
  onServiceChange,
  onVehicleClassChange,
  onRemoveCafeItem,
  onCreateBooking,
  onCancelBooking,
}: BookingSectionProps) {
  const t = TRANSLATIONS[lang];
  const [date, setDate] = useState<string>(getTodayISO());
  const [timeSlot, setTimeSlot] = useState<string>('');
  const [customerName, setCustomerName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [plateNumber, setPlateNumber] = useState<string>('');
  const [errorKey, setErrorKey] = useState<keyof typeof t.booking.errors | ''>('');
  const [isSending, setIsSending] = useState(false);
  const [cancellingId, setCancellingId] = useState('');
  const [cancelFailed, setCancelFailed] = useState(false);
  const [lastBooking, setLastBooking] = useState<BookingRecord | null>(null);

  const selectedService = useMemo(
    () => SERVICES.find((s) => s.id === selectedServiceId) ?? SERVICES[0],
    [selectedServiceId],
  );

  const selectedBay = useMemo(
    () => BAYS.find((b) => b.id === selectedBayId) ?? BAYS[0],
    [selectedBayId],
  );

  const localizedBay = t.bays.items[selectedBay.id];
  const localizedService = t.services.items[selectedService.id];

  const selectedCafeItems = useMemo(
    () => CAFE_MENU.filter((item) => cafeItemIds.includes(item.id)),
    [cafeItemIds],
  );

  const occupiedSlots = useMemo(() => {
    const taken = new Set<string>();
    for (const booking of bookings) {
      if (booking.date === date && booking.bayId === selectedBayId) {
        taken.add(booking.timeSlot);
      }
    }
    return taken;
  }, [bookings, date, selectedBayId]);

  const washPrice = selectedService.prices[vehicleClass];
  const cafeTotal = selectedCafeItems.reduce((sum, item) => sum + item.price, 0);
  const totalPrice = washPrice + cafeTotal;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (isSending) return;
    setErrorKey('');

    const trimmedName = customerName.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setErrorKey('name');
      return;
    }

    if (digitsOnly.length < 9) {
      setErrorKey('phone');
      return;
    }

    if (!date) {
      setErrorKey('date');
      return;
    }

    if (!timeSlot || occupiedSlots.has(timeSlot)) {
      setErrorKey('slot');
      return;
    }

    setIsSending(true);
    let code = '';
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: trimmedName,
          phone: phone.trim(),
          plateNumber: plateNumber.trim().toUpperCase(),
          vehicleClass,
          bayId: selectedBay.id,
          serviceId: selectedService.id,
          date,
          timeSlot,
          cafeItemIds,
        }),
      });
      if (response.status === 409) {
        setErrorKey('slot');
        setTimeSlot('');
        return;
      }
      const data = (await response.json().catch(() => ({}))) as { code?: string };
      if (!response.ok || !data.code) {
        setErrorKey('send');
        return;
      }
      code = data.code;
    } catch {
      setErrorKey('send');
      return;
    } finally {
      setIsSending(false);
    }

    const newBooking: BookingRecord = {
      id: `bk-${Date.now()}`,
      code,
      customerName: trimmedName,
      phone: phone.trim(),
      plateNumber: plateNumber.trim().toUpperCase(),
      vehicleClass,
      bayId: selectedBay.id,
      serviceId: selectedService.id,
      date,
      timeSlot,
      cafeItemIds: [...cafeItemIds],
      washPrice,
      cafeTotal,
      totalPrice,
      createdAt: new Date().toISOString(),
    };

    onCreateBooking(newBooking);
    setLastBooking(newBooking);
    setTimeSlot('');
    setPlateNumber('');
  }

  async function handleCancel(booking: BookingRecord) {
    if (cancellingId) return;
    setCancelFailed(false);
    // Past visits are only removed from this device's list.
    if (booking.date >= getTodayISO()) {
      setCancellingId(booking.id);
      try {
        const response = await fetch('/api/bookings/cancel', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(booking),
        });
        if (!response.ok) {
          setCancelFailed(true);
          return;
        }
      } catch {
        setCancelFailed(true);
        return;
      } finally {
        setCancellingId('');
      }
    }
    onCancelBooking(booking.id);
    if (lastBooking?.id === booking.id) setLastBooking(null);
  }

  return (
    <section id="booking" className="py-20 lg:py-24 bg-[#EFEBE1] border-t hairline-gold">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-[#8A6510] mb-3">
            {t.booking.kicker}
          </p>
          <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.12] text-[#1C1A16] text-balance">
            {t.booking.title}
          </h2>
          <p className="mt-3 text-sm sm:text-[15px] leading-[1.6] text-[#595246]">
            {t.booking.lead}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 bg-[#FFFDFA] border hairline-gold p-6 sm:p-8 space-y-7"
          >
            <div>
              <label className="block text-sm font-semibold text-[#1C1A16] mb-3">
                {t.booking.bayLabel}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {BAYS.map((bay) => {
                  const isActive = bay.id === selectedBayId;
                  const bayLoc = t.bays.items[bay.id];
                  return (
                    <button
                      key={bay.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => {
                        onBayChange(bay.id);
                        setTimeSlot('');
                      }}
                      className={`text-left p-3.5 border transition-colors duration-200 cursor-pointer ${
                        isActive
                          ? 'bg-[#1C1A16] border-[#1C1A16] text-[#F8F5EE]'
                          : 'bg-[#F8F5EE] hairline-gold text-[#595246] hover:border-[#9A761C]/50 hover:text-[#1C1A16]'
                      }`}
                    >
                      <div
                        className={`text-xs font-medium tabular-nums ${
                          isActive ? 'text-[#E5C662]' : 'text-[#8A6510]'
                        }`}
                      >
                        {t.bays.cameraLabel} {bay.number}
                      </div>
                      <div className="mt-1 text-sm font-medium leading-snug">
                        {bayLoc?.focus ?? bay.focus}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="booking-service"
                  className="block text-sm font-semibold text-[#1C1A16] mb-2"
                >
                  {t.booking.serviceLabel}
                </label>
                <select
                  id="booking-service"
                  value={selectedServiceId}
                  onChange={(e) => onServiceChange(e.target.value)}
                  className="w-full min-h-[46px] px-3.5 py-2.5 text-sm bg-[#F8F5EE] text-[#1C1A16] border hairline-gold focus:border-[#9A761C] focus:outline-none"
                >
                  {SERVICES.map((service) => {
                    const sLoc = t.services.items[service.id];
                    return (
                      <option key={service.id} value={service.id} className="bg-[#FFFDFA]">
                        {sLoc?.title ?? service.title} —{' '}
                        {formatLocalizedPrice(service.prices[vehicleClass], lang)}
                      </option>
                    );
                  })}
                </select>
              </div>

              <div>
                <label
                  htmlFor="booking-vehicle"
                  className="block text-sm font-semibold text-[#1C1A16] mb-2"
                >
                  {t.booking.vehicleLabel}
                </label>
                <select
                  id="booking-vehicle"
                  value={vehicleClass}
                  onChange={(e) => onVehicleClassChange(e.target.value as VehicleClass)}
                  className="w-full min-h-[46px] px-3.5 py-2.5 text-sm bg-[#F8F5EE] text-[#1C1A16] border hairline-gold focus:border-[#9A761C] focus:outline-none"
                >
                  {VEHICLE_CLASSES.map((vc) => {
                    const vLoc = t.services.vehicleLabels[vc.id];
                    return (
                      <option key={vc.id} value={vc.id} className="bg-[#FFFDFA]">
                        {vLoc.label} ({vLoc.hint})
                      </option>
                    );
                  })}
                </select>
              </div>
            </div>

            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                <label
                  htmlFor="booking-date"
                  className="block text-sm font-semibold text-[#1C1A16]"
                >
                  {t.booking.dateTimeLabel}
                </label>
                <input
                  id="booking-date"
                  type="date"
                  min={getTodayISO()}
                  value={date}
                  onChange={(e) => {
                    setDate(e.target.value);
                    setTimeSlot('');
                  }}
                  className="min-h-[40px] px-3 py-1.5 text-sm bg-[#F8F5EE] text-[#1C1A16] border hairline-gold focus:border-[#9A761C] focus:outline-none tabular-nums"
                />
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
                {TIME_SLOTS.map((slot) => {
                  const isBusy = occupiedSlots.has(slot);
                  const isSelected = timeSlot === slot && !isBusy;
                  return (
                    <button
                      key={slot}
                      type="button"
                      disabled={isBusy}
                      aria-pressed={isSelected}
                      onClick={() => setTimeSlot(slot)}
                      className={`min-h-[42px] px-2 py-2 text-sm tabular-nums border transition-colors duration-200 ${
                        isBusy
                          ? 'border-[#DFD8C8] text-[#9A9182] bg-[#F2EEE4] line-through cursor-not-allowed'
                          : isSelected
                            ? 'bg-[#D4AF37] border-[#D4AF37] text-[#1C1A16] font-semibold cursor-pointer'
                            : 'bg-[#F8F5EE] hairline-gold text-[#1C1A16] hover:border-[#1C1A16] hover:bg-[#1C1A16] hover:text-[#F8F5EE] cursor-pointer'
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <label
                  htmlFor="booking-name"
                  className="block text-sm font-semibold text-[#1C1A16] mb-2"
                >
                  {t.booking.nameLabel}
                </label>
                <input
                  id="booking-name"
                  type="text"
                  autoComplete="name"
                  placeholder={t.booking.namePlaceholder}
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full min-h-[46px] px-3.5 py-2.5 text-sm bg-[#F8F5EE] text-[#1C1A16] placeholder:text-[#8E8577] border hairline-gold focus:border-[#9A761C] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-phone"
                  className="block text-sm font-semibold text-[#1C1A16] mb-2"
                >
                  {t.booking.phoneLabel}
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+996 555 123 456"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full min-h-[46px] px-3.5 py-2.5 text-sm bg-[#F8F5EE] text-[#1C1A16] placeholder:text-[#8E8577] border hairline-gold focus:border-[#9A761C] focus:outline-none tabular-nums"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-plate"
                  className="block text-sm font-semibold text-[#1C1A16] mb-2"
                >
                  {t.booking.plateLabel}
                </label>
                <input
                  id="booking-plate"
                  type="text"
                  placeholder={t.booking.platePlaceholder}
                  value={plateNumber}
                  onChange={(e) => setPlateNumber(e.target.value)}
                  className="w-full min-h-[46px] px-3.5 py-2.5 text-sm bg-[#F8F5EE] text-[#1C1A16] placeholder:text-[#8E8577] border hairline-gold focus:border-[#9A761C] focus:outline-none"
                />
              </div>
            </div>

            {errorKey && (
              <p
                role="alert"
                className="text-sm text-[#8F1D1D] border border-[#C95C5C]/45 bg-[#FDF1F1] px-4 py-3"
              >
                {t.booking.errors[errorKey]}
              </p>
            )}

            <button
              type="submit"
              disabled={isSending}
              className="w-full min-h-[50px] px-6 py-3 text-sm font-semibold text-[#1C1A16] bg-[#D4AF37] hover:bg-[#E2BE48] transition-colors duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-wait"
            >
              {isSending
                ? t.booking.sending
                : `${t.booking.submitPrefix} · ${formatLocalizedPrice(totalPrice, lang)}`}
            </button>
          </form>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FFFDFA] border hairline-gold p-6 sm:p-8">
              <h3 className="font-display text-2xl font-bold text-[#1C1A16] mb-5">
                {t.booking.summaryTitle}
              </h3>

              <dl className="space-y-3.5 text-sm border-b hairline-gold pb-5">
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-[#595246]">{t.booking.summaryBay}</dt>
                  <dd className="text-right text-[#1C1A16] font-medium">
                    {t.bays.cameraLabel} {selectedBay.number} · {localizedBay?.focus ?? selectedBay.focus}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-[#595246]">{t.booking.summaryService}</dt>
                  <dd className="text-right text-[#1C1A16] font-medium">
                    {localizedService?.title ?? selectedService.title}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-[#595246]">{t.booking.summaryTime}</dt>
                  <dd className="text-right text-[#1C1A16] tabular-nums">
                    {date ? formatLocalizedDate(date, lang) : '—'}
                    {timeSlot ? `, ${timeSlot}` : t.booking.summaryTimeEmpty}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-[#595246]">{t.booking.summaryWashPrice}</dt>
                  <dd className="text-right text-[#1C1A16] tabular-nums font-medium">
                    {formatLocalizedPrice(washPrice, lang)}
                  </dd>
                </div>
              </dl>

              <div className="py-5 border-b hairline-gold">
                <div className="flex items-center justify-between gap-4 mb-3">
                  <span className="text-sm font-semibold text-[#1C1A16]">
                    {t.booking.summaryCafeTitle}
                  </span>
                  <span className="text-sm font-semibold text-[#8A6510] tabular-nums">
                    {formatLocalizedPrice(cafeTotal, lang)}
                  </span>
                </div>

                {selectedCafeItems.length === 0 ? (
                  <p className="text-sm text-[#6E6557]">
                    {t.booking.summaryCafeEmpty}
                  </p>
                ) : (
                  <ul className="space-y-2.5">
                    {selectedCafeItems.map((item) => {
                      const itemLoc = t.cafe.items[item.id];
                      const itemName = itemLoc?.name ?? item.name;
                      return (
                        <li
                          key={item.id}
                          className="flex items-center justify-between gap-3 text-sm text-[#2A2620]"
                        >
                          <span>{itemName}</span>
                          <div className="flex items-center gap-3 shrink-0">
                            <span className="tabular-nums text-[#595246]">
                              {formatLocalizedPrice(item.price, lang)}
                            </span>
                            <button
                              type="button"
                              aria-label={`${t.booking.removeAria} ${itemName}`}
                              onClick={() => onRemoveCafeItem(item.id)}
                              className="p-1 text-[#6E6557] hover:text-[#1C1A16] transition-colors cursor-pointer"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              <div className="pt-5 flex items-baseline justify-between gap-4">
                <span className="text-sm font-medium text-[#595246]">
                  {t.booking.summaryTotal}
                </span>
                <span className="font-display text-3xl font-bold text-[#8A6510] tabular-nums">
                  {formatLocalizedPrice(totalPrice, lang)}
                </span>
              </div>
            </div>

            {lastBooking && (
              <div
                role="status"
                className="bg-[#1C1A16] border hairline-gold-dark p-6 text-[#F8F5EE]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#E5C662]">
                    <Check className="w-4 h-4" />
                    <span>{t.booking.confirmedTitle}</span>
                  </div>
                  <span className="font-mono text-sm text-[#FFFDFA] tabular-nums">
                    {lastBooking.code}
                  </span>
                </div>
                <p className="mt-2.5 text-sm text-[#EAE4D7] leading-relaxed">
                  {t.booking.confirmedBody(
                    formatLocalizedDate(lastBooking.date, lang),
                    lastBooking.timeSlot,
                    t.bays.items[lastBooking.bayId]?.fullName ?? lastBooking.bayId,
                  )}
                </p>
              </div>
            )}

            {bookings.length > 0 && (
              <div className="bg-[#FFFDFA] border hairline-gold p-6 sm:p-8">
                <h3 className="text-base font-semibold text-[#1C1A16] mb-4">
                  {t.booking.myBookingsTitle(bookings.length)}
                </h3>
                {cancelFailed && (
                  <p role="alert" className="mb-4 text-sm text-[#8F1D1D]">
                    {t.booking.errors.cancel}
                  </p>
                )}
                <ul className="divide-y divide-[#9A761C]/18">
                  {bookings.map((booking) => (
                    <li key={booking.id} className="py-4 first:pt-0 last:pb-0">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 text-xs font-medium text-[#8A6510] tabular-nums">
                            <span className="font-mono">{booking.code}</span>
                            <span aria-hidden="true">·</span>
                            <span>
                              {formatLocalizedDate(booking.date, lang)}, {booking.timeSlot}
                            </span>
                          </div>
                          <div className="mt-1 text-sm font-semibold text-[#1C1A16]">
                            {t.services.items[booking.serviceId]?.title ?? t.booking.fallbackService}
                          </div>
                          <div className="mt-0.5 text-xs text-[#595246] tabular-nums">
                            {t.bays.items[booking.bayId]?.fullName ?? booking.bayId} ·{' '}
                            {formatLocalizedPrice(booking.totalPrice, lang)}
                            {booking.cafeItemIds.length > 0
                              ? t.booking.cafeCountSuffix(booking.cafeItemIds.length)
                              : ''}
                          </div>
                        </div>
                        <button
                          type="button"
                          aria-label={`${t.booking.cancelAria} ${booking.code}`}
                          disabled={cancellingId !== ''}
                          onClick={() => void handleCancel(booking)}
                          className="inline-flex items-center justify-center w-9 h-9 text-[#6E6557] hover:text-[#8F1D1D] border hairline-gold hover:border-[#C95C5C]/50 transition-colors cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
