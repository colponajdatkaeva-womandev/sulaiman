import { ExternalLink } from 'lucide-react';
import { Language } from '../data/i18n';
import { waitlistWhatsAppUrl } from '../data/whatsapp';

interface WaitlistSectionProps {
  lang: Language;
}

const WAITLIST_COPY: Record<
  Language,
  { kicker: string; title: string; lead: string; button: string; note: string; message: string }
> = {
  ru: {
    kicker: 'Скоро открытие',
    title: 'Сообщим, когда откроемся',
    lead: 'Автомойка ещё не работает: мы планируем открыться летом 2027 года. Напишите нам в WhatsApp, и мы сообщим вам об открытии.',
    button: 'Сообщите мне об открытии',
    note: 'Откроется WhatsApp с готовым сообщением. Останется нажать «Отправить».',
    message: 'Здравствуйте! Сообщите мне, пожалуйста, когда откроется автомойка «Сулайман» в Казармане.',
  },
  ky: {
    kicker: 'Жакында ачылат',
    title: 'Ачылганда кабар беребиз',
    lead: 'Унаа жуучу жай азырынча иштей элек: 2027-жылдын жайында ачууну пландап жатабыз. Бизге WhatsApp аркылуу жазыңыз, ачылганда сизге кабар беребиз.',
    button: 'Ачылганда кабар бергиле',
    note: 'Даяр билдирүү менен WhatsApp ачылат. «Жөнөтүү» баскычын басуу гана калат.',
    message: 'Саламатсызбы! Казармандагы «Сулайман» унаа жуучу жайы ачылганда мага кабар берип коюңузчу.',
  },
  en: {
    kicker: 'Opening soon',
    title: 'We will tell you when we open',
    lead: 'The car wash is not open yet: we plan to open in summer 2027. Write to us on WhatsApp and we will let you know when we open.',
    button: 'Tell me when you open',
    note: 'WhatsApp opens with a ready-made message. All you need to do is press Send.',
    message: 'Hello! Please let me know when the Sulayman car wash in Kazarman opens.',
  },
};

export function WaitlistSection({ lang }: WaitlistSectionProps) {
  const copy = WAITLIST_COPY[lang];

  return (
    <section id="booking" className="py-20 lg:py-24 bg-[#1C1A16] border-t hairline-gold-dark">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center">
        <p className="text-sm font-semibold text-[#E5C662] mb-3">{copy.kicker}</p>
        <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.12] text-[#FFFDFA] text-balance">
          {copy.title}
        </h2>
        <p className="mt-4 text-base leading-[1.65] text-[#EAE4D7]">{copy.lead}</p>
        <a
          href={waitlistWhatsAppUrl(copy.message)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center justify-center gap-2 min-h-[56px] px-8 py-3 text-base font-semibold text-[#1C1A16] bg-[#D4AF37] hover:bg-[#E2BE48] transition-colors"
        >
          {copy.button}
          <ExternalLink className="w-5 h-5" />
        </a>
        <p className="mt-4 text-sm text-[#CFC8B9]">{copy.note}</p>
      </div>
    </section>
  );
}
