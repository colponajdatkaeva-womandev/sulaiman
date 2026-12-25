import { COMING_SOON_TEXTS, mergeTexts } from './comingSoon';
import { COMING_SOON } from './launch';
import { CafeCategory, ServiceCategory, VehicleClass } from './siteData';

export type Language = 'ru' | 'ky' | 'en';

export const LANGUAGES: { code: Language; shortLabel: string; nativeName: string }[] = [
  { code: 'ru', shortLabel: 'Рус', nativeName: 'Русский' },
  { code: 'ky', shortLabel: 'Кырг', nativeName: 'Кыргызча' },
  { code: 'en', shortLabel: 'Eng', nativeName: 'English' },
];

export interface LocalizedBay {
  id: string;
  number: string;
  title: string;
  fullName: string;
  focus: string;
  description: string;
  durationRange: string;
  equipment: string[];
  imageAlt: string;
}

export interface LocalizedService {
  id: string;
  title: string;
  description: string;
}

export interface LocalizedCafeItem {
  id: string;
  name: string;
  description: string;
  portion: string;
}

export interface TranslationBundle {
  documentTitle: string;
  nav: {
    ariaLabel: string;
    bays: string;
    services: string;
    cafe: string;
    contacts: string;
    book: string;
    openMenu: string;
    closeMenu: string;
  };
  brand: string;
  languageAria: string;
  hero: {
    kicker: string;
    title: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
    summary: { value: string; label: string }[];
  };
  bays: {
    kicker: string;
    title: string;
    subtitle: string;
    cameraLabel: string;
    selectedNote: string;
    selectedBtn: string;
    selectBtn: string;
    items: Record<string, LocalizedBay>;
  };
  services: {
    kicker: string;
    title: string;
    categoryAria: string;
    vehicleAria: string;
    categories: Record<ServiceCategory, string>;
    vehicleLabels: Record<VehicleClass, { label: string; hint: string }>;
    cameraPrefix: string;
    minSuffix: string;
    selectedBtn: string;
    selectBtn: string;
    items: Record<string, LocalizedService>;
  };
  cafe: {
    imageAlt: string;
    badgeNote: string;
    cafeTitle: string;
    hoursNote: string;
    kicker: string;
    title: string;
    lead: string;
    menuAria: string;
    categories: Record<CafeCategory, string>;
    prepPrefix: string;
    minSuffix: string;
    addedBtn: string;
    addBtn: string;
    summaryPrefix: string;
    summaryTotal: string;
    proceedBtn: string;
    items: Record<string, LocalizedCafeItem>;
  };
  booking: {
    kicker: string;
    title: string;
    lead: string;
    bayLabel: string;
    serviceLabel: string;
    vehicleLabel: string;
    dateTimeLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    plateLabel: string;
    platePlaceholder: string;
    submitPrefix: string;
    summaryTitle: string;
    summaryBay: string;
    summaryService: string;
    summaryTime: string;
    summaryTimeEmpty: string;
    summaryWashPrice: string;
    summaryCafeTitle: string;
    summaryCafeEmpty: string;
    summaryTotal: string;
    removeAria: string;
    confirmedTitle: string;
    whatsappButton: string;
    confirmedBody: (dateLabel: string, time: string, bayName: string) => string;
    myBookingsTitle: (count: number) => string;
    cancelAria: string;
    cafeCountSuffix: (count: number) => string;
    fallbackService: string;
    errors: {
      name: string;
      phone: string;
      date: string;
      slot: string;
    };
  };
  footer: {
    description: string;
    sectionsTitle: string;
    links: {
      bays: string;
      services: string;
      cafe: string;
      booking: string;
    };
    contactsTitle: string;
    addressLabel: string;
    address: string;
    phoneLabel: string;
    hoursLabel: string;
    hours: string;
    copyright: (year: number) => string;
    note: string;
  };
}

