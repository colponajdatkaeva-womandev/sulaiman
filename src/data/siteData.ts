export type VehicleClass = 'sedan' | 'crossover' | 'suv';
export type ServiceCategory = 'all' | 'body' | 'interior' | 'complex';
export type CafeCategory = 'drinks' | 'hot' | 'bakery';

export interface BayInfo {
  id: string;
  number: string;
  name: string;
  focus: string;
  description: string;
  durationRange: string;
  equipment: string[];
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface WashService {
  id: string;
  number: string;
  title: string;
  description: string;
  category: Exclude<ServiceCategory, 'all'>;
  recommendedBayId: string;
  durationMin: number;
  prices: Record<VehicleClass, number>;
}

export interface CafeItem {
  id: string;
  category: CafeCategory;
  name: string;
  description: string;
  portion: string;
  prepMinutes: number;
  price: number;
  image?: string;
}

export interface BookingRecord {
  id: string;
  code: string;
  customerName: string;
  phone: string;
  plateNumber: string;
  vehicleClass: VehicleClass;
  bayId: string;
  serviceId: string;
  date: string;
  timeSlot: string;
  cafeItemIds: string[];
  washPrice: number;
  cafeTotal: number;
  totalPrice: number;
  createdAt: string;
}

export const SITE_IMAGES = {
  hero: '/src/assets/images/hero_carwash_gold_1798111100083.jpg',
  bay1: '/src/assets/images/bay_express_wash_1798111101738.jpg',
  bay2: '/src/assets/images/bay_detailing_polish_1798111103567.jpg',
  bay3: '/src/assets/images/bay_interior_clean_1798111101029.jpg',
  cafe: '/src/assets/images/cafe_sulayman_modern_light_1798111634614.jpg',
} as const;

export const VEHICLE_CLASSES: { id: VehicleClass; label: string; hint: string }[] = [
  { id: 'sedan', label: 'Седан', hint: 'Хэтчбек, купе' },
  { id: 'crossover', label: 'Кроссовер', hint: 'Универсал, SUV-M' },
  { id: 'suv', label: 'Внедорожник', hint: 'Минивэн, пикап' },
];

export const BAYS: BayInfo[] = [
  {
    id: 'bay-1',
    number: '01',
    name: 'Камера 01 — Кузов и бесконтакт',
    focus: 'Двухфазная мойка и сушка',
    description:
      'Просторный закрытый бокс с мягкой очищенной водой, тёплым полом и мощной бесконтактной сушкой турбопотоком. Идеален для быстрой и бережной мойки без разводов.',
    durationRange: '30–45 мин',
    equipment: ['Активная пена pH-нейтральная', 'Осмос-ополаскивание', 'Тёплая турбосушка'],
    image: SITE_IMAGES.bay1,
    imageAlt: 'Камера 01 — чёрный бокс с золотистой подсветкой и седаном в активной пене',
    featured: true,
  },
  {
    id: 'bay-2',
    number: '02',
    name: 'Камера 02 — Детейлинг и полировка',
    focus: 'Свет для контроля лака',
    description:
      'Изолированная камера с линейным тёплым светом для выявления голограмм и царапин. Выполняем восстановительную полировку, нанесение воска и керамики.',
    durationRange: '60–180 мин',
    equipment: ['Беспылевая вентиляция', 'Контрольный свет CRI 95+', 'Керамика и жидкое стекло'],
    image: SITE_IMAGES.bay2,
    imageAlt: 'Камера 02 — полировка чёрного купе под золотистыми световыми панелями',
  },
  {
    id: 'bay-3',
    number: '03',
    name: 'Камера 03 — Химчистка салона и пар',
    focus: 'Деликатный уход за кожей',
    description:
      'Тёплая сухая камера для глубокой очистки кожи, алькантары, ковров и потолка. Обработка паром устраняет запахи, а кондиционер возвращает матовый вид.',
    durationRange: '50–120 мин',
    equipment: ['Сухой пар 160°C', 'Экстрактор и озонация', 'Уход за кожей и пластиком'],
    image: SITE_IMAGES.bay3,
    imageAlt: 'Камера 03 — чистка тёмного кожаного салона паром в золотистом освещении',
  },
];

export const SERVICES: WashService[] = [
  {
    id: 'express-body',
    number: '01',
    title: 'Экспресс-мойка кузова',
    description: 'Активная пена, ополаскивание очищенной водой, промывка арок и ковриков, сушка кузова.',
    category: 'body',
    recommendedBayId: 'bay-1',
    durationMin: 30,
    prices: { sedan: 550, crossover: 650, suv: 800 },
  },
  {
    id: 'two-phase',
    number: '02',
    title: 'Двухфазная бережная мойка',
    description: 'Бесконтактная фаза плюс ручная мойка пористой губкой, очистка дисков и чернение резины.',
    category: 'body',
    recommendedBayId: 'bay-1',
    durationMin: 45,
    prices: { sedan: 850, crossover: 1000, suv: 1200 },
  },
  {
    id: 'quartz-coat',
    number: '03',
    title: 'Кварцевое покрытие и воск',
    description: 'Защитный гидрофобный состав на 3 месяца с усилением глубины цвета и зеркальным блеском.',
    category: 'body',
    recommendedBayId: 'bay-2',
    durationMin: 60,
    prices: { sedan: 1600, crossover: 1900, suv: 2300 },
  },
  {
    id: 'interior-dry',
    number: '04',
    title: 'Уборка салона и стёкол',
    description: 'Пылесос салона и багажника, влажная уборка пластика, стёкла изнутри и снаружи без разводов.',
    category: 'interior',
    recommendedBayId: 'bay-3',
    durationMin: 35,
    prices: { sedan: 600, crossover: 750, suv: 900 },
  },
  {
    id: 'steam-detail',
    number: '05',
    title: 'Химчистка сидений паром',
    description: 'Глубокая обработка кожи или текстиля паром, нейтрализация запахов и пропитка кондиционером.',
    category: 'interior',
    recommendedBayId: 'bay-3',
    durationMin: 90,
    prices: { sedan: 2400, crossover: 2900, suv: 3500 },
  },
  {
    id: 'complex-gold',
    number: '06',
    title: 'Комплекс «Сулайман»',
    description: 'Двухфазная мойка кузова, чернение шин, полная уборка салона, стёкла и воск-ополаскивание.',
    category: 'complex',
    recommendedBayId: 'bay-1',
    durationMin: 60,
    prices: { sedan: 1250, crossover: 1500, suv: 1850 },
  },
  {
    id: 'polish-complex',
    number: '07',
    title: 'Детейлинг-комплекс и полировка',
    description: 'Двухфазная мойка, очистка битума, мягкая полировка кузова, озонация и уход за кожей.',
    category: 'complex',
    recommendedBayId: 'bay-2',
    durationMin: 150,
    prices: { sedan: 5500, crossover: 6500, suv: 7800 },
  },
];

export const CAFE_MENU: CafeItem[] = [
  {
    id: 'espresso-gold',
    category: 'drinks',
    name: 'Эспрессо / Американо',
    description: 'Плотная арабика средней обжарки с орехово-карамельным послевкусием.',
    portion: '60 / 220 мл',
    prepMinutes: 4,
    price: 160,
  },
  {
    id: 'cappuccino',
    category: 'drinks',
    name: 'Капучино или Латте',
    description: 'Нежная микропена из свежего молока и двойная порция эспрессо.',
    portion: '300 мл',
    prepMinutes: 5,
    price: 220,
    image: '/src/assets/images/cafe_dish_cappuccino_1798112177097.jpg',
  },
  {
    id: 'tea-sulayman',
    category: 'drinks',
    name: 'Фирменный чай «Сулайман»',
    description: 'Чёрный листовой чай в керамическом чайнике с чабрецом, лимоном и мёдом.',
    portion: '600 мл',
    prepMinutes: 6,
    price: 280,
    image: '/src/assets/images/cafe_dish_tea_1798112176295.jpg',
  },
  {
    id: 'plov-uzgen',
    category: 'hot',
    name: 'Плов из узгенского риса',
    description: 'Подаётся горячим с сочной говядиной, жёлтой морковью и салатом ачик-чучук.',
    portion: '350 г',
    prepMinutes: 10,
    price: 420,
    image: '/src/assets/images/cafe_dish_plov_1798112177838.jpg',
  },
  {
    id: 'lagman-hand',
    category: 'hot',
    name: 'Лагман ручной тяжки',
    description: 'Ароматный бульон с телятиной, сладким перцем, зеленью и упругой лапшой.',
    portion: '380 г',
    prepMinutes: 12,
    price: 440,
    image: '/src/assets/images/cafe_dish_lagman_1798112179409.jpg',
  },
  {
    id: 'club-sandwich',
    category: 'hot',
    name: 'Горячий клаб-сэндвич',
    description: 'Куриное филе на гриле, чеддер, томаты и соус песто на поджаренном тосте.',
    portion: '260 г',
    prepMinutes: 10,
    price: 360,
  },
  {
    id: 'croissant-butter',
    category: 'bakery',
    name: 'Свежий круассан',
    description: 'Хрустящее слоёное тесто на сливочном масле с миндалём или шоколадом.',
    portion: '95 г',
    prepMinutes: 3,
    price: 190,
  },
  {
    id: 'samsa-tandoor',
    category: 'bakery',
    name: 'Самса слоёная с мясом',
    description: 'Тёплая выпечка с рубленой говядиной, луком и кунжутом.',
    portion: '140 г',
    prepMinutes: 4,
    price: 140,
    image: '/src/assets/images/cafe_dish_samsa_1798112178585.jpg',
  },
  {
    id: 'medovik-cake',
    category: 'bakery',
    name: 'Домашний медовик',
    description: 'Тонкие медовые коржи с нежным сметанным кремом и дроблёным орехом.',
    portion: '150 г',
    prepMinutes: 2,
    price: 260,
    image: '/src/assets/images/cafe_dish_medovik_1798112177880.jpg',
  },
];

export const TIME_SLOTS = [
  '08:30',
  '09:30',
  '10:30',
  '11:30',
  '12:30',
  '14:00',
  '15:00',
  '16:00',
  '17:00',
  '18:00',
  '19:30',
  '21:00',
];

export function formatPrice(value: number): string {
  return `${new Intl.NumberFormat('ru-RU').format(value)} сом`;
}

export function getTodayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatReadableDate(dateIso: string): string {
  const [y, m, d] = dateIso.split('-').map(Number);
  if (!y || !m || !d) return dateIso;
  const date = new Date(y, m - 1, d);
  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
  }).format(date);
}
