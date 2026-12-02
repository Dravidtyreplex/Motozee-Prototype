import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Calendar,
  Car,
  CheckCircle2,
  Compass,
  Gauge,
  Mic,
  RotateCcw,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
  Volume2,
  X,
  Zap,
} from 'lucide-react';

interface TyreServiceFinderBarProps {
  onNavigateRoute: (route: string) => void;
  onOpenBooking?: () => void;
}

interface TyreCardData {
  brand: string;
  size: string;
  model: string;
  grip: string;
  warranty: string;
  price: string;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  cards?: TyreCardData[];
  chips?: string[];
}

const QUICK_CATEGORIES = [
  { label: 'SUV', icon: Car, query: 'Best tyres for SUV (Creta, XUV700, Fortuner)' },
  { label: 'Sedan', icon: Gauge, query: 'Quiet comfort tyres for BMW 3 Series / Honda City' },
  { label: '4x4 / Off-Road', icon: Compass, query: 'All-terrain tyres for Mahindra Thar 4x4' },
];

function buildAdvisorReply(rawQuery: string): Omit<ChatMessage, 'id' | 'sender'> {
  const q = rawQuery.toLowerCase();

  // 1. Direct tyre size match (e.g. 225/45 R18 or 215/60r17)
  const sizeMatch = rawQuery.match(/(\d{3})\s*[\/\-]\s*(\d{2})\s*[rR]?\s*(\d{2})/);
  if (sizeMatch) {
    const formattedSize = `${sizeMatch[1]}/${sizeMatch[2]} R${sizeMatch[3]}`;
    return {
      text: `Found exact OEM & performance matches in ${formattedSize} — ready for 60-min express fitment:`,
      cards: [
        {
          brand: 'MICHELIN',
          size: formattedSize,
          model: 'Pilot Sport 4S',
          grip: 'Grip: A+',
          warranty: '5 Yrs Warranty',
          price: '₹14,200',
        },
        {
          brand: 'CONTINENTAL',
          size: formattedSize,
          model: 'UltraContact UC6',
          grip: 'Grip: A',
          warranty: '5 Yrs Warranty',
          price: '₹10,800',
        },
      ],
      chips: ['Monsoon wet grip & rough roads', 'Quiet highway comfort'],
    };
  }

  // 2. BMW / Audi / Mercedes / Luxury Sedan
  if (q.includes('bmw') || q.includes('audi') || q.includes('mercedes') || q.includes('sedan') || q.includes('city') || q.includes('verna')) {
    return {
      text: 'For luxury & executive sedans, these touring and sport tyres deliver razor-sharp steering and cabin quietness:',
      cards: [
        {
          brand: 'MICHELIN',
          size: '225/45 R18',
          model: 'Pilot Sport 4S',
          grip: 'Grip: A+',
          warranty: '5 Yrs Warranty',
          price: '₹16,400',
        },
        {
          brand: 'PIRELLI',
          size: '225/50 R17',
          model: 'P Zero PZ4',
          grip: 'Grip: A+',
          warranty: '5 Yrs Warranty',
          price: '₹15,200',
        },
      ],
      chips: ['Quiet highway comfort', 'Monsoon wet grip & rough roads'],
    };
  }

  // 3. 4x4 / Thar / Off-road / Fortuner
  if (q.includes('thar') || q.includes('4x4') || q.includes('off-road') || q.includes('offroad') || q.includes('fortuner')) {
    return {
      text: 'For Thar & 4x4 off-roading, reinforced sidewall all-terrain tyres are our #1 pick:',
      cards: [
        {
          brand: 'YOKOHAMA',
          size: '255/65 R18',
          model: 'Geolandar A/T G015',
          grip: 'Grip: A+',
          warranty: '5 Yrs Warranty',
          price: '₹13,800',
        },
      ],
      chips: ['Check 4-tyre alignment deal', 'Quiet highway comfort'],
    };
  }

  // 4. EV Spec
  if (q.includes('ev') || q.includes('electric') || q.includes('nexon') || q.includes('byd')) {
    return {
      text: 'Recommended EV-spec tyres with acoustic foam and low rolling resistance for maximum range:',
      cards: [
        {
          brand: 'MICHELIN',
          size: '215/60 R17',
          model: 'e.Primacy Acoustic',
          grip: 'Grip: A',
          warranty: '5 Yrs Warranty',
          price: '₹11,500',
        },
        {
          brand: 'CEAT',
          size: '215/60 R16',
          model: 'SecuraDrive EV',
          grip: 'Grip: B+',
          warranty: '5 Yrs Warranty',
          price: '₹6,800',
        },
      ],
      chips: ['Quiet highway comfort', 'Check 4-tyre alignment deal'],
    };
  }

  // 5. Monsoon / Wet grip
  if (q.includes('monsoon') || q.includes('wet') || q.includes('rain') || q.includes('rough')) {
    return {
      text: 'For monsoon hydroplaning resistance and rough Indian roads, these compounds offer the shortest wet-braking distance:',
      cards: [
        {
          brand: 'CONTINENTAL',
          size: '215/60 R17',
          model: 'CrossContact AX6',
          grip: 'Grip: A+',
          warranty: '5 Yrs Warranty',
          price: '₹10,400',
        },
        {
          brand: 'BRIDGESTONE',
          size: '215/60 R17',
          model: 'Turanza T005',
          grip: 'Grip: A',
          warranty: '5 Yrs Warranty',
          price: '₹9,800',
        },
      ],
      chips: ['Quiet highway comfort', 'Check 4-tyre alignment deal'],
    };
  }

  // 6. Quiet highway comfort / SUV / Creta / Seltos
  if (q.includes('quiet') || q.includes('comfort') || q.includes('suv') || q.includes('creta') || q.includes('seltos')) {
    return {
      text: 'Here are our quietest touring & SUV tyres. Both include complimentary 3D alignment inspection at Motozee:',
      cards: [
        {
          brand: 'MICHELIN',
          size: '215/60 R17',
          model: 'Primacy 4+',
          grip: 'Grip: A',
          warranty: '5 Yrs Warranty',
          price: '₹10,900',
        },
        {
          brand: 'CONTINENTAL',
          size: '215/60 R17',
          model: 'UltraContact UC6',
          grip: 'Grip: A+',
          warranty: '5 Yrs Warranty',
          price: '₹9,600',
        },
      ],
      chips: ['Monsoon wet grip & rough roads', 'Check 4-tyre alignment deal'],
    };
  }

  // 7. Battery / Alignment
  if (q.includes('battery') || q.includes('amaron') || q.includes('exide')) {
    return {
      text: 'We stock fresh 100% GST-billed Amaron & Exide AGM/DIN batteries with free health check & installation:',
      cards: [
        {
          brand: 'AMARON',
          size: 'DIN55 / 55Ah',
          model: 'PRO AGM Performance',
          grip: 'Zero Maintenance',
          warranty: '60 Mo Warranty',
          price: '₹7,400',
        },
      ],
      chips: ['Check 4-tyre alignment deal', 'SUV'],
    };
  }

  if (q.includes('alignment') || q.includes('deal') || q.includes('balancing')) {
    return {
      text: '3D Hunter optical wheel alignment (₹1,200) is complimentary when you upgrade a set of 4 tyres at Gurugram, Noida, or Bengaluru.',
      chips: ['Best tyres for SUV (Creta, XUV700, Fortuner)', 'Quiet comfort tyres for BMW 3 Series / Honda City'],
    };
  }

  // Helpful smart fallback with direct actionable chips
  return {
    text: 'Tell me your car model (e.g. "BMW 3 Series", "Creta") or tyre size (e.g. "225/45 R18") for instant OEM recommendations:',
    chips: [
      '225/45 R18',
      'Best tyres for SUV (Creta, XUV700, Fortuner)',
      'All-terrain tyres for Mahindra Thar 4x4',
    ],
  };
}