const OPEN_TRANSLATIONS: Record<Language, TranslationBundle> = {
  ru: {
    documentTitle: 'Автомойка Сулайман — 3 бокса и кафе рядом',
    nav: {
      ariaLabel: 'Основная навигация',
      bays: 'Боксы',
      services: 'Услуги',
      cafe: 'Кафе Сулайман',
      contacts: 'Контакты',
      book: 'Записаться',
      openMenu: 'Открыть меню',
      closeMenu: 'Закрыть меню',
    },
    brand: 'Сулайман',
    languageAria: 'Выбор языка сайта',
    hero: {
      kicker: 'Трёхкамерная автомойка и кафе «Сулайман»',
      title: 'Три бокса чистоты и тёплое кафе рядом',
      lead: 'Закрытые камеры для экспресс-мойки, полировки и глубокой химчистки салона. Пока автомобиль в работе, вас ждут свежий кофе, чай с чабрецом и горячая кухня в соседнем зале «Сулайман».',
      primaryCta: 'Забронировать бокс',
      secondaryCta: 'Меню кафе «Сулайман»',
      imageAlt: 'Чёрный внедорожник внутри трёхкамерной автомойки с золотистым освещением',
      summary: [
        { value: '3 бокса', label: 'Закрытые тёплые камеры с очищенной водой' },
        { value: '30–150 мин', label: 'От экспресс-мойки до полировки кузова' },
        { value: '08:00–23:00', label: 'Ежедневная работа без выходных' },
        { value: 'Кафе рядом', label: 'Горячие блюда и кофе в зале «Сулайман»' },
      ],
    },
    bays: {
      kicker: 'Устройство комплекса',
      title: 'Три изолированные камеры под разные задачи',
      subtitle:
        'Каждая камера отделена от соседних, чтобы водяная пыль не попадала на полировку или сухой салон. Выберите нужный бокс сразу для записи.',
      cameraLabel: 'Камера',
      selectedNote: 'Выбрано для записи',
      selectedBtn: 'В записи',
      selectBtn: 'Выбрать бокс',
      items: {
        'bay-1': {
          id: 'bay-1',
          number: '01',
          title: 'Кузов и бесконтакт',
          fullName: 'Камера 01 — Кузов и бесконтакт',
          focus: 'Двухфазная мойка и сушка',
          description:
            'Просторный закрытый бокс с мягкой очищенной водой, тёплым полом и мощной бесконтактной сушкой турбопотоком. Идеален для быстрой и бережной мойки без разводов.',
          durationRange: '30–45 мин',
          equipment: ['Активная пена pH-нейтральная', 'Осмос-ополаскивание', 'Тёплая турбосушка'],
          imageAlt: 'Камера 01 — чёрный бокс с золотистой подсветкой и седаном в активной пене',
        },
        'bay-2': {
          id: 'bay-2',
          number: '02',
          title: 'Детейлинг и полировка',
          fullName: 'Камера 02 — Детейлинг и полировка',
          focus: 'Свет для контроля лака',
          description:
            'Изолированная камера с линейным тёплым светом для выявления голограмм и царапин. Выполняем восстановительную полировку, нанесение воска и керамики.',
          durationRange: '60–180 мин',
          equipment: ['Беспылевая вентиляция', 'Контрольный свет CRI 95+', 'Керамика и жидкое стекло'],
          imageAlt: 'Камера 02 — полировка чёрного купе под золотистыми световыми панелями',
        },
        'bay-3': {
          id: 'bay-3',
          number: '03',
          title: 'Химчистка салона и пар',
          fullName: 'Камера 03 — Химчистка салона и пар',
          focus: 'Деликатный уход за кожей',
          description:
            'Тёплая сухая камера для глубокой очистки кожи, алькантары, ковров и потолка. Обработка паром устраняет запахи, а кондиционер возвращает матовый вид.',
          durationRange: '50–120 мин',
          equipment: ['Сухой пар 160°C', 'Экстрактор и озонация', 'Уход за кожей и пластиком'],
          imageAlt: 'Камера 03 — чистка тёмного кожаного салона паром в золотистом освещении',
        },
      },
    },
    services: {
      kicker: 'Услуги и стоимость',
      title: 'Прозрачный прайс по классу автомобиля',
      categoryAria: 'Категория услуг',
      vehicleAria: 'Класс автомобиля',
      categories: {
        all: 'Все услуги',
        body: 'Кузов',
        interior: 'Салон',
        complex: 'Комплекс',
      },
      vehicleLabels: {
        sedan: { label: 'Седан', hint: 'Хэтчбек, купе' },
        crossover: { label: 'Кроссовер', hint: 'Универсал, SUV-M' },
        suv: { label: 'Внедорожник', hint: 'Минивэн, пикап' },
      },
      cameraPrefix: 'Камера',
      minSuffix: 'мин',
      selectedBtn: 'Выбрано',
      selectBtn: 'Записаться',
      items: {
        'express-body': {
          id: 'express-body',
          title: 'Экспресс-мойка кузова',
          description: 'Активная пена, ополаскивание очищенной водой, промывка арок и ковриков, сушка кузова.',
        },
        'two-phase': {
          id: 'two-phase',
          title: 'Двухфазная бережная мойка',
          description: 'Бесконтактная фаза плюс ручная мойка пористой губкой, очистка дисков и чернение резины.',
        },
        'quartz-coat': {
          id: 'quartz-coat',
          title: 'Кварцевое покрытие и воск',
          description: 'Защитный гидрофобный состав на 3 месяца с усилением глубины цвета и зеркальным блеском.',
        },
        'interior-dry': {
          id: 'interior-dry',
          title: 'Уборка салона и стёкол',
          description: 'Пылесос салона и багажника, влажная уборка пластика, стёкла изнутри и снаружи без разводов.',
        },
        'steam-detail': {
          id: 'steam-detail',
          title: 'Химчистка сидений паром',
          description: 'Глубокая обработка кожи или текстиля паром, нейтрализация запахов и пропитка кондиционером.',
        },
        'complex-gold': {
          id: 'complex-gold',
          title: 'Комплекс «Сулайман»',
          description: 'Двухфазная мойка кузова, чернение шин, полная уборка салона, стёкла и воск-ополаскивание.',
        },
        'polish-complex': {
          id: 'polish-complex',
          title: 'Детейлинг-комплекс и полировка',
          description: 'Двухфазная мойка, очистка битума, мягкая полировка кузова, озонация и уход за кожей.',
        },
      },
    },
    cafe: {
      imageAlt: 'Светлый современный интерьер кафе Сулайман рядом с автомойкой — панорамные окна, золотистые светильники, чай, кофе и круассаны',
      badgeNote: 'Соседний зал · 15 метров от боксов',
      cafeTitle: 'Кафе «Сулайман»',
      hoursNote: 'Ежедневно с 08:00 до 23:00 · Уютные столики и тёплый чай',
      kicker: 'Ожидание с комфортом',
      title: 'Отдохните в кафе «Сулайман», пока моется машина',
      lead: 'Закажите напитки или горячие блюда заранее — подадим столик ко времени вашей записи в автомойку, чтобы ожидание прошло спокойно и со вкусом.',
      menuAria: 'Разделы меню кафе',
      categories: {
        drinks: 'Кофе и чай',
        hot: 'Горячие блюда',
        bakery: 'Выпечка и десерты',
      },
      prepPrefix: 'подача',
      minSuffix: 'мин',
      addedBtn: 'Добавлено',
      addBtn: 'К записи',
      summaryPrefix: 'Предзаказ в кафе «Сулайман»: позиций —',
      summaryTotal: 'сумма',
      proceedBtn: 'Оформить с мойкой',
      items: {
        'espresso-gold': {
          id: 'espresso-gold',
          name: 'Эспрессо / Американо',
          description: 'Плотная арабика средней обжарки с орехово-карамельным послевкусием.',
          portion: '60 / 220 мл',
        },
        cappuccino: {
          id: 'cappuccino',
          name: 'Капучино или Латте',
          description: 'Нежная микропена из свежего молока и двойная порция эспрессо.',
          portion: '300 мл',
        },
        'tea-sulayman': {
          id: 'tea-sulayman',
          name: 'Фирменный чай «Сулайман»',
          description: 'Чёрный листовой чай в керамическом чайнике с чабрецом, лимоном и мёдом.',
          portion: '600 мл',
        },
        'plov-uzgen': {
          id: 'plov-uzgen',
          name: 'Плов из узгенского риса',
          description: 'Подаётся горячим с сочной говядиной, жёлтой морковью и салатом ачик-чучук.',
          portion: '350 г',
        },
        'lagman-hand': {
          id: 'lagman-hand',
          name: 'Лагман ручной тяжки',
          description: 'Ароматный бульон с телятиной, сладким перцем, зеленью и упругой лапшой.',
          portion: '380 г',
        },
        'club-sandwich': {
          id: 'club-sandwich',
          name: 'Горячий клаб-сэндвич',
          description: 'Куриное филе на гриле, чеддер, томаты и соус песто на поджаренном тосте.',
          portion: '260 г',
        },
        'croissant-butter': {
          id: 'croissant-butter',
          name: 'Свежий круассан',
          description: 'Хрустящее слоёное тесто на сливочном масле с миндалём или шоколадом.',
          portion: '95 г',
        },
        'samsa-tandoor': {
          id: 'samsa-tandoor',
          name: 'Самса слоёная с мясом',
          description: 'Тёплая выпечка с рубленой говядиной, луком и кунжутом.',
          portion: '140 г',
        },
        'medovik-cake': {
          id: 'medovik-cake',
          name: 'Домашний медовик',
          description: 'Тонкие медовые коржи с нежным сметанным кремом и дроблёным орехом.',
          portion: '150 г',
        },
      },
    },
    booking: {
      kicker: 'Онлайн-запись',
      title: 'Забронируйте время в нужном боксе',
      lead: 'Заполните форму и отправьте готовое сообщение в WhatsApp. Если время уже занято, мы напишем вам и предложим другое.',
      bayLabel: 'Выберите камеру',
      serviceLabel: 'Услуга',
      vehicleLabel: 'Класс автомобиля',
      dateTimeLabel: 'Дата и свободное время',
      nameLabel: 'Ваше имя',
      namePlaceholder: 'Азамат',
      phoneLabel: 'Телефон',
      plateLabel: 'Госномер (необяз.)',
      platePlaceholder: '02 KG 777 AAA',
      submitPrefix: 'Записаться через WhatsApp',
      summaryTitle: 'Сводка заказа',
      summaryBay: 'Камера',
      summaryService: 'Услуга',
      summaryTime: 'Время',
      summaryTimeEmpty: ' · не выбрано',
      summaryWashPrice: 'Стоимость мойки',
      summaryCafeTitle: 'Предзаказ в кафе «Сулайман»',
      summaryCafeEmpty: 'Позиции не добавлены. Вы можете выбрать кофе, чай или горячее в разделе меню выше.',
      summaryTotal: 'Итого к оплате',
      removeAria: 'Убрать',
      confirmedTitle: 'Осталось отправить сообщение',
      whatsappButton: 'Открыть WhatsApp',
      confirmedBody: (dateLabel, time, bayName) =>
        `${dateLabel} в ${time} (${bayName}). Нажмите «Отправить» в WhatsApp — без этого мы не увидим вашу запись. Оплата на месте после осмотра автомобиля.`,
      myBookingsTitle: (count) => `Мои записи (${count})`,
      cancelAria: 'Отменить запись',
      cafeCountSuffix: (count) => ` · кафе: ${count}`,
      fallbackService: 'Услуга автомойки',
      errors: {
        name: 'Укажите ваше имя (минимум 2 символа).',
        phone: 'Введите корректный номер телефона.',
        date: 'Выберите дату визита.',
        slot: 'Выберите свободное время для выбранной камеры.',
      },
    },
    footer: {
      description:
        'Трёхкамерная автомойка с бережным уходом за кузовом и салоном. Сразу рядом — тёплое кафе «Сулайман» с кофе, чаем и восточной кухней.',
      sectionsTitle: 'Разделы',
      links: {
        bays: 'Три бокса',
        services: 'Услуги и цены',
        cafe: 'Кафе «Сулайман»',
        booking: 'Онлайн-запись',
      },
      contactsTitle: 'Контакты',
      addressLabel: 'Адрес',
      address: 'Казарман, Кыргызстан (рядом с кафе «Сулайман»)',
      phoneLabel: 'Телефон',
      hoursLabel: 'Режим работы',
      hours: 'Ежедневно, 08:00–23:00',
      copyright: (year) => `© ${year} Автомойка и кафе «Сулайман».`,
      note: '3 закрытых бокса · Оплата картой и наличными',
    },
  },

  ky: {
    documentTitle: 'Сулайман унаа жуучу жайы — 3 бокс жана кафе',
    nav: {
      ariaLabel: 'Негизги навигация',
      bays: 'Бокстор',
      services: 'Кызматтар',
      cafe: 'Сулайман кафеси',
      contacts: 'Байланыш',
      book: 'Жазылуу',
      openMenu: 'Менюну ачуу',
      closeMenu: 'Менюну жабуу',
    },
    brand: 'Сулайман',
    languageAria: 'Сайттын тилин тандоо',
    hero: {
      kicker: 'Үч камералуу унаа жуучу жай жана «Сулайман» кафеси',
      title: 'Тазалыктын үч боксу жана жанындагы жылуу кафе',
      lead: 'Экспресс-жуу, жылтыратуу жана салонду терең химиялык тазалоо үчүн жабык камералар. Унааңыз даяр болгуча, жанындагы «Сулайман» кафесинде жаңы кофе, кийик от чайы жана ысык тамактар сизди күтөт.',
      primaryCta: 'Бокс брондоо',
      secondaryCta: '«Сулайман» кафе менюсу',
      imageAlt: 'Алтын түстүү жарыгы бар үч камералуу унаа жуучу жайдын ичиндеги кара жол тандабас',
      summary: [
        { value: '3 бокс', label: 'Тазаланган суусу бар жылуу жабык камералар' },
        { value: '30–150 мүн', label: 'Экспресс-жуудан кузовду жылтыратууга чейин' },
        { value: '08:00–23:00', label: 'Күн сайын дем алышсыз иштейт' },
        { value: 'Кафе жанында', label: '«Сулайман» залында ысык тамак жана кофе' },
      ],
    },
    bays: {
      kicker: 'Комплекстин түзүлүшү',
      title: 'Ар кандай милдетке ылайыкталган үч өзүнчө камера',
      subtitle:
        'Суу буусу жылтыратууга же кургак салонго тийбеши үчүн ар бир камера бөлүнгөн. Жазылуу үчүн керектүү боксту дароо тандаңыз.',
      cameraLabel: 'Камера',
      selectedNote: 'Жазылуу үчүн тандалды',
      selectedBtn: 'Тандалды',
      selectBtn: 'Боксту тандоо',
      items: {
        'bay-1': {
          id: 'bay-1',
          number: '01',
          title: 'Кузов жана контактсыз жуу',
          fullName: 'Камера 01 — Кузов жана контактсыз жуу',
          focus: 'Эки фазалуу жуу жана кургатуу',
          description:
            'Жумшак тазаланган суусу, жылуу полу жана күчтүү турбо-кургаткычы бар кенен жабык бокс. Так калтырбай тез жана аяр жууга ыңгайлуу.',
          durationRange: '30–45 мүн',
          equipment: ['pH-бейтарап активдүү көбүк', 'Осмос чайкоо', 'Жылуу турбо-кургатуу'],
          imageAlt: 'Камера 01 — алтын жарыктандырылган кара бокс жана көбүк жабылган седан',
        },
        'bay-2': {
          id: 'bay-2',
          number: '02',
          title: 'Детейлинг жана жылтыратуу',
          fullName: 'Камера 02 — Детейлинг жана жылтыратуу',
          focus: 'Лакты текшерүүчү жарык',
          description:
            'Чийилген жерлерди жана голограммаларды так көрсөткөн жылуу сызыктуу жарыгы бар камера. Калыбына келтирүүчү жылтыратуу, мом жана керамика каптайбыз.',
          durationRange: '60–180 мүн',
          equipment: ['Чаңсыз желдетүү', 'CRI 95+ көзөмөл жарыгы', 'Керамика жана суюк айнек'],
          imageAlt: 'Камера 02 — алтын жарык панелдеринин астында кара купени жылтыратуу',
        },
        'bay-3': {
          id: 'bay-3',
          number: '03',
          title: 'Салонду химтазалоо жана буу',
          fullName: 'Камера 03 — Салонду химтазалоо жана буу',
          focus: 'Булгаарыга аяр кам көрүү',
          description:
            'Булгаарыны, алькантараны, килемди жана шыпты терең тазалоо үчүн жылуу кургак камера. Буу менен иштетүү жыттарды кетирип, кондиционер табигый көрүнүшүн кайтарат.',
          durationRange: '50–120 мүн',
          equipment: ['160°C кургак буу', 'Экстрактор жана озондоо', 'Булгаарыга жана пластикке кам көрүү'],
          imageAlt: 'Камера 03 — алтын жарыкта кара булгаары салонду буу менен тазалоо',
        },
      },
    },
    services: {
      kicker: 'Кызматтар жана баалар',
      title: 'Унаанын классына жараша так баалар',
      categoryAria: 'Кызмат категориясы',
      vehicleAria: 'Унаанын классы',
      categories: {
        all: 'Бардык кызматтар',
        body: 'Кузов',
        interior: 'Салон',
        complex: 'Комплекс',
      },
      vehicleLabels: {
        sedan: { label: 'Седан', hint: 'Хэтчбек, купе' },
        crossover: { label: 'Кроссовер', hint: 'Универсал, SUV-M' },
        suv: { label: 'Жол тандабас', hint: 'Минивэн, пикап' },
      },
      cameraPrefix: 'Камера',
      minSuffix: 'мүн',
      selectedBtn: 'Тандалды',
      selectBtn: 'Жазылуу',
      items: {
        'express-body': {
          id: 'express-body',
          title: 'Кузовду экспресс-жуу',
          description: 'Активдүү көбүк, тазаланган суу менен чайкоо, аркаларды жана төшөктөрдү жуу, кургатуу.',
        },
        'two-phase': {
          id: 'two-phase',
          title: 'Эки фазалуу аяр жуу',
          description: 'Контактсыз фаза жана жумшак губка менен колго жуу, дисктерди тазалоо жана дөңгөлөк карартуу.',
        },
        'quartz-coat': {
          id: 'quartz-coat',
          title: 'Кварц каптоо жана мом',
          description: 'Түстүн тереңдигин жана күзгүдөй жаркыраган жалтырактыкты арттырган 3 айлык суу өткөрбөгөн коргоо.',
        },
        'interior-dry': {
          id: 'interior-dry',
          title: 'Салонду жана айнектерди тазалоо',
          description: 'Салонду жана багажды чаң соргуч менен тазалоо, пластикти нымдуу сүртүү, айнектерди таксыз жуу.',
        },
        'steam-detail': {
          id: 'steam-detail',
          title: 'Орундуктарды буу менен химтазалоо',
          description: 'Булгаарыны же кездемени буу менен терең тазалоо, жыттарды кетирүү жана кондиционер сүйкөө.',
        },
        'complex-gold': {
          id: 'complex-gold',
          title: '«Сулайман» комплекси',
          description: 'Кузовду эки фазалуу жуу, дөңгөлөк карартуу, салонду толук тазалоо, айнектер жана мом менен чайкоо.',
        },
        'polish-complex': {
          id: 'polish-complex',
          title: 'Детейлинг-комплекс жана жылтыратуу',
          description: 'Эки фазалуу жуу, битумду кетирүү, жумшак жылтыратуу, озондоо жана булгаарыга кам көрүү.',
        },
      },
    },
    cafe: {
      imageAlt: 'Унаа жуучу жайдын жанындагы Сулайман кафесинин жарык заманбап ички көрүнүшү — панорамалуу терезелер, алтын чырактар, чай жана круассандар',
      badgeNote: 'Кошуна зал · Бокстордон 15 метр',
      cafeTitle: '«Сулайман» кафеси',
      hoursNote: 'Күн сайын 08:00–23:00 · Ыңгайлуу үстөлдөр жана жылуу чай',
      kicker: 'Ыңгайлуу күтүү',
      title: 'Унааңыз жуулуп жатканда «Сулайман» кафесинде эс алыңыз',
      lead: 'Суусундуктарды же ысык тамактарды алдын ала тандаңыз — жазылган убактыңызга үстөл даярдап коёбуз.',
      menuAria: 'Кафе меню бөлүмдөрү',
      categories: {
        drinks: 'Кофе жана чай',
        hot: 'Ысык тамактар',
        bakery: 'Бышырылган азыктар',
      },
      prepPrefix: 'даярдоо',
      minSuffix: 'мүн',
      addedBtn: 'Кошулду',
      addBtn: 'Жазылууга кошуу',
      summaryPrefix: '«Сулайман» кафесине алдын ала буйрутма: позиция —',
      summaryTotal: 'суммасы',
      proceedBtn: 'Жуу менен кошо тариздөө',
      items: {
        'espresso-gold': {
          id: 'espresso-gold',
          name: 'Эспрессо / Американо',
          description: 'Жаңгак-карамель даамы бар орточо куурулган коюу арабика кофеси.',
          portion: '60 / 220 мл',
        },
        cappuccino: {
          id: 'cappuccino',
          name: 'Капучино же Латте',
          description: 'Жаңы сүттүн назик көбүгү жана кош порция эспрессо.',
          portion: '300 мл',
        },
        'tea-sulayman': {
          id: 'tea-sulayman',
          name: 'Фирмалык «Сулайман» чайы',
          description: 'Кийик от, лимон жана бал кошулган кара жалбырак чай (чопо чайнекте).',
          portion: '600 мл',
        },
        'plov-uzgen': {
          id: 'plov-uzgen',
          name: 'Өзгөн күрүчүнөн палоо',
          description: 'Шилдүү уй эти, сары сабиз жана ачик-чучук салаты менен ысык берилет.',
          portion: '350 г',
        },
        'lagman-hand': {
          id: 'lagman-hand',
          name: 'Колго чоюлган лагман',
          description: 'Торпок эти, таттуу калемпир, көк чөп жана серпилгич камырдан даамдуу шорпо.',
          portion: '380 г',
        },
        'club-sandwich': {
          id: 'club-sandwich',
          name: 'Ысык клаб-сэндвич',
          description: 'Грилде бышкан тоок эти, чеддер, помидор жана песто соусу менен тост.',
          portion: '260 г',
        },
        'croissant-butter': {
          id: 'croissant-butter',
          name: 'Жаңы круассан',
          description: 'Бадам же шоколад кошулган сары майлуу кытырак кат-кат камыр.',
          portion: '95 г',
        },
        'samsa-tandoor': {
          id: 'samsa-tandoor',
          name: 'Эт менен кат-кат самсы',
          description: 'Тууралган уй эти, пияз жана күнжүт менен жылуу бышырылган самсы.',
          portion: '140 г',
        },
        'medovik-cake': {
          id: 'medovik-cake',
          name: 'Үй медовиги',
          description: 'Жумшак каймак крем жана жаңгак кошулган жука балдуу корждор.',
          portion: '150 г',
        },
      },
    },
    booking: {
      kicker: 'Онлайн жазылуу',
      title: 'Керектүү бокстон убакыт брондоңуз',
      lead: 'Форманы толтуруп, даяр билдирүүнү WhatsApp аркылуу жөнөтүңүз. Убакыт бош эмес болсо, сизге жазып, башка убакыт сунуштайбыз.',
      bayLabel: 'Камераны тандаңыз',
      serviceLabel: 'Кызмат',
      vehicleLabel: 'Унаанын классы',
      dateTimeLabel: 'Күнү жана бош убакыт',
      nameLabel: 'Атыңыз',
      namePlaceholder: 'Азамат',
      phoneLabel: 'Телефон',
      plateLabel: 'Мамлекеттик номер (милдеттүү эмес)',
      platePlaceholder: '02 KG 777 AAA',
      submitPrefix: 'WhatsApp аркылуу жазылуу',
      summaryTitle: 'Буйрутманын жыйынтыгы',
      summaryBay: 'Камера',
      summaryService: 'Кызмат',
      summaryTime: 'Убакыт',
      summaryTimeEmpty: ' · тандалган эмес',
      summaryWashPrice: 'Жуунун баасы',
      summaryCafeTitle: '«Сулайман» кафесинен буйрутма',
      summaryCafeEmpty: 'Азыр эч нерсе кошула элек. Жогорку менюдан кофе, чай же тамак тандай аласыз.',
      summaryTotal: 'Төлөнө турган сумма',
      removeAria: 'Өчүрүү',
      confirmedTitle: 'Билдирүүнү жөнөтүү гана калды',
      whatsappButton: 'WhatsApp ачуу',
      confirmedBody: (dateLabel, time, bayName) =>
        `${dateLabel}, саат ${time} (${bayName}). WhatsApp'та «Жөнөтүү» баскычын басыңыз, антпесе жазылууңузду көрбөй калабыз. Төлөм унааны карап чыккандан кийин жеринде жүргүзүлөт.`,
      myBookingsTitle: (count) => `Менин жазылууларым (${count})`,
      cancelAria: 'Жазылууну жокко чыгаруу',
      cafeCountSuffix: (count) => ` · кафе: ${count}`,
      fallbackService: 'Унаа жуу кызматы',
      errors: {
        name: 'Атыңызды жазыңыз (кеминде 2 тамга).',
        phone: 'Телефон номерин туура киргизиңиз.',
        date: 'Келүү күнүн тандаңыз.',
        slot: 'Тандалган камера үчүн бош убакытты тандаңыз.',
      },
    },
    footer: {
      description:
        'Кузовго жана салонго аяр кам көргөн үч камералуу унаа жуучу жай. Дароо жанында — кофе, чай жана чыгыш ашканасы бар «Сулайман» кафеси.',
      sectionsTitle: 'Бөлүмдөр',
      links: {
        bays: 'Үч бокс',
        services: 'Кызматтар жана баалар',
        cafe: '«Сулайман» кафеси',
        booking: 'Онлайн жазылуу',
      },
      contactsTitle: 'Байланыш',
      addressLabel: 'Дарек',
      address: 'Казарман, Кыргызстан («Сулайман» кафесинин жанында)',
      phoneLabel: 'Телефон',
      hoursLabel: 'Иш убактысы',
      hours: 'Күн сайын, 08:00–23:00',
      copyright: (year) => `© ${year} «Сулайман» унаа жуучу жайы жана кафеси.`,
      note: '3 жабык бокс · Карта жана накталай төлөм',
    },
  },

  en: {
    documentTitle: 'Sulayman Car Wash — 3 Bays & Cafe Next Door',
    nav: {
      ariaLabel: 'Primary navigation',
      bays: 'Bays',
      services: 'Services',
      cafe: 'Sulayman Cafe',
      contacts: 'Contacts',
      book: 'Book Now',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    brand: 'Sulayman',
    languageAria: 'Select website language',
    hero: {
      kicker: 'Three-Bay Car Wash & Sulayman Cafe',
      title: 'Three enclosed bays and a warm cafe next door',
      lead: 'Private heated chambers for express wash, paint polishing, and deep interior care. While your car is in the bay, enjoy fresh coffee, thyme tea, and hot dishes next door at Sulayman Cafe.',
      primaryCta: 'Book a Bay',
      secondaryCta: 'Sulayman Cafe Menu',
      imageAlt: 'Black luxury SUV inside a three-bay car wash illuminated with warm gold lighting',
      summary: [
        { value: '3 bays', label: 'Private heated chambers with purified water' },
        { value: '30–150 min', label: 'From express wash to paint polishing' },
        { value: '08:00–23:00', label: 'Open daily with no days off' },
        { value: 'Cafe next door', label: 'Hot dishes and coffee at Sulayman Cafe' },
      ],
    },
    bays: {
      kicker: 'Facility Overview',
      title: 'Three isolated chambers built for specific care',
      subtitle:
        'Each chamber is sealed off from its neighbors so water mist never reaches polishing work or dry interiors. Choose the bay you need straight for booking.',
      cameraLabel: 'Bay',
      selectedNote: 'Selected for booking',
      selectedBtn: 'Selected',
      selectBtn: 'Select Bay',
      items: {
        'bay-1': {
          id: 'bay-1',
          number: '01',
          title: 'Touchless & Exterior Wash',
          fullName: 'Bay 01 — Touchless & Exterior Wash',
          focus: 'Two-phase wash and turbo dry',
          description:
            'Spacious enclosed bay featuring soft purified water, heated floors, and high-power touchless turbo drying. Built for a quick, spotless wash with zero streaks.',
          durationRange: '30–45 min',
          equipment: ['pH-neutral active snow foam', 'RO water final rinse', 'Heated turbo blow-dry'],
          imageAlt: 'Bay 01 — black chamber with warm gold lighting and sedan in active snow foam',
        },
        'bay-2': {
          id: 'bay-2',
          number: '02',
          title: 'Detailing & Polishing',
          fullName: 'Bay 02 — Detailing & Polishing',
          focus: 'Precision paint inspection lighting',
          description:
            'Isolated chamber equipped with warm linear inspection lights to reveal swirls and micro-scratches. Ideal for paint correction, wax protection, and ceramic coating.',
          durationRange: '60–180 min',
          equipment: ['Dust-free ventilation', 'CRI 95+ inspection lighting', 'Ceramic & liquid glass coating'],
          imageAlt: 'Bay 02 — polishing a black coupe under warm gold ceiling light panels',
        },
        'bay-3': {
          id: 'bay-3',
          number: '03',
          title: 'Interior & Steam Care',
          fullName: 'Bay 03 — Interior & Steam Care',
          focus: 'Gentle leather and fabric care',
          description:
            'Warm, dry bay dedicated to deep cleaning leather, Alcantara, carpets, and headliners. High-temp dry steam eliminates odors while conditioning restores a matte finish.',
          durationRange: '50–120 min',
          equipment: ['160°C dry steam treatment', 'Extraction & ozone sanitization', 'Leather & trim conditioning'],
          imageAlt: 'Bay 03 — steam cleaning dark quilted leather car seats under warm amber lighting',
        },
      },
    },
    services: {
      kicker: 'Services & Pricing',
      title: 'Clear pricing by vehicle class',
      categoryAria: 'Service category',
      vehicleAria: 'Vehicle class',
      categories: {
        all: 'All Services',
        body: 'Exterior',
        interior: 'Interior',
        complex: 'Packages',
      },
      vehicleLabels: {
        sedan: { label: 'Sedan', hint: 'Hatchback, coupe' },
        crossover: { label: 'Crossover', hint: 'Wagon, mid SUV' },
        suv: { label: 'Full SUV', hint: 'Minivan, pickup' },
      },
      cameraPrefix: 'Bay',
      minSuffix: 'min',
      selectedBtn: 'Selected',
      selectBtn: 'Book This',
      items: {
        'express-body': {
          id: 'express-body',
          title: 'Express Exterior Wash',
          description: 'Active snow foam, purified water rinse, wheel arches and floor mats wash, full dry.',
        },
        'two-phase': {
          id: 'two-phase',
          title: 'Two-Phase Gentle Wash',
          description: 'Touchless pre-wash followed by soft hand wash, wheel face detailing, and tire dressing.',
        },
        'quartz-coat': {
          id: 'quartz-coat',
          title: 'Quartz Sealant & Wax',
          description: 'Three-month hydrophobic protective coat enhancing paint depth and mirror gloss.',
        },
        'interior-dry': {
          id: 'interior-dry',
          title: 'Interior Vacuum & Glass',
          description: 'Full cabin and trunk vacuuming, damp trim wipe-down, and streak-free interior/exterior glass.',
        },
        'steam-detail': {
          id: 'steam-detail',
          title: 'Steam Seat Deep Clean',
          description: 'Deep steam extraction for leather or fabric seats, odor neutralization, and conditioning.',
        },
        'complex-gold': {
          id: 'complex-gold',
          title: 'Sulayman Full Package',
          description: 'Two-phase exterior wash, tire dressing, full interior clean, glass, and rinse-wax finish.',
        },
        'polish-complex': {
          id: 'polish-complex',
          title: 'Detailing & Soft Polish',
          description: 'Two-phase wash, tar decontamination, one-step gloss polish, ozone treatment, and leather care.',
        },
      },
    },
    cafe: {
      imageAlt: 'Bright modern Sulayman Cafe interior beside the car wash with floor-to-ceiling black steel windows, brass lamps, teapot, cappuccino, and croissants',
      badgeNote: 'Next door · 15 meters from the bays',
      cafeTitle: 'Sulayman Cafe',
      hoursNote: 'Open daily 08:00–23:00 · Cozy tables & fresh tea',
      kicker: 'Relax While You Wait',
      title: 'Unwind at Sulayman Cafe while we clean your car',
      lead: 'Pre-order drinks or hot dishes with your booking — we will prepare your table right on time for your car wash appointment.',
      menuAria: 'Cafe menu sections',
      categories: {
        drinks: 'Coffee & Tea',
        hot: 'Hot Dishes',
        bakery: 'Bakery & Desserts',
      },
      prepPrefix: 'ready in',
      minSuffix: 'min',
      addedBtn: 'Added',
      addBtn: 'Add to Booking',
      summaryPrefix: 'Sulayman Cafe pre-order: items —',
      summaryTotal: 'subtotal',
      proceedBtn: 'Checkout with Wash',
      items: {
        'espresso-gold': {
          id: 'espresso-gold',
          name: 'Espresso / Americano',
          description: 'Balanced medium-roast Arabica with toasted nut and caramel finish.',
          portion: '60 / 220 ml',
        },
        cappuccino: {
          id: 'cappuccino',
          name: 'Cappuccino or Latte',
          description: 'Silky microfoam over fresh milk with a double shot of espresso.',
          portion: '300 ml',
        },
        'tea-sulayman': {
          id: 'tea-sulayman',
          name: 'Signature Sulayman Tea',
          description: 'Loose-leaf black tea brewed in a ceramic pot with wild thyme, lemon, and honey.',
          portion: '600 ml',
        },
        'plov-uzgen': {
          id: 'plov-uzgen',
          name: 'Uzgen Rice Plov',
          description: 'Served hot with tender beef, yellow carrots, and fresh achichuk salad.',
          portion: '350 g',
        },
        'lagman-hand': {
          id: 'lagman-hand',
          name: 'Hand-Pulled Lagman',
          description: 'Rich savory broth with veal, sweet peppers, herbs, and springy hand-pulled noodles.',
          portion: '380 g',
        },
        'club-sandwich': {
          id: 'club-sandwich',
          name: 'Grilled Club Sandwich',
          description: 'Grilled chicken breast, cheddar, tomatoes, and pesto on toasted sourdough.',
          portion: '260 g',
        },
        'croissant-butter': {
          id: 'croissant-butter',
          name: 'Fresh Butter Croissant',
          description: 'Flaky laminated pastry made with cultured butter, almond or chocolate.',
          portion: '95 g',
        },
        'samsa-tandoor': {
          id: 'samsa-tandoor',
          name: 'Flaky Beef Samsa',
          description: 'Warm savory pastry filled with hand-chopped beef, onion, and sesame.',
          portion: '140 g',
        },
        'medovik-cake': {
          id: 'medovik-cake',
          name: 'House Honey Cake',
          description: 'Thin honey layers with whipped sour cream frosting and crushed walnuts.',
          portion: '150 g',
        },
      },
    },
    booking: {
      kicker: 'Online Booking',
      title: 'Reserve a time slot in your preferred bay',
      lead: 'Fill in the form and send the ready-made message in WhatsApp. If the time is already taken, we will write to you and suggest another.',
      bayLabel: 'Choose a bay',
      serviceLabel: 'Service',
      vehicleLabel: 'Vehicle class',
      dateTimeLabel: 'Date & available time',
      nameLabel: 'Your name',
      namePlaceholder: 'Azamat',
      phoneLabel: 'Phone number',
      plateLabel: 'License plate (optional)',
      platePlaceholder: '02 KG 777 AAA',
      submitPrefix: 'Book via WhatsApp',
      summaryTitle: 'Order Summary',
      summaryBay: 'Bay',
      summaryService: 'Service',
      summaryTime: 'Time',
      summaryTimeEmpty: ' · not selected',
      summaryWashPrice: 'Wash price',
      summaryCafeTitle: 'Sulayman Cafe pre-order',
      summaryCafeEmpty: 'No items added yet. Pick coffee, tea, or hot dishes from the menu above.',
      summaryTotal: 'Total due on site',
      removeAria: 'Remove',
      confirmedTitle: 'One step left: send the message',
      whatsappButton: 'Open WhatsApp',
      confirmedBody: (dateLabel, time, bayName) =>
        `${dateLabel} at ${time} (${bayName}). Press Send in WhatsApp, otherwise we will not see your booking. Pay on site after inspecting your vehicle.`,
      myBookingsTitle: (count) => `My Bookings (${count})`,
      cancelAria: 'Cancel booking',
      cafeCountSuffix: (count) => ` · cafe items: ${count}`,
      fallbackService: 'Car wash service',
      errors: {
        name: 'Please enter your name (at least 2 characters).',
        phone: 'Please enter a valid phone number.',
        date: 'Please choose a visit date.',
        slot: 'Please pick an available time slot for this bay.',
      },
    },
    footer: {
      description:
        'Three-bay car wash offering careful exterior and interior service. Right next door: warm Sulayman Cafe with coffee, tea, and Eastern cuisine.',
      sectionsTitle: 'Sections',
      links: {
        bays: 'Three Bays',
        services: 'Services & Prices',
        cafe: 'Sulayman Cafe',
        booking: 'Online Booking',
      },
      contactsTitle: 'Contacts',
      addressLabel: 'Address',
      address: 'Kazarman, Kyrgyzstan (next to Sulayman Cafe)',
      phoneLabel: 'Phone',
      hoursLabel: 'Hours',
      hours: 'Daily, 08:00–23:00',
      copyright: (year) => `© ${year} Sulayman Car Wash & Cafe.`,
      note: '3 enclosed bays · Card & cash accepted',
    },
  },
};

export const TRANSLATIONS: Record<Language, TranslationBundle> = COMING_SOON
  ? {
      ru: mergeTexts<TranslationBundle>(OPEN_TRANSLATIONS.ru, COMING_SOON_TEXTS.ru),
      ky: mergeTexts<TranslationBundle>(OPEN_TRANSLATIONS.ky, COMING_SOON_TEXTS.ky),
      en: mergeTexts<TranslationBundle>(OPEN_TRANSLATIONS.en, COMING_SOON_TEXTS.en),
    }
  : OPEN_TRANSLATIONS;

const KY_MONTHS_GENITIVE = [
  'январь',
  'февраль',
  'март',
  'апрель',
  'май',
  'июнь',
  'июль',
  'август',
  'сентябрь',
  'октябрь',
  'ноябрь',
  'декабрь',
];

export function formatLocalizedPrice(value: number, lang: Language): string {
  const locale = lang === 'en' ? 'en-US' : 'ru-RU';
  const currency = lang === 'en' ? 'KGS' : 'сом';
  return `${new Intl.NumberFormat(locale).format(value)} ${currency}`;
}

export function formatLocalizedDate(dateIso: string, lang: Language): string {
  const [y, m, d] = dateIso.split('-').map(Number);
  if (!y || !m || !d) return dateIso;
  if (lang === 'ky') {
    const monthName = KY_MONTHS_GENITIVE[m - 1] ?? '';
    return `${d}-${monthName}`;
  }
  const date = new Date(y, m - 1, d);
  const locale = lang === 'en' ? 'en-US' : 'ru-RU';
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'long',
  }).format(date);
}
