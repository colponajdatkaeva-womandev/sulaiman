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
    nav: { book: 'Узнать об открытии' },
    hero: {
      kicker: 'Скоро открытие в Казармане · планируем летом 2027 года',
      lead: 'Мы готовим закрытые камеры для экспресс-мойки, полировки и химчистки салона, а рядом — кафе «Сулайман» с кофе, чаем и горячей кухней. Оставьте заявку, и мы напишем вам, когда откроемся.',
      primaryCta: 'Сообщите мне об открытии',
      secondaryCta: 'Будущее меню кафе',
      summary: [
        { value: '3 бокса', label: 'Закрытые тёплые камеры с очищенной водой' },
        { value: '30–150 мин', label: 'От экспресс-мойки до полировки кузова' },
        { value: 'Лето 2027', label: 'Планируемое открытие' },
        { value: 'Кафе рядом', label: 'Горячие блюда и кофе в зале «Сулайман»' },
      ],
    },
    bays: {
      kicker: 'Каким будет комплекс',
      subtitle:
        'Каждая камера будет отделена от соседних, чтобы водяная пыль не попадала на полировку или сухой салон. Изображения показывают, как мы это задумали.',
    },
    services: { kicker: 'Будущие услуги', title: 'Ориентировочные цены по классу автомобиля' },
    cafe: {
      badgeNote: 'Откроется вместе с автомойкой',
      hoursNote: 'Меню и цены ориентировочные',
      title: 'Кафе «Сулайман», где можно будет подождать машину',
      lead: 'Пока моется автомобиль, гости смогут отдохнуть за чаем, кофе или горячим обедом. Вот что мы планируем подавать.',
    },
    footer: {
      description:
        'Будущая трёхкамерная автомойка и кафе «Сулайман» в Казармане. Планируем открыться летом 2027 года.',
      links: { booking: 'Узнать об открытии' },
      address: 'Казарман, Кыргызстан',
      hoursLabel: 'Открытие',
      hours: 'Планируем открыться летом 2027 года',
      note: 'Скоро открытие · Цены ориентировочные',
    },
  },
  ky: {
    documentTitle: 'Сулайман унаа жуучу жайы — Казарманда жакында ачылат',
    nav: { book: 'Ачылышын билүү' },
    hero: {
      kicker: 'Казарманда жакында ачылат · 2027-жылдын жайына пландап жатабыз',
      lead: 'Экспресс-жуу, жылтыратуу жана салонду химиялык тазалоо үчүн жабык камераларды, жанына кофе, чай жана ысык тамагы бар «Сулайман» кафесин даярдап жатабыз. Бизге жазып коюңуз, ачылганда кабар беребиз.',
      primaryCta: 'Ачылганда кабар бергиле',
      secondaryCta: 'Кафенин болочок менюсу',
      summary: [
        { value: '3 бокс', label: 'Тазаланган суусу бар жылуу жабык камералар' },
        { value: '30–150 мүн', label: 'Экспресс-жуудан кузовду жылтыратууга чейин' },
        { value: '2027, жай', label: 'Пландалган ачылышы' },
        { value: 'Кафе жанында', label: '«Сулайман» залында ысык тамак жана кофе' },
      ],
    },
    bays: {
      kicker: 'Комплекс кандай болот',
      subtitle:
        'Суу буусу жылтыратууга же кургак салонго тийбеши үчүн ар бир камера өзүнчө болот. Сүрөттөр биздин оюбузду көрсөтөт.',
    },
    services: { kicker: 'Болочок кызматтар', title: 'Унаанын классы боюнча болжолдуу баалар' },
    cafe: {
      badgeNote: 'Унаа жуучу жай менен кошо ачылат',
      hoursNote: 'Меню жана баалар болжолдуу',
      title: 'Унааңызды күтө турган «Сулайман» кафеси',
      lead: 'Унаа жуулуп жатканда коноктор чай, кофе ичип, ысык тамактанып эс ала алышат. Биз ушуларды сунуштоону пландап жатабыз.',
    },
    footer: {
      description:
        'Казармандагы болочок үч камералуу унаа жуучу жай жана «Сулайман» кафеси. 2027-жылдын жайында ачууну пландап жатабыз.',
      links: { booking: 'Ачылышын билүү' },
      address: 'Казарман, Кыргызстан',
      hoursLabel: 'Ачылышы',
      hours: '2027-жылдын жайында ачууну пландап жатабыз',
      note: 'Жакында ачылат · Баалар болжолдуу',
    },
  },
  en: {
    documentTitle: 'Sulayman Car Wash — opening soon in Kazarman',
    nav: { book: 'Get Opening News' },
    hero: {
      kicker: 'Opening soon in Kazarman · planned for summer 2027',
      lead: 'We are preparing enclosed bays for express washing, polishing and interior cleaning, with the Sulayman Cafe next door for coffee, tea and hot food. Leave a request and we will write to you when we open.',
      primaryCta: 'Tell me when you open',
      secondaryCta: 'Planned cafe menu',
      summary: [
        { value: '3 bays', label: 'Private heated chambers with purified water' },
        { value: '30–150 min', label: 'From express wash to paint polishing' },
        { value: 'Summer 2027', label: 'Planned opening' },
        { value: 'Cafe next door', label: 'Hot dishes and coffee at Sulayman Cafe' },
      ],
    },
    bays: {
      kicker: 'What we are building',
      subtitle:
        'Each chamber will be sealed off from its neighbors so water mist never reaches polishing work or dry interiors. The images show what we have in mind.',
    },
    services: { kicker: 'Planned services', title: 'Estimated prices by vehicle class' },
    cafe: {
      badgeNote: 'Opens together with the car wash',
      hoursNote: 'Menu and prices are estimates',
      title: 'Sulayman Cafe, a place to wait for your car',
      lead: 'While the car is being washed, guests will be able to relax over tea, coffee or a hot meal. Here is what we plan to serve.',
    },
    footer: {
      description:
        'A future three-bay car wash and Sulayman Cafe in Kazarman. We plan to open in summer 2027.',
      links: { booking: 'Get opening news' },
      address: 'Kazarman, Kyrgyzstan',
      hoursLabel: 'Opening',
      hours: 'We plan to open in summer 2027',
      note: 'Opening soon · Prices are estimates',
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
