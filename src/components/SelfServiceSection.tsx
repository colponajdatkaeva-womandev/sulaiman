import { Language } from '../data/i18n';
import { SITE_IMAGES } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface SelfServiceSectionProps {
  lang: Language;
}

const SELF_SERVICE_COPY: Record<
  Language,
  {
    kicker: string;
    title: string;
    lead: string;
    imageAlt: string;
    points: string[];
    stepsKicker: string;
    stepsTitle: string;
    steps: { title: string; text: string }[];
    priceNote: string;
  }
> = {
  ru: {
    kicker: 'Какой будет автомойка',
    title: 'Три бокса самообслуживания',
    lead: 'Вы заезжаете в свободный бокс и моете машину сами: в своём темпе и так тщательно, как хотите. Изображение показывает, как мы это задумали.',
    imageAlt: 'Автомобиль в активной пене в боксе автомойки',
    points: ['Три одинаковых бокса', 'Пена и вода под давлением', 'Кафе «Сулайман» рядом'],
    stepsKicker: 'Как это будет работать',
    stepsTitle: 'Помыть машину в три шага',
    steps: [
      { title: 'Заезжаете', text: 'Выбираете свободный бокс и оплачиваете мойку.' },
      { title: 'Моете сами', text: 'Наносите пену и смываете её водой под давлением.' },
      { title: 'Отдыхаете', text: 'После мойки можно выпить чаю или пообедать в кафе «Сулайман».' },
    ],
    priceNote: 'Цены на мойку объявим перед открытием.',
  },
  ky: {
    kicker: 'Унаа жуучу жай кандай болот',
    title: 'Өзүн-өзү тейлөөчү үч бокс',
    lead: 'Бош бокско кирип, унааңызды өзүңүз жууйсуз: шашпай, каалагандай таза кылып. Сүрөт биздин оюбузду көрсөтөт.',
    imageAlt: 'Унаа жуучу бокстогу көбүк жабылган унаа',
    points: ['Бирдей үч бокс', 'Көбүк жана басымдуу суу', 'Жанында «Сулайман» кафеси'],
    stepsKicker: 'Кантип иштейт',
    stepsTitle: 'Унааны үч кадамда жууйсуз',
    steps: [
      { title: 'Киресиз', text: 'Бош боксту тандап, акысын төлөйсүз.' },
      { title: 'Өзүңүз жууйсуз', text: 'Көбүк сээп, аны басымдуу суу менен чайкайсыз.' },
      { title: 'Эс аласыз', text: 'Жууп бүткөндөн кийин «Сулайман» кафесинен чай ичип, тамактансаңыз болот.' },
    ],
    priceNote: 'Жуунун баасын ачылаар алдында жарыялайбыз.',
  },
  en: {
    kicker: 'What the car wash will be like',
    title: 'Three self-service bays',
    lead: 'Drive into a free bay and wash the car yourself, at your own pace and as thoroughly as you like. The image shows what we have in mind.',
    imageAlt: 'Car covered in foam inside a wash bay',
    points: ['Three identical bays', 'Foam and pressurised water', 'Sulayman Cafe next door'],
    stepsKicker: 'How it will work',
    stepsTitle: 'A clean car in three steps',
    steps: [
      { title: 'Drive in', text: 'Pick a free bay and pay for the wash.' },
      { title: 'Wash it yourself', text: 'Apply foam and rinse it off with pressurised water.' },
      { title: 'Relax', text: 'Afterwards, have tea or lunch at the Sulayman Cafe.' },
    ],
    priceNote: 'We will announce wash prices before opening.',
  },
};

/** Shown instead of the bays and services sections while COMING_SOON is on. */
export function SelfServiceSection({ lang }: SelfServiceSectionProps) {
  const copy = SELF_SERVICE_COPY[lang];

  return (
    <>
      <section id="bays" className="py-20 lg:py-24 bg-[#F8F5EE]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 aspect-[16/10] border hairline-gold bg-[#1C1A16] overflow-hidden">
            <ResilientImage
              src={SITE_IMAGES.bay1}
              alt={copy.imageAlt}
              className="w-full h-full object-cover"
              fallbackTitle={copy.title}
            />
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#8A6510] mb-3">{copy.kicker}</p>
            <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.12] text-[#1C1A16] text-balance">
              {copy.title}
            </h2>
            <p className="mt-4 text-sm sm:text-[15px] leading-[1.65] text-[#595246]">{copy.lead}</p>
            <ul className="mt-6 border-t hairline-gold divide-y divide-[#9A761C]/20 text-base font-medium text-[#1C1A16]">
              {copy.points.map((point) => (
                <li key={point} className="py-3">
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="services" className="py-20 lg:py-24 bg-[#EFEBE1] border-t hairline-gold">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <p className="text-sm font-semibold text-[#8A6510] mb-3">{copy.stepsKicker}</p>
          <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.12] text-[#1C1A16] text-balance">
            {copy.stepsTitle}
          </h2>
          <ol className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {copy.steps.map((step, index) => (
              <li key={step.title} className="bg-[#FFFDFA] border hairline-gold p-6 sm:p-8">
                <div className="font-display text-3xl font-bold text-[#8A6510]">{index + 1}</div>
                <h3 className="mt-3 text-xl font-semibold text-[#1C1A16]">{step.title}</h3>
                <p className="mt-2 text-sm sm:text-[15px] leading-[1.6] text-[#595246]">{step.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm font-medium text-[#595246]">{copy.priceNote}</p>
        </div>
      </section>
    </>
  );
}
