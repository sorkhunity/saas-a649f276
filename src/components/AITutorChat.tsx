import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, Mic, Volume2, Coffee, Film, CheckCircle2, RefreshCw, User, Smile } from 'lucide-react';
import { UserProfile } from '../types';

interface AITutorChatProps {
  user: UserProfile;
}

interface Message {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  persianTranslation?: string;
  timestamp: string;
}

export const AITutorChat: React.FC<AITutorChatProps> = ({ user = {} }) => {
  const [scenario, setScenario] = useState<'cafe' | 'movie' | 'school'>('cafe');
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'm1',
      sender: 'ai',
      text: "Hey Atousa! Welcome to our virtual Esfahan cafe! ☕ What would you like to order today, or shall we spill the tea about the new movie?",
      persian_meaning: "سلام آتوسا! به کافه مجازی اصفهان خوش اومدی! امروز چی میل داری سفارش بدی، یا درباره فیلم جدید گپ بزنیم؟",
      timestamp: 'الان'
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const scenarioPrompts = {
    cafe: {
      title: 'سفارش در کافه مدرن ☕',
      desc: 'تمرین سفارش دادن نوشیدنی و اصطلاحات دوستانه کافه‌گردی',
      initial: "Hey Atousa! Welcome to our virtual Esfahan cafe! ☕ What would you like to order today, or shall we spill the tea about the new movie?",
      persian: "سلام آتوسا! به کافه مجازی اصفهان خوش اومدی! امروز چی میل داری سفارش بدی، یا درباره فیلم جدید گپ بزنیم؟"
    },
    movie: {
      title: 'بحث درباره فیلم و سریال 🎬',
      desc: 'مکالمه درباره بازیگران، ژانرها و نظرات شخصی با اصطلاحات رایج',
      initial: "Hey there! Have you watched Dune 2 yet? Tell me what you thought about it—was it a piece of cake to follow?",
      persian: "سلام! فیلم Dune 2 رو دیدی؟ نظرت چی بود؟ آیا فهمیدنش مثل آب خوردن بود؟"
    },
    school: {
      title: 'مکالمه مدرسه و امتحان زبان 📚',
      desc: 'تمرین اصطلاحات Hit the books و آماده شدن برای امتحان بزرگ',
      initial: "Hey Atousa! Are you ready to hit the books for our upcoming English speaking test? Let's practice!",
      persian: "سلام آتوسا! آماده‌ای برای امتحان اسپیکینگ انگلیسی جدی درس بخونیم (Hit the books)؟ بیا تمرین کنیم!"
    }
  };

  const handleScenarioChange = (newScenario: 'cafe' | 'movie' | 'school') => {
    setScenario(newScenario);
    const s = scenarioPrompts[newScenario];
    setMessages([
      {
        id: Date.now().toString(),
        sender: 'ai',
        text: s.initial,
        persianTranslation: s.persian,
        timestamp: 'الان'
      }
    ]);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userText = inputMessage.trim();
    setInputMessage('');

    const newUserMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: userText,
      timestamp: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, newUserMsg]);
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      let aiReply = "That sounds awesome, Atousa! Keep practicing your English idioms like a pro.";
      let aiPersian = "این عالیه آتوسا! مثل یک حرفه‌ای به تمرین اصطلاحات انگلیسی ادامه بده.";

      if (userText.toLowerCase().includes('coffee') || userText.includes('قهوه') || scenario === 'cafe') {
        aiReply = "One caramel macchiato coming right up! While we wait at the cafe, let's bite the bullet and practice our English pronunciation.";
        aiPersian = "یک کارامل ماکیاتو الان آماده میشه! توی کافه دندان روی جگر بگذاریم (bite the bullet) و تلفظ انگلیسی رو تمرین کنیم.";
      } else if (scenario === 'movie') {
        aiReply = "Totally agree with you! The storyline was a piece of cake to understand, but the ending was so emotional.";
        aiPersian = "کاملاً باهات موافقم! داستانش مثل آب خوردن قابل فهم بود، اما پایانش خیلی احساسی بود.";
      } else {
        aiReply = "Great sentence structure! You're really improving your daily slang. Keep it up!";
        aiPersian = "ساختار جمله‌ات عالی بود! واقعاً داری اصطلاحات روزمره‌ات رو قوی‌تر میکنی. ادامه بده!";
      }

      const newAiMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: aiReply,
        persianTranslation: aiPersian,
        timestamp: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, newAiMsg]);
      setIsTyping(false);
    }, 1200);
  };

  const handleSimulateVoice = (msgId: string, text: string) => {
    setSpeakingId(msgId);
    // Simulate speech synthesis audio playback
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.9;
      utterance.onend = () => setSpeakingId(null);
      utterance.onerror = () => setSpeakingId(null);
      window.speechSynthesis.speak(utterance);
    } else {
      setTimeout(() => setSpeakingId(null), 2500);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="absolute -left-10 -bottom-10 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="space-y-2 text-center md:text-start z-10">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-bold text-violet-100">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            <span>Elli AI Tutor اختصاصی شما</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black">مکالمه صوتی و متنی هوشمند</h2>
          <p className="text-violet-100 text-xs sm:text-sm max-w-lg">
            موقعیت‌های واقعی کافه، سینما و مدرسه را با Elli تمرین کنید. تصحیح گرامر و بازخورد صوتی آنی!
          </p>
        </div>
        <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/20 z-10">
          <div className="h-12 w-12 rounded-full bg-gradient-to-tr from-amber-400 to-pink-500 flex items-center justify-center font-bold text-lg text-white shadow-md">
            🤖
          </div>
          <div>
            <div className="text-xs font-bold text-white">Elli AI Tutor</div>
            <div className="text-[10px] text-emerald-300 flex items-center gap-1 font-medium">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
              آنلاین و آماده گفتگو
            </div>
          </div>
        </div>
      </div>

      {/* Scenario Selector Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {(['cafe', 'movie', 'school'] as const).map(key => {
          const s = scenarioPrompts[key];
          const isActive = scenario === key;
          return (
            <button
              key={key}
              onClick={() => handleScenarioChange(key)}
              className={`p-4 rounded-2xl border text-start transition flex items-center gap-3.5 ${
                isActive
                  ? 'bg-violet-50 border-violet-500 shadow-md ring-2 ring-violet-500/20'
                  : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <div className={`h-10 w-10 rounded-xl flex items-center justify-center text-lg shrink-0 ${
                isActive ? 'bg-violet-600 text-white shadow-md' : 'bg-slate-100 text-slate-700'
              }`}>
                {key === 'cafe' && '☕'}
                {key === 'movie' && '🎬'}
                {key === 'school' && '📚'}
              </div>
              <div>
                <h4 className={`text-sm font-bold ${isActive ? 'text-violet-900' : 'text-slate-800'}`}>
                  {s.title}
                </h4>
                <p className="text-[11px] text-slate-500 line-clamp-1">{s.desc}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Chat Box Container */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden flex flex-col h-[520px]">
        {/* Chat Header */}
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-violet-600 text-white flex items-center justify-center font-bold text-sm">
              Elli
            </div>
            <div>
              <div className="text-xs font-bold text-slate-800">محیط تمرین: {scenarioPrompts[scenario].title}</div>
              <div className="text-[10px] text-slate-500">زبان‌آموز: {user.name} ({user.city})</div>
            </div>
          </div>
          <button
            onClick={() => handleScenarioChange(scenario)}
            className="text-xs text-slate-500 hover:text-violet-600 flex items-center gap-1.5 transition font-semibold"
            title="شروع مجدد گفتگو"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            شروع مجدد
          </button>
        </div>

        {/* Message List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/50">
          {messages.map(msg => {
            const isAi = msg.sender === 'ai';
            const isSpeaking = speakingId === msg.id;
            return (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-[85%] sm:max-w-[75%] ${
                  isAi ? 'me-auto' : 'ms-auto flex-row-reverse'
                }`}
              >
                <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                  isAi ? 'bg-violet-600 text-white shadow-md' : 'bg-pink-600 text-white shadow-md'
                }`}>
                  {isAi ? 'AI' : 'آتوسا'}
                </div>
                <div className={`space-y-1.5 ${isAi ? 'text-start' : 'text-end'}`}>
                  <div className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                    isAi
                      ? 'bg-white text-slate-800 border border-slate-100 rounded-ss-sm'
                      : 'bg-violet-600 text-white rounded-se-sm'
                  }`}>
                    <p className="font-medium font-sans text-left dir-ltr">{msg.text}</p>
                    {msg.persianTranslation && (
                      <p className={`text-xs mt-2 pt-2 border-t font-normal ${isAi ? 'border-slate-100 text-slate-500' : 'border-violet-500 text-violet-100'}`}>
                        ترجمه: {msg.persianTranslation}
                      </p>
                    )}
                  </div>
                  <div className={`flex items-center gap-2 text-[10px] text-slate-400 px-1 ${isAi ? 'justify-start' : 'justify-end'}`}>
                    <span>{msg.timestamp}</span>
                    {isAi && (
                      <button
                        onClick={() => handleSimulateVoice(msg.id, msg.text)}
                        className={`flex items-center gap-1 hover:text-violet-600 transition ${isSpeaking ? 'text-violet-600 font-bold' : ''}`}
                        title="پخش صوتی انگلیسی"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                        <span>{isSpeaking ? 'در حال پخش...' : 'تلفظ صوتی'}</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
          {isTyping && (
            <div className="flex gap-3 max-w-[75%] me-auto">
              <div className="h-8 w-8 rounded-full bg-violet-600 text-white flex items-center justify-center text-xs font-bold shrink-0">
                AI
              </div>
              <div className="p-4 rounded-2xl bg-white border border-slate-100 text-slate-400 text-xs flex items-center gap-1.5 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-violet-400 animate-bounce"></span>
                <span className="h-2 w-2 rounded-full bg-violet-400 animate-bounce delay-100"></span>
                <span className="h-2 w-2 rounded-full bg-violet-400 animate-bounce delay-200"></span>
                <span className="ms-1 font-medium">Elli در حال نوشتن پاسخ...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSendMessage} className="p-4 bg-white border-t border-slate-200 flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setInputMessage("Hello Elli, I'd like to order a cappuccino and spill the tea!");
            }}
            className="hidden sm:flex items-center gap-1.5 px-3 py-2 bg-violet-50 hover:bg-violet-100 text-violet-700 text-xs font-bold rounded-xl transition"
            title="افزودن نمونه جمله اصطلاح"
          >
            <Smile className="h-4 w-4" />
            پیشنهاد اصطلاح
          </button>
          
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder="پیام خود را به انگلیسی بنویسید (مثلاً: I want to practice my English...)"
            className="flex-1 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-violet-500 font-sans text-left"
          />

          <button
            type="submit"
            disabled={!inputMessage.trim()}
            className="h-11 px-6 rounded-2xl bg-violet-600 hover:bg-violet-700 disabled:opacity-50 text-white font-bold flex items-center gap-2 shadow-md transition shrink-0"
          >
            <span>ارسال</span>
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>

      {/* AI Tips Footer Card */}
      <div className="p-5 rounded-3xl bg-amber-50 border border-amber-200/80 flex items-start gap-4">
        <div className="h-10 w-10 rounded-2xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-md">
          💡
        </div>
        <div className="space-y-1">
          <h4 className="text-sm font-bold text-amber-900">نکته هوش مصنوعی FEE برای آتوسا</h4>
          <p className="text-xs text-amber-800 leading-relaxed">
            در مکالمه با هوش مصنوعی سعی کنید حتماً از اصطلاح روز (مثلاً <span className="font-bold underline">Spill the tea</span> یا <span className="font-bold underline">Hit the books</span>) استفاده کنید تا Elli امتیاز XP شما را افزایش دهد!
          </p>
        </div>
      </div>
    </div>
  );
};
