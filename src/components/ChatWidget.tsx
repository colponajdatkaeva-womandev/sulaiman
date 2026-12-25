import { FormEvent, useEffect, useRef, useState } from 'react';
import { MessageSquare, RotateCcw, Send, X } from 'lucide-react';
import { Language } from '../data/i18n';
import { COMING_SOON } from '../data/launch';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

interface ChatWidgetProps {
  lang: Language;
  onBookClick: () => void;
}

interface ChatCopy {
  toggleOpen: string;
  toggleClose: string;
  title: string;
  subtitle: string;
  resetAria: string;
  closeAria: string;
  placeholder: string;
  sendAria: string;
  loadingLabel: string;
  bookLink: string;
  genericError: string;
  welcome: string;
  suggestions: string[];
}

const CHAT_COPY: Record<Language, ChatCopy> = {
  ru: {
    toggleOpen: 'Чат',
    toggleClose: 'Закрыть',
    title: 'Сулайман',
    subtitle: 'Онлайн-консультант',
    resetAria: 'Начать заново',
    closeAria: 'Закрыть чат',
    placeholder: 'Спросите о ценах, боксах или кафе…',
    sendAria: 'Отправить сообщение',
    loadingLabel: 'Пишет ответ…',
    bookLink: 'Перейти к онлайн-записи',
    genericError: 'Не удалось связаться с сервером. Попробуйте ещё раз.',
    welcome:
      'Здравствуйте! Подскажу по ценам, помогу выбрать подходящий бокс из трёх камер или расскажу о меню кафе «Сулайман».',
    suggestions: [
      'Сколько стоит комплекс для кроссовера?',
      'Чем отличаются 3 камеры?',
      'Что есть в кафе «Сулайман»?',
    ],
  },
  ky: {
    toggleOpen: 'Чат',
    toggleClose: 'Жабуу',
    title: 'Сулайман',
    subtitle: 'Онлайн-кеңешчи',
    resetAria: 'Башынан баштоо',
    closeAria: 'Чатты жабуу',
    placeholder: 'Баалар, бокстор же кафе тууралуу сураңыз…',
    sendAria: 'Билдирүү жөнөтүү',
    loadingLabel: 'Жооп даярдалууда…',
    bookLink: 'Онлайн жазылууга өтүү',
    genericError: 'Сервер менен байланышуу мүмкүн болбоду. Кайра аракет кылыңыз.',
    welcome:
      'Саламатсызбы! Баалар боюнча айтып берем, үч камеранын бирин тандоого жардам берем же «Сулайман» кафесинин менюсу тууралуу маалымат берем.',
    suggestions: [
      'Кроссоверге комплекс канча турат?',
      '3 камеранын айырмасы эмнеде?',
      '«Сулайман» кафесинде эмне бар?',
    ],
  },
  en: {
    toggleOpen: 'Chat',
    toggleClose: 'Close',
    title: 'Sulayman',
    subtitle: 'Online Assistant',
    resetAria: 'Start new chat',
    closeAria: 'Close chat',
    placeholder: 'Ask about prices, bays, or the cafe…',
    sendAria: 'Send message',
    loadingLabel: 'Replying…',
    bookLink: 'Go to online booking',
    genericError: 'Could not reach the server. Please try again.',
    welcome:
      'Hello! I can help with pricing, choosing one of our three wash bays, or sharing what is on the Sulayman Cafe menu.',
    suggestions: [
      'How much is the full package for a crossover?',
      'How do the 3 bays differ?',
      'What is on the Sulayman Cafe menu?',
    ],
  },
};

const COMING_SOON_CHAT: Record<Language, Pick<ChatCopy, 'bookLink' | 'welcome' | 'suggestions'>> = {
  ru: {
    bookLink: 'Узнать об открытии',
    welcome:
      'Здравствуйте! Автомойка «Сулайман» ещё не открыта, мы планируем открыться летом 2027 года. Расскажу о будущих услугах, ориентировочных ценах и кафе.',
    suggestions: ['Когда вы откроетесь?', 'Какие услуги будут?', 'Сколько примерно будет стоить мойка?'],
  },
  ky: {
    bookLink: 'Ачылышын билүү',
    welcome:
      'Саламатсызбы! «Сулайман» унаа жуучу жайы азырынча ачыла элек, 2027-жылдын жайында ачууну пландап жатабыз. Болочок кызматтар, болжолдуу баалар жана кафе тууралуу айтып берем.',
    suggestions: ['Качан ачыласыздар?', 'Кандай кызматтар болот?', 'Жуу болжол менен канча турат?'],
  },
  en: {
    bookLink: 'Get opening news',
    welcome:
      'Hello! The Sulayman car wash is not open yet; we plan to open in summer 2027. I can tell you about the planned services, estimated prices and the cafe.',
    suggestions: ['When do you open?', 'What services will you offer?', 'Roughly how much will a wash cost?'],
  },
};

function getChatCopy(lang: Language): ChatCopy {
  return COMING_SOON ? { ...CHAT_COPY[lang], ...COMING_SOON_CHAT[lang] } : CHAT_COPY[lang];
}

