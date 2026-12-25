import dotenv from 'dotenv';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { COMING_SOON } from './src/data/launch.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MODEL_NAME = 'gemini-helium';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

type Language = 'ru' | 'ky' | 'en';

interface IncomingMessage {
  role: 'user' | 'assistant';
  text: string;
}

const SITE_CONTEXT = `
Информация о комплексе «Автомойка и кафе Сулайман»:
- Адрес: Казарман, Кыргызстан (рядом с кафе «Сулайман»).
- Телефон: +996 558 857 565.
- График работы: ежедневно, 08:00–23:00 (без выходных).
- Оплата: картой и наличными на месте после осмотра автомобиля.

Трёхкамерная автомойка (3 изолированных тёплых бокса):
1. Камера 01 — Кузов и бесконтакт (30–45 мин): pH-нейтральная активная пена, осмос-ополаскивание, тёплая турбосушка.
2. Камера 02 — Детейлинг и полировка (60–180 мин): беспылевая вентиляция, контрольный свет CRI 95+, полировка, воск, керамика и жидкое стекло.
3. Камера 03 — Химчистка салона и пар (50–120 мин): сухой пар 160°C, экстрактор, озонация, уход за кожей, алькантарой и пластиком.

Услуги и цены (сом / KGS): формате Седан / Кроссовер / Внедорожник:
1. Экспресс-мойка кузова (Камера 01, 30 мин): 550 / 650 / 800 сом.
2. Двухфазная бережная мойка (Камера 01, 45 мин): 850 / 1000 / 1200 сом.
3. Кварцевое покрытие и воск (Камера 02, 60 мин): 1600 / 1900 / 2300 сом.
4. Уборка салона и стёкол (Камера 03, 35 мин): 600 / 750 / 900 сом.
5. Химчистка сидений паром (Камера 03, 90 мин): 2400 / 2900 / 3500 сом.
6. Комплекс «Сулайман» (Камера 01, 60 мин): 1250 / 1500 / 1850 сом.
7. Детейлинг-комплекс и полировка (Камера 02, 150 мин): 5500 / 6500 / 7800 сом.

Кафе «Сулайман» (рядом, в 15 метрах от боксов, светлый зал с панорамными окнами):
Напитки (кофе и чай):
- Эспрессо / Американо (60/220 мл, 4 мин): 160 сом.
- Капучино или Латте (300 мл, 5 мин): 220 сом.
- Фирменный чай «Сулайман» с чабрецом, лимоном и мёдом (600 мл, 6 мин): 280 сом.
Горячие блюда:
- Плов из узгенского риса (350 г, 10 мин): 420 сом.
- Лагман ручной тяжки (380 г, 12 мин): 440 сом.
- Горячий клаб-сэндвич (260 г, 10 мин): 360 сом.
Выпечка и десерты:
- Свежий круассан (95 г, 3 мин): 190 сом.
- Самса слоёная с мясом (140 г, 4 мин): 140 сом.
- Домашний медовик (150 г, 2 мин): 260 сом.

Запись:
- Можно выбрать нужную камеру, услугу, класс авто, дату и свободное время прямо на сайте в разделе онлайн-записи, а также заранее добавить блюда из кафе «Сулайман» к заказу.
- Свободные слоты с 08:30 до 21:00.
`;

const COMING_SOON_CONTEXT = `
ВАЖНО: автомойка и кафе ЕЩЁ НЕ ОТКРЫТЫ, комплекс только планируется.
- Даты открытия пока нет. Не называй и не обещай ни дату, ни год, ни сезон.
- Сейчас нельзя приехать, записаться или заказать еду. Не предлагай этого.
- Это будет автомойка самообслуживания: три одинаковых бокса, клиент сам наносит пену и смывает её водой под давлением. Предварительная запись не понадобится.
- Полировки, химчистки и детейлинга не планируется.
- Цены на мойку и график работы ещё не определены, их объявят перед открытием. Не называй никаких цен на мойку.
- Место: Казарман, Кыргызстан. Точный адрес сообщат ближе к открытию.
- Кто хочет узнать об открытии, может нажать на сайте кнопку «Сообщите мне об открытии» (в кыргызской версии «Ачылганда кабар бергиле», в английской «Tell me when you open») или написать в WhatsApp на +996 558 857 565.

Планируемое меню кафе «Сулайман» рядом с автомойкой (цены ориентировочные, всегда говори об этом):
Напитки (кофе и чай):
- Эспрессо / Американо (60/220 мл, 4 мин): 160 сом.
- Капучино или Латте (300 мл, 5 мин): 220 сом.
- Фирменный чай «Сулайман» с чабрецом, лимоном и мёдом (600 мл, 6 мин): 280 сом.
Горячие блюда:
- Плов из узгенского риса (350 г, 10 мин): 420 сом.
- Лагман ручной тяжки (380 г, 12 мин): 440 сом.
- Горячий клаб-сэндвич (260 г, 10 мин): 360 сом.
Выпечка и десерты:
- Свежий круассан (95 г, 3 мин): 190 сом.
- Самса слоёная с мясом (140 г, 4 мин): 140 сом.
- Домашний медовик (150 г, 2 мин): 260 сом.
`;

