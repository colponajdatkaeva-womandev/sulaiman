import {
  BAYS,
  BookingRecord,
  CAFE_MENU,
  SERVICES,
  VEHICLE_CLASSES,
  formatPrice,
} from './siteData';

// Number that receives bookings: country code first, digits only.
const WHATSAPP_NUMBER = '996558857565';

/** Opens a chat with the booking details filled in; the client still has to press Send. */
export function bookingWhatsAppUrl(booking: BookingRecord, kind: 'new' | 'cancel'): string {
  const [year, month, day] = booking.date.split('-');
  const vehicle = VEHICLE_CLASSES.find((item) => item.id === booking.vehicleClass)?.label ?? '';
  const cafe = CAFE_MENU.filter((item) => booking.cafeItemIds.includes(item.id));
  const lines = [
    `${kind === 'new' ? 'Новая запись' : 'Отмена записи'} ${booking.code}`,
    '',
    `Дата: ${day}.${month}.${year}, ${booking.timeSlot}`,
    `Имя: ${booking.customerName}`,
    `Телефон: ${booking.phone}`,
    `Авто: ${vehicle}${booking.plateNumber ? `, ${booking.plateNumber}` : ''}`,
    `Бокс: ${BAYS.find((item) => item.id === booking.bayId)?.name ?? booking.bayId}`,
    `Услуга: ${SERVICES.find((item) => item.id === booking.serviceId)?.title ?? booking.serviceId}`,
    ...(cafe.length > 0 ? [`Кафе: ${cafe.map((item) => item.name).join(', ')}`] : []),
    `Итого: ${formatPrice(booking.totalPrice)}`,
  ];
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function waitlistWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