function makeWelcomeMessage(lang: Language): ChatMessage {
  return {
    id: `welcome-${lang}`,
    role: 'assistant',
    text: getChatCopy(lang).welcome,
  };
}

export function ChatWidget({ lang, onBookClick }: ChatWidgetProps) {
  const copy = getChatCopy(lang);
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [makeWelcomeMessage(lang)]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorText, setErrorText] = useState('');
  const endRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id.startsWith('welcome-')) {
        return [makeWelcomeMessage(lang)];
      }
      return prev;
    });
  }, [lang]);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 60);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen, messages, isLoading]);

  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  async function sendMessage(rawText: string) {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setErrorText('');
    setIsLoading(true);

    try {
      const apiMessages = nextHistory
        .filter((m) => !m.id.startsWith('welcome-'))
        .map((m) => ({ role: m.role, text: m.text }));

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiMessages, lang }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        reply?: string;
        error?: string;
      };

      if (!response.ok || !data.reply) {
        setErrorText(data.error || copy.genericError);
        return;
      }

      const assistantMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: data.reply,
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch {
      setErrorText(copy.genericError);
    } finally {
      setIsLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    void sendMessage(input);
  }

  function handleReset() {
    setMessages([makeWelcomeMessage(lang)]);
    setErrorText('');
    setInput('');
  }

  const showSuggestions = messages.length === 1 && !isLoading;

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end">
      {isOpen && (
        <div
          role="dialog"
          aria-label={`${copy.title} — ${copy.subtitle}`}
          className="mb-3 w-[calc(100vw-2rem)] sm:w-[390px] h-[500px] max-h-[calc(100vh-6.5rem)] bg-[#FFFDFA] border hairline-gold-strong shadow-2xl flex flex-col overflow-hidden"
        >
          <div className="bg-[#1C1A16] px-5 py-4 flex items-center justify-between gap-4 border-b hairline-gold-dark shrink-0">
            <div className="min-w-0">
              <div className="font-display text-xl font-bold text-[#D4AF37] leading-none">
                {copy.title}
              </div>
              <div className="mt-1 text-xs text-[#CFC8B9] truncate">
                {copy.subtitle}
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                aria-label={copy.resetAria}
                onClick={handleReset}
                className="inline-flex items-center justify-center w-9 h-9 text-[#CFC8B9] hover:text-[#D4AF37] border hairline-gold-dark transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label={copy.closeAria}
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center justify-center w-9 h-9 text-[#CFC8B9] hover:text-[#FFFDFA] border hairline-gold-dark transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-[#F8F5EE]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-[#1C1A16] text-[#F8F5EE]'
                      : 'bg-[#FFFDFA] text-[#1C1A16] border hairline-gold'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {showSuggestions && (
              <div className="pt-2 space-y-2">
                {copy.suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => void sendMessage(suggestion)}
                    className="block w-full text-left px-3.5 py-2.5 text-xs sm:text-sm text-[#1C1A16] bg-[#FFFDFA] border hairline-gold hover:border-[#9A761C] hover:bg-[#EFEBE1] transition-colors cursor-pointer"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}

            {isLoading && (
              <div className="flex justify-start">
                <div className="px-3.5 py-2.5 text-sm text-[#595246] bg-[#FFFDFA] border hairline-gold">
                  {copy.loadingLabel}
                </div>
              </div>
            )}

            {errorText && (
              <div
                role="alert"
                className="px-3.5 py-2.5 text-xs sm:text-sm text-[#8F1D1D] bg-[#FDF1F1] border border-[#C95C5C]/45"
              >
                {errorText}
              </div>
            )}

            <div ref={endRef} />
          </div>

          <div className="bg-[#FFFDFA] border-t hairline-gold p-3 shrink-0 space-y-2">
            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={copy.placeholder}
                disabled={isLoading}
                className="flex-1 min-h-[42px] px-3 py-2 text-sm bg-[#F8F5EE] text-[#1C1A16] placeholder:text-[#8E8577] border hairline-gold focus:border-[#9A761C] focus:outline-none disabled:opacity-60"
              />
              <button
                type="submit"
                aria-label={copy.sendAria}
                disabled={isLoading || !input.trim()}
                className="inline-flex items-center justify-center w-11 h-[42px] bg-[#D4AF37] hover:bg-[#E2BE48] text-[#1C1A16] transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                onBookClick();
              }}
              className="text-xs font-medium text-[#8A6510] hover:text-[#1C1A16] transition-colors cursor-pointer"
            >
              {copy.bookLink}
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className="inline-flex items-center gap-2.5 min-h-[48px] px-5 py-2.5 text-sm font-semibold bg-[#1C1A16] text-[#F8F5EE] border hairline-gold-dark hover:bg-[#2E2921] shadow-lg transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
      >
        {isOpen ? (
          <>
            <X className="w-4 h-4 text-[#D4AF37]" />
            <span>{copy.toggleClose}</span>
          </>
        ) : (
          <>
            <MessageSquare className="w-4 h-4 text-[#D4AF37]" />
            <span>{copy.toggleOpen}</span>
          </>
        )}
      </button>
    </div>
  );
}