function buildSystemInstruction(lang: Language): string {
  const defaultLangName =
    lang === 'ky' ? 'кыргызском' : lang === 'en' ? 'английском' : 'русском';

  return `Ты вежливый и лаконичный онлайн-консультант комплекса «Автомойка и кафе Сулайман».
Отвечай кратко, по делу и дружелюбно (2–5 предложений или аккуратный короткий список при перечислении цен).
Всегда отвечай на языке последнего сообщения пользователя (если язык неясен — на ${defaultLangName} языке).
Не выдумывай цены, акции или услуги, которых нет в справочной информации ниже.${COMING_SOON ? '' : ' Если клиент хочет записаться, подскажи воспользоваться формой онлайн-записи на странице или позвонить по номеру +996 558 857 565.'}
Не используй markdown-заголовки с # и лишние звёздочки — пиши чистым живым текстом.

${COMING_SOON ? COMING_SOON_CONTEXT : SITE_CONTEXT}`;
}

function normalizeLanguage(raw: unknown): Language {
  if (raw === 'ky' || raw === 'en') {
    return raw;
  }
  return 'ru';
}

function sanitizeMessages(raw: unknown): IncomingMessage[] {
  if (!Array.isArray(raw)) {
    return [];
  }

  const cleaned: IncomingMessage[] = [];
  for (const item of raw.slice(-12)) {
    if (!item || typeof item !== 'object') {
      continue;
    }
    const candidate = item as { role?: unknown; text?: unknown };
    const role = candidate.role === 'assistant' ? 'assistant' : candidate.role === 'user' ? 'user' : null;
    const text = typeof candidate.text === 'string' ? candidate.text.trim().slice(0, 1200) : '';
    if (role && text) {
      cleaned.push({ role, text });
    }
  }
  return cleaned;
}

function buildConversationTranscript(messages: IncomingMessage[]): string {
  if (messages.length === 1) {
    return messages[0].text;
  }
  const history = messages.slice(0, -1).map((msg) => {
    const label = msg.role === 'user' ? 'Клиент' : 'Консультант';
    return `${label}: ${msg.text}`;
  });
  const latest = messages[messages.length - 1];
  return `История диалога:\n${history.join('\n')}\n\nНовое сообщение клиента:\n${latest.text}`;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/chat', async (req: Request, res: Response) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        res.status(503).json({
          error: 'Чат-бот временно недоступен: не настроен ключ API на сервере.',
        });
        return;
      }

      const body = (req.body ?? {}) as { messages?: unknown; lang?: unknown };
      const messages = sanitizeMessages(body.messages);
      const lang = normalizeLanguage(body.lang);

      if (messages.length === 0 || messages[messages.length - 1].role !== 'user') {
        res.status(400).json({
          error: 'Введите сообщение для отправки.',
        });
        return;
      }

      const interaction = await ai.interactions.create({
        model: MODEL_NAME,
        input: buildConversationTranscript(messages),
        system_instruction: buildSystemInstruction(lang),
        generation_config: { thinking_level: 'low' },
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        res.status(502).json({
          error: 'Не удалось получить ответ. Попробуйте повторить вопрос.',
        });
        return;
      }

      res.json({ reply });
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.error('Chat API error:', message);
      if (message.includes('PERMISSION_DENIED') || message.includes('API_KEY_INVALID')) {
        res.status(502).json({
          error: 'Проверьте настройки API-ключа в панели Settings > Secrets.',
        });
        return;
      }
      if (message.includes('RESOURCE_EXHAUSTED') || message.includes('429')) {
        res.status(429).json({
          error: 'Превышен лимит запросов. Подождите немного и попробуйте снова.',
        });
        return;
      }
      res.status(500).json({
        error: 'Ошибка при обработке сообщения. Попробуйте ещё раз.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req: Request, res: Response) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
