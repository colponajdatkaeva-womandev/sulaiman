import { randomInt } from 'crypto';
import type { Express, Request, Response } from 'express';
import {
  BAYS,
  CAFE_MENU,
  SERVICES,
  TIME_SLOTS,
  VEHICLE_CLASSES,
} from './src/data/siteData.ts';

// Slots taken since the server started (slot key -> booking code). This is lost on
// restart, so Telegram remains the source of truth for the staff.
const takenSlots = new Map<string, string>();

const RATE_LIMIT = 10;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const requestLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  for (const [key, times] of requestLog) {
    if (now - times[times.length - 1] > RATE_WINDOW_MS) requestLog.delete(key);
  }
  const recent = (requestLog.get(ip) ?? []).filter((time) => now - time < RATE_WINDOW_MS);
  if (recent.length >= RATE_LIMIT) return true;
  requestLog.set(ip, [...recent, now]);
  return false;
}

function cleanText(raw: unknown, maxLength: number): string {
  return typeof raw === 'string' ? raw.replace(/\s+/g, ' ').trim().slice(0, maxLength) : '';
}

function parseBooking(raw: unknown) {
  const body = (raw ?? {}) as Record<string, unknown>;
  const customerName = cleanText(body.customerName, 80);
  const phone = cleanText(body.phone, 30);
  const date = cleanText(body.date, 10);
  const timeSlot = cleanText(body.timeSlot, 5);
  const bay = BAYS.find((item) => item.id === body.bayId);
  const service = SERVICES.find((item) => item.id === body.serviceId);
  const vehicle = VEHICLE_CLASSES.find((item) => item.id === body.vehicleClass);
  const cafeIds: unknown[] = Array.isArray(body.cafeItemIds) ? body.cafeItemIds : [];

  // One day of slack covers visitors whose local date is behind UTC.
  const earliest = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
  const validDate =
    /^\d{4}-\d{2}-\d{2}$/.test(date) && !Number.isNaN(Date.parse(date)) && date >= earliest;

  if (
    customerName.length < 2 ||
    phone.replace(/\D/g, '').length < 9 ||
    !validDate ||
    !TIME_SLOTS.includes(timeSlot) ||
    !bay ||
    !service ||
    !vehicle
  ) {
    return null;
  }

  const cafeItems = CAFE_MENU.filter((item) => cafeIds.includes(item.id));
  return {
    customerName,
    phone,
    plateNumber: cleanText(body.plateNumber, 20),
    date,
    timeSlot,
    bay,
    service,
    vehicle,
    cafeItems,
    total: service.prices[vehicle.id] + cafeItems.reduce((sum, item) => sum + item.price, 0),
    slotKey: `${date}|${timeSlot}|${bay.id}`,
  };
}

type Booking = NonNullable<ReturnType<typeof parseBooking>>;

function describeBooking(title: string, code: string, booking: Booking): string {
  const [year, month, day] = booking.date.split('-');
  return [
    `${title} ${code}`,
    '',
    `Дата: ${day}.${month}.${year}, ${booking.timeSlot}`,
    `Имя: ${booking.customerName}`,
    `Телефон: ${booking.phone}`,
    `Авто: ${booking.vehicle.label}${booking.plateNumber ? `, ${booking.plateNumber}` : ''}`,
    `Бокс: ${booking.bay.name}`,
    `Услуга: ${booking.service.title}`,
    ...(booking.cafeItems.length > 0
      ? [`Кафе: ${booking.cafeItems.map((item) => item.name).join(', ')}`]
      : []),
    `Итого: ${booking.total} сом`,
  ].join('\n');
}

async function sendTelegram(text: string): Promise<boolean> {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
  if (!token || !chatId) {
    console.error('Booking error: TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not set');
    return false;
  }
  try {
    const base = process.env.TELEGRAM_API_BASE || 'https://api.telegram.org';
    const response = await fetch(`${base}/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error('Telegram error:', response.status, (await response.text()).slice(0, 200));
    }
    return response.ok;
  } catch (error) {
    // Log only the error name: the message may contain the URL with the token.
    console.error('Telegram request failed:', error instanceof Error ? error.name : 'unknown');
    return false;
  }
}

export function registerBookingRoutes(app: Express): void {
  app.post('/api/bookings', async (req: Request, res: Response) => {
    const booking = parseBooking(req.body);
    if (!booking) {
      res.status(400).json({ error: 'invalid' });
      return;
    }
    if (isRateLimited(req.ip ?? '')) {
      res.status(429).json({ error: 'rate_limited' });
      return;
    }
    if (takenSlots.has(booking.slotKey)) {
      res.status(409).json({ error: 'slot_taken' });
      return;
    }

    const code = `SL-${randomInt(1000, 10000)}`;
    // Reserve before awaiting so two simultaneous requests cannot both succeed.
    takenSlots.set(booking.slotKey, code);
    if (!(await sendTelegram(describeBooking('🚗 Новая запись', code, booking)))) {
      takenSlots.delete(booking.slotKey);
      res.status(502).json({ error: 'not_sent' });
      return;
    }
    res.status(201).json({ code });
  });

  app.post('/api/bookings/cancel', async (req: Request, res: Response) => {
    const booking = parseBooking(req.body);
    const code = cleanText((req.body as { code?: unknown } | undefined)?.code, 7);
    if (!booking || !/^SL-\d{4}$/.test(code)) {
      res.status(400).json({ error: 'invalid' });
      return;
    }
    if (isRateLimited(req.ip ?? '')) {
      res.status(429).json({ error: 'rate_limited' });
      return;
    }
    if (!(await sendTelegram(describeBooking('❌ Клиент отменил запись', code, booking)))) {
      res.status(502).json({ error: 'not_sent' });
      return;
    }
    if (takenSlots.get(booking.slotKey) === code) {
      takenSlots.delete(booking.slotKey);
    }
    res.json({ ok: true });
  });
}
