import type { Language, TranslationBundle } from './i18n';

type DeepPartial<T> = T extends (...args: never[]) => unknown
  ? T
  : T extends unknown[]
    ? T
    : T extends object
      ? { [K in keyof T]?: DeepPartial<T[K]> }
      : T;

/** Texts that replace the regular ones while COMING_SOON is on. */
export const COMING_SOON_TEXTS: Record<Language, DeepPartial<TranslationBundle>> = {
  ru: {
    documentTitle: 'Автомойка Сулайман — скоро открытие в Казармане',
    nav: { services: 'Как это работает', book: 'Узнать об открытии' },
    hero: {
      kicker: 'Автомойка самообслуживания · скоро открытие в Казармане',
      lead: 'Мы планируем автомойку, где вы сами помоете машину в одном из трёх боксов, а рядом — кафе «Сулайман» с кофе, чаем и горячей кухней. Оставьте заявку, и мы напишем вам, когда откроемся.',
      primaryCta: 'Сообщите мне об открытии',
      secondaryCta: 'Будущее меню кафе',
      summary: [
        { value: '3 бокса', label: 'Одинаковые боксы самообслуживания' },
        { value: 'Моете сами', label: 'В своём темпе и без записи' },
        { value: 'Скоро', label: 'Сообщим об открытии в WhatsApp' },
        { value: 'Кафе рядом', label: 'Горячие блюда и кофе в зале «Сулайман»' },
      ],
    },
    cafe: {
      badgeNote: 'Откроется вместе с автомойкой',
      hoursNote: 'Меню и цены ориентировочные',
      title: 'Кафе «Сулайман» рядом с автомойкой',
      lead: 'До или после мойки гости смогут отдохнуть за чаем, кофе или горячим обедом. Вот что мы планируем подавать.',
    },
    footer: {
      description:
        'Будущая автомойка самообслуживания на три бокса и кафе «Сулайман» в Казармане.',
      links: { services: 'Как это работает', booking: 'Узнать об открытии' },
      address: 'Казарман, Кыргызстан',
      hoursLabel: 'Открытие',
      hours: 'Скоро, дату сообщим дополнительно',
      note: 'Скоро открытие · Цены в меню ориентировочные',
    },
  },
  ky: {
    documentTitle: 'Сулайман унаа жуучу жайы — Казарманда жакында ачылат',
    nav: { services: 'Кантип иштейт', book: 'Ачылышын билүү' },
    hero: {
      kicker: 'Өзүн-өзү тейлөөчү автомойка · Казарманда жакында ачылат',
      lead: 'Үч бокстун биринде унааңызды өзүңүз жууй турган жай ачууну пландап жатабыз. Жанында кофе, чай жана ысык тамагы бар «Сулайман» кафеси болот. Бизге жазып коюңуз, ачылганда кабар беребиз.',
      primaryCta: 'Ачылганда кабар бергиле',
      secondaryCta: 'Кафенин болочок менюсу',
      summary: [
        { value: '3 бокс', label: 'Өзүн-өзү тейлөөчү бирдей бокстор' },
        { value: 'Өзүңүз жууйсуз', label: 'Шашпай, алдын ала жазылбай' },
        { value: 'Жакында', label: 'Ачылганда WhatsApp аркылуу кабар беребиз' },
        { value: 'Кафе жанында', label: '«Сулайман» залында ысык тамак жана кофе' },
      ],
    },
    cafe: {
      badgeNote: 'Унаа жуучу жай менен кошо ачылат',
      hoursNote: 'Меню жана баалар болжолдуу',
      title: 'Автомойканын жанындагы «Сулайман» кафеси',
      lead: 'Унаасын жууганга чейин же андан кийин коноктор чай, кофе ичип, ысык тамактанып эс ала алышат. Биз ушуларды сунуштоону пландап жатабыз.',
    },
    footer: {
      description:
        'Казармандагы болочок үч бокстуу өзүн-өзү тейлөөчү автомойка жана «Сулайман» кафеси.',
      links: { services: 'Кантип иштейт', booking: 'Ачылышын билүү' },
      address: 'Казарман, Кыргызстан',
      hoursLabel: 'Ачылышы',
      hours: 'Жакында, күнүн кийин жарыялайбыз',
      note: 'Жакында ачылат · Менюдагы баалар болжолдуу',
    },
  },
  en: {
    documentTitle: 'Sulayman Car Wash — opening soon in Kazarman',
    nav: { services: 'How It Works', book: 'Get Opening News' },
    hero: {
      kicker: 'Self-service car wash · opening soon in Kazarman',
      lead: 'We are planning a car wash where you clean the car yourself in one of three bays, with the Sulayman Cafe next door for coffee, tea and hot food. Leave a request and we will write to you when we open.',
      primaryCta: 'Tell me when you open',
      secondaryCta: 'Planned cafe menu',
      summary: [
        { value: '3 bays', label: 'Identical self-service bays' },
        { value: 'Wash it yourself', label: 'At your own pace, no booking' },
        { value: 'Soon', label: 'We will announce the opening on WhatsApp' },
        { value: 'Cafe next door', label: 'Hot dishes and coffee at Sulayman Cafe' },
      ],
    },
    cafe: {
      badgeNote: 'Opens together with the car wash',
      hoursNote: 'Menu and prices are estimates',
      title: 'Sulayman Cafe next to the car wash',
      lead: 'Before or after washing the car, guests will be able to relax over tea, coffee or a hot meal. Here is what we plan to serve.',
    },
    footer: {
      description:
        'A future three-bay self-service car wash and Sulayman Cafe in Kazarman.',
      links: { services: 'How it works', booking: 'Get opening news' },
      address: 'Kazarman, Kyrgyzstan',
      hoursLabel: 'Opening',
      hours: 'Soon, date to be announced',
      note: 'Opening soon · Menu prices are estimates',
    },
  },
};

export function mergeTexts<T>(base: T, override: DeepPartial<T>): T {
  const result = { ...base } as Record<string, unknown>;
  for (const [key, value] of Object.entries(override as Record<string, unknown>)) {
    const isGroup = typeof value === 'object' && value !== null && !Array.isArray(value);
    result[key] = isGroup ? mergeTexts(result[key], value as never) : value;
  }
  return result as T;
}