export const TyreServiceFinderBar: React.FC<TyreServiceFinderBarProps> = ({
  onNavigateRoute,
  onOpenBooking,
}) => {
  // Chatbot State
  const [chatInput, setChatInput] = useState('');
  const [chatExpanded, setChatExpanded] = useState(false);
  const [chatLoading, setChatLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [feedback, setFeedback] = useState<Record<string, 'up' | 'down'>>({});
  const chatScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!chatExpanded) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.classList.add('lenis-stopped');
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setChatExpanded(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.documentElement.classList.remove('lenis-stopped');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [chatExpanded]);

  const startVoiceSearch = () => {
    const SpeechRec =
      (window as unknown as Record<string, unknown>).SpeechRecognition ||
      (window as unknown as Record<string, unknown>).webkitSpeechRecognition;
    if (!SpeechRec || typeof SpeechRec !== 'function') {
      setChatInput('Hyundai Creta tyres');
      return;
    }
    const recognition = new (SpeechRec as new () => {
      lang: string;
      interimResults: boolean;
      onstart: () => void;
      onend: () => void;
      onerror: () => void;
      onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
      start: () => void;
    })();
    recognition.lang = 'en-IN';
    recognition.interimResults = false;
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);
    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || '';
      if (transcript) {
        setChatInput(transcript);
        void sendChatQuery(transcript);
      }
    };
    recognition.start();
  };

  const speakText = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-IN';
    utter.rate = 1.02;
    window.speechSynthesis.speak(utter);
  };

  const scrollChatToBottom = () => {
    window.setTimeout(() => {
      if (chatScrollRef.current) {
        chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
      }
    }, 60);
  };

  const sendChatQuery = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || chatLoading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };
    const historySnapshot = messages.slice(-6).map((m) => ({
      sender: m.sender,
      text: m.text,
    }));

    setMessages((prev) => [...prev, userMsg]);
    setChatInput('');
    setChatExpanded(true);
    setChatLoading(true);
    scrollChatToBottom();

    try {
      const resp = await fetch('/api/advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmed, history: historySnapshot }),
      });

      if (resp.ok) {
        const data = await resp.json();
        const botMsg: ChatMessage = {
          id: `b-${Date.now() + 1}`,
          sender: 'bot',
          text: data.reply,
          cards: Array.isArray(data.cards) ? data.cards : [],
          chips: Array.isArray(data.chips) ? data.chips : [],
        };
        setMessages((prev) => [...prev, botMsg]);
        setChatLoading(false);
        scrollChatToBottom();
        return;
      }
    } catch {
      // Fallback to local smart advisor when API server or key is unavailable
    }

    const fallback = buildAdvisorReply(trimmed);
    const botMsg: ChatMessage = {
      id: `b-${Date.now() + 1}`,
      sender: 'bot',
      ...fallback,
    };
    setMessages((prev) => [...prev, botMsg]);
    setChatLoading(false);
    scrollChatToBottom();
  };

  return (
    <section
      aria-label="Tyre and service finder"
      className="relative z-20 bg-[#F5F5F5] text-[#0E1013] pt-[1px] pb-4 sm:pb-6"
    >
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="relative z-20 -mt-10 sm:-mt-14 lg:-mt-16 rounded-2xl bg-white border border-slate-200/90 px-4 py-4 sm:px-6 sm:py-5 shadow-[0_20px_50px_rgba(15,23,42,0.12)]">
          {/* ==================== MOTOZEE TYRE CHATBOT (COMPACT BAR) ==================== */}
          <div className="space-y-3">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendChatQuery(chatInput);
                }}
                className="flex items-center gap-1.5 rounded-full bg-white border border-slate-300/90 focus-within:border-slate-900 focus-within:ring-2 focus-within:ring-[#F5C400]/25 px-2 h-[48px] transition-all"
              >
                <Search className="w-4 h-4 text-slate-400 ml-2.5 shrink-0" strokeWidth={1.8} />
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Search car or tyre size (e.g. Creta, 225/45 R18)"
                  className="flex-1 min-w-0 bg-transparent px-2 text-[13px] sm:text-[13.5px] text-slate-900 placeholder:text-slate-400 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={startVoiceSearch}
                  aria-label="Voice search"
                  title={isListening ? 'Listening...' : 'Voice search'}
                  className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                    isListening
                      ? 'bg-[#F5C400] text-[#0A0B0D] animate-pulse'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  <Mic className="w-4 h-4" strokeWidth={1.8} />
                </button>
                {chatInput.trim().length > 0 && (
                  <button
                    type="submit"
                    aria-label="Search tyres"
                    className="w-9 h-9 rounded-full bg-[#0F172A] hover:bg-[#F5C400] text-white hover:text-[#0A0B0D] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                  >
                    <Search className="w-4 h-4" strokeWidth={2} />
                  </button>
                )}
              </form>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-center justify-center sm:justify-start gap-2.5 sm:gap-2">
                <span className="text-[10.5px] sm:text-[11px] font-semibold tracking-[0.12em] uppercase text-slate-400 sm:mr-1 text-center">
                  Quick Fitment
                </span>
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 w-full sm:w-auto sm:flex-1">
                  {QUICK_CATEGORIES.map((cat) => {
                    const CatIcon = cat.icon;
                    return (
                      <button
                        key={cat.label}
                        type="button"
                        onClick={() => sendChatQuery(cat.query)}
                        className="px-3.5 py-1.5 rounded-full bg-slate-50 hover:bg-[#0F172A] text-slate-700 hover:text-white border border-slate-200/90 hover:border-[#0F172A] text-xs font-semibold inline-flex items-center gap-1.5 transition-all cursor-pointer shadow-2xs"
                      >
                        <CatIcon className="w-3.5 h-3.5 text-[#F5B400]" strokeWidth={1.8} />
                        <span>{cat.label}</span>
                      </button>
                    );
                  })}
                  {messages.length > 0 && (
                    <div className="w-full flex justify-center sm:w-auto sm:ml-auto">
                      <button
                        type="button"
                        onClick={() => setChatExpanded(true)}
                        className="px-3.5 py-1.5 rounded-full bg-[#FFFBEB] border border-[#F5C400]/60 text-xs font-bold text-slate-900 inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Sparkles className="w-3 h-3 text-[#F5B400]" />
                        <span>Resume Chat ({messages.length})</span>
                      </button>
                    </div>
                  )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ==================== 91WHEELS-STYLE CHATBOT POPUP MODAL (PORTALED ABOVE HEADER) ==================== */}
      {chatExpanded &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Motozee Automotive Advisor"
            data-lenis-prevent
            className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6 bg-slate-950/55 backdrop-blur-sm overscroll-contain"
            onClick={() => setChatExpanded(false)}
          >
          <div
            className="w-full max-w-[720px] h-[85vh] max-h-[680px] rounded-2xl bg-white border border-slate-200 shadow-[0_28px_80px_rgba(15,23,42,0.28)] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-5 py-3.5 bg-slate-50/90 border-b border-slate-200/80 flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-slate-100 border border-slate-200/80 text-slate-500 flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4" strokeWidth={1.8} />
                </span>
                <div className="font-display text-[15px] font-bold text-slate-900 leading-tight">
                  Motozee Automotive Advisor
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setMessages([]);
                    setChatExpanded(false);
                  }}
                  aria-label="Reset conversation"
                  title="New chat"
                  className="w-8 h-8 rounded-full hover:bg-slate-200/70 text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setChatExpanded(false)}
                  aria-label="Close advisor chat"
                  className="w-8 h-8 rounded-full bg-slate-200/80 hover:bg-slate-300/80 text-slate-800 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Chat Thread */}
            <div
              ref={chatScrollRef}
              data-lenis-prevent
              className="flex-1 p-4 sm:p-6 space-y-4 overflow-y-auto overscroll-contain bg-white"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.sender === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[92%] sm:max-w-[82%] px-4 py-2.5 rounded-2xl text-[13.5px] leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-[#0F172A] text-white rounded-br-sm font-medium'
                        : 'bg-slate-50 border border-slate-200/80 text-slate-800 rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>

                  {msg.sender === 'bot' && (
                    <div className="mt-1.5 flex items-center gap-1 pl-1">
                      <button
                        type="button"
                        onClick={() =>
                          setFeedback((prev) => ({ ...prev, [msg.id]: 'up' }))
                        }
                        aria-label="Helpful"
                        className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                          feedback[msg.id] === 'up'
                            ? 'text-emerald-600 bg-emerald-50'
                            : 'text-slate-400 hover:text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <ThumbsUp className="w-3 h-3" strokeWidth={1.8} />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setFeedback((prev) => ({ ...prev, [msg.id]: 'down' }))
                        }
                        aria-label="Not helpful"
                        className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                          feedback[msg.id] === 'down'
                            ? 'text-rose-600 bg-rose-50'
                            : 'text-slate-400 hover:text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <ThumbsDown className="w-3 h-3" strokeWidth={1.8} />
                      </button>
                      <button
                        type="button"
                        onClick={() => speakText(msg.text)}
                        aria-label="Read aloud"
                        className="p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" strokeWidth={1.8} />
                      </button>
                    </div>
                  )}

                  {msg.cards && msg.cards.length > 0 && (
                    <div className="mt-2.5 w-full grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {msg.cards.map((card) => (
                        <div
                          key={`${card.brand}-${card.model}`}
                          className="rounded-2xl bg-white border border-slate-200/90 hover:border-[#F5C400] p-4 shadow-[0_2px_12px_rgba(15,23,42,0.04)] flex flex-col justify-between gap-3 transition-all"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="px-2.5 py-0.5 rounded-full bg-[#FFFBEB] border border-[#F5C400]/60 text-[10.5px] font-bold tracking-[0.08em] uppercase text-slate-900">
                                {card.brand}
                              </span>
                              <span className="text-[11.5px] font-semibold text-slate-500 tabular-nums">
                                {card.size}
                              </span>
                            </div>
                            <div className="font-display text-[16px] font-bold text-slate-900 mt-2">
                              {card.model}
                            </div>
                            <div className="flex flex-wrap gap-1.5 mt-2">
                              <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-[11px] font-medium text-slate-700 inline-flex items-center gap-1">
                                <Gauge className="w-3 h-3 text-[#F5B400]" strokeWidth={2} />
                                <span>{card.grip}</span>
                              </span>
                              <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-[11px] font-medium text-slate-700 inline-flex items-center gap-1">
                                <ShieldCheck className="w-3 h-3 text-[#F5B400]" strokeWidth={2} />
                                <span>{card.warranty}</span>
                              </span>
                            </div>
                          </div>

                          <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
                            <div>
                              <div className="font-display text-[15px] font-bold text-slate-900 tabular-nums">
                                {card.price}
                              </div>
                              <div className="text-[11px] font-semibold text-emerald-600 inline-flex items-center gap-1">
                                <CheckCircle2 className="w-3 h-3" strokeWidth={2.2} />
                                <span>Free Alignment</span>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                setChatExpanded(false);
                                if (onOpenBooking) {
                                  onOpenBooking();
                                } else {
                                  onNavigateRoute('/range/tyres');
                                }
                              }}
                              className="px-4 py-2 rounded-full bg-[#F5C400] hover:bg-[#E0B200] text-[#0A0B0D] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                            >
                              <Calendar className="w-3.5 h-3.5" strokeWidth={2} />
                              <span>Book Slot</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {msg.chips && msg.chips.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {msg.chips.map((chip) => (
                        <button
                          key={chip}
                          type="button"
                          onClick={() => sendChatQuery(chip)}
                          className="px-3 py-1 rounded-full bg-white hover:bg-[#FFFBEB] border border-slate-200 hover:border-[#F5C400] text-[11.5px] font-medium text-slate-800 transition-colors cursor-pointer"
                        >
                          {chip}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              {chatLoading && (
                <div className="flex items-start">
                  <div className="px-4 py-2.5 rounded-2xl rounded-bl-sm bg-slate-50 border border-slate-200/80 text-xs text-slate-500 inline-flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-[#F5B400] animate-pulse" />
                    <span>Motozee Advisor is checking OEM fitments...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Bottom Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendChatQuery(chatInput);
              }}
              className="p-3.5 sm:p-4 border-t border-slate-200/80 bg-slate-50 flex items-center gap-2 shrink-0"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask a question or enter car / tyre size..."
                className="flex-1 min-w-0 px-4 py-2.5 rounded-full bg-white border border-slate-200 text-xs sm:text-[13.5px] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-900"
              />
              <button
                type="button"
                onClick={startVoiceSearch}
                aria-label="Voice input"
                className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                  isListening
                    ? 'bg-[#F5C400] text-[#0A0B0D] animate-pulse'
                    : 'bg-white border border-slate-200 hover:bg-slate-100 text-slate-700'
                }`}
              >
                <Mic className="w-4 h-4" strokeWidth={1.8} />
              </button>
              <button
                type="submit"
                disabled={!chatInput.trim()}
                className="px-4 py-2.5 rounded-full bg-[#0F172A] disabled:bg-slate-300 hover:bg-[#F5C400] text-white hover:text-[#0A0B0D] text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
              >
                <span>Send</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>,
          document.body
        )}
    </section>
  );
};
