import React, { useState } from 'react';
import { UserProfile, Lesson, SubscriptionPlan, MentorSession } from './types';
import { INITIAL_USER, INITIAL_LESSONS, SUBSCRIPTION_PLANS } from './data/seed';
import { LessonPlayer } from './components/LessonPlayer';
import { 
  Flame, Award, BookOpen, MessageSquare, Sparkles, Calendar, Crown, 
  CheckCircle2, Volume2, ArrowLeft, Star, Heart, Coffee, Shield, Check, Clock, User, X
} from 'lucide-react';

export function App() {
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [lessons, setLessons] = useState<Lesson[]>(
    INITIAL_LESSONS.map((l, idx) => ({ ...l, id: `lesson_${idx + 1}` }))
  );
  const [activeTab, setActiveTab] = useState<'dashboard' | 'lessons' | 'ai_tutor' | 'pricing' | 'mentor'>('dashboard');
  const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null);
  
  // AI Tutor simulation state
  const [aiChatMessages, setAiChatMessages] = useState<Array<{ sender: 'ai' | 'user'; text: string; time: string }>>([
    { sender: 'ai', text: 'Hey Atousa! Welcome to Café Azadi in Isfahan. What are we ordering today, and what slang are we practicing?', time: '۱۴:۳۰' }
  ]);
  const [aiInput, setAiInput] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Pricing Modal state
  const [selectedPlanForCheckout, setSelectedPlanForCheckout] = useState<SubscriptionPlan | null>(null);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  // Mentor Booking state
  const [mentorSessions, setMentorSessions] = useState<MentorSession[]>([
    { id: 'm_1', user_id: 'user_atousa', mentor_name: 'استاد سارا راد (ارشد آموزش زبان)', session_date: '۱۴۰۳/۰۸/۲۵ - ساعت ۱۸:۰۰', status: 'upcoming', notes: 'بررسی اصطلاحات کافه و مکالمه فیلم' }
  ]);
  const [bookingDate, setBookingDate] = useState('');
  const [bookingNote, setBookingNote] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const handleCompleteLesson = (lessonId: string, xpEarned: number) => {
    setLessons(prev => prev.map(l => l.id === lessonId ? { ...l, completed: true } : l));
    setUser(prev => ({
      ...prev,
      xp: prev.xp + xpEarned,
      streak_days: prev.streak_days + 1
    }));
  };

  const handleSendAiMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiInput.trim()) return;

    const userMsg = aiInput;
    setAiInput('');
    setAiChatMessages(prev => [...prev, { sender: 'user', text: userMsg, time: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }) }]);
    setIsAiLoading(true);

    setTimeout(() => {
      let reply = `That sounds awesome, Atousa! Remember to use expressions like "Spill the tea" when chatting with your friends at the cafe. Keep up the great practice! ✨`;
      if (userMsg.includes('سلام') || userMsg.includes('hi')) {
        reply = `Hi Atousa! Ready to practice English slangs today? Let's order a latte and talk about your favorite movies!`;
      } else if (userMsg.includes('cafe') || userMsg.includes('کافه')) {
        reply = `Ah, Isfahan cafes are the best! Let's say: "Let's grab a table and catch up." What do you think?`;
      }
      setAiChatMessages(prev => [...prev, { sender: 'ai', text: reply, time: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }) }]);
      setIsAiLoading(false);
    }, 1000);
  };

  const handleBookMentor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingDate) return;
    const newSession: MentorSession = {
      id: `m_${Date.now()}`,
      user_id: 'user_atousa',
      mentor_name: 'استاد سارا راد (ارشد آموزش زبان)',
      session_date: bookingDate,
      status: 'upcoming',
      notes: bookingNote || 'جلسه مشاوره و رفع اشکال ماهانه'
    };
    setMentorSessions(prev => [newSession, ...prev]);
    setBookingSuccess(true);
    setBookingDate('');
    setBookingNote('');
    setTimeout(() => setBookingSuccess(false), 4000);
  };

  const completedCount = lessons.filter(l => l.completed).length;

  return (
    <div className="min-h-dvh bg-slate-50 text-slate-900 font-sans flex flex-col selection:bg-violet-500 selection:text-white" dir="rtl">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div 
              onClick={() => { setActiveTab('dashboard'); setCurrentLesson(null); }}
              className="cursor-pointer flex items-center gap-3 group"
            >
              <div className="h-11 w-11 rounded-2xl bg-gradient-to-tr from-violet-600 to-pink-500 flex items-center justify-center text-white font-black shadow-lg shadow-violet-500/30 group-hover:scale-105 transition">
                F
              </div>
              <div>
                <h1 className="text-xl font-black bg-gradient-to-r from-violet-700 to-pink-600 bg-clip-text text-transparent">
                  FEE - Fast Easy English
                </h1>
                <p className="text-xs text-slate-500">یادگیری اصطلاحات روزمره با هوش مصنوعی</p>
              </div>
            </div>

            <nav className="hidden md:flex items-center gap-1 ms-8 bg-slate-100 p-1.5 rounded-2xl">
              <button
                onClick={() => { setActiveTab('dashboard'); setCurrentLesson(null); }}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition ${activeTab === 'dashboard' && !currentLesson ? 'bg-white text-violet-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
              >
                داشبورد
              </button>
              <button
                onClick={() => { setActiveTab('lessons'); setCurrentLesson(null); }}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition ${activeTab === 'lessons' || currentLesson ? 'bg-white text-violet-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
              >
                دروس اصطلاحات
              </button>
              <button
                onClick={() => { setActiveTab('ai_tutor'); setCurrentLesson(null); }}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition flex items-center gap-1.5 ${activeTab === 'ai_tutor' ? 'bg-white text-violet-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
              >
                <Sparkles className="h-4 w-4 text-violet-500" />
                <span>مربی هوش مصنوعی Elli</span>
              </button>
              <button
                onClick={() => { setActiveTab('pricing'); setCurrentLesson(null); }}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition ${activeTab === 'pricing' ? 'bg-white text-violet-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
              >
                پکیج‌ها و اشتراک
              </button>
              <button
                onClick={() => { setActiveTab('mentor'); setCurrentLesson(null); }}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition ${activeTab === 'mentor' ? 'bg-white text-violet-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
              >
                جلسه با منتور GOLD
              </button>
            </nav>
          </div>

          {/* User Gamification Stats & Profile */}
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="flex items-center gap-2 bg-amber-50 border border-amber-200/60 px-3.5 py-2 rounded-2xl shadow-sm">
              <Flame className="h-5 w-5 text-amber-600 animate-pulse" />
              <div>
                <div className="text-[10px] text-amber-700 font-bold leading-none">مداومت روزانه</div>
                <div className="text-sm font-black text-amber-900">{user.streak_days} روز</div>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-2 bg-violet-50 border border-violet-200/60 px-3.5 py-2 rounded-2xl shadow-sm">
              <Award className="h-5 w-5 text-violet-600" />
              <div>
                <div className="text-[10px] text-violet-700 font-bold leading-none">امتیاز XP</div>
                <div className="text-sm font-black text-violet-900">{user.xp} XP</div>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-slate-100 p-1.5 ps-3 rounded-2xl border border-slate-200/60">
              <div className="text-right hidden sm:block">
                <div className="text-xs font-bold text-slate-900">{user.name}</div>
                <div className="text-[10px] text-slate-500">پکیج {user.current_tier.toUpperCase()} 🥈</div>
              </div>
              <img
                src={user.avatar}
                alt={user.name}
                className="h-9 w-9 rounded-xl object-cover border-2 border-white shadow"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Subheader Navigation */}
      <div className="md:hidden bg-white border-b border-slate-100 flex overflow-x-auto px-4 py-2 gap-2 shrink-0">
        <button
          onClick={() => { setActiveTab('dashboard'); setCurrentLesson(null); }}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 ${activeTab === 'dashboard' && !currentLesson ? 'bg-violet-600 text-white' : 'bg-slate-100 text-slate-600'}`}
        >
          داشبورد
        </button>
        <button
          onClick={() => { setActiveTab('lessons'); setCurrentLesson(null); }}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 ${activeTab === 'lessons' || currentLesson ? 'bg-violet-600 text-white' : 'bg-slate-100 text-slate-600'}`}
        >
          درس‌ها
        </button>
        <button
          onClick={() => { setActiveTab('ai_tutor'); setCurrentLesson(null); }}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 ${activeTab === 'ai_tutor' ? 'bg-violet-600 text-white' : 'bg-slate-100 text-slate-600'}`}
        >
          Elli AI
        </button>
        <button
          onClick={() => { setActiveTab('pricing'); setCurrentLesson(null); }}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 ${activeTab === 'pricing' ? 'bg-violet-600 text-white' : 'bg-slate-100 text-slate-600'}`}
        >
          پکیج‌ها
        </button>
        <button
          onClick={() => { setActiveTab('mentor'); setCurrentLesson(null); }}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 ${activeTab === 'mentor' ? 'bg-violet-600 text-white' : 'bg-slate-100 text-slate-600'}`}
        >
          منتور
        </button>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentLesson ? (
          <LessonPlayer
            lesson={currentLesson}
            onComplete={handleCompleteLesson}
            onBack={() => setCurrentLesson(null)}
          />
        ) : (
          <>
            {activeTab === 'dashboard' && (
              <div className="space-y-8 animate-fadeIn">
                {/* Hero Banner for Atousa */}
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-violet-900 via-violet-800 to-indigo-900 text-white p-6 sm:p-10 shadow-2xl">
                  <div className="absolute -left-10 -bottom-10 opacity-20 pointer-events-none">
                    <img
                      src="/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg"
                      alt="Workplace"
                      className="w-96 h-96 object-cover rounded-full"
                    />
                  </div>
                  <div className="relative z-10 max-w-2xl space-y-4">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-700/60 border border-violet-500/40 text-violet-200 text-xs font-bold backdrop-blur-sm">
                      <Sparkles className="h-3.5 w-3.5 text-pink-400" />
                      <span>برنامه روزانه آتوسا در اصفهان • روز ۱۲ ام</span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-black leading-tight">
                      سلام آتوسا! آماده یادگیری اصطلاح جدید امروز هستی؟ ☕
                    </h2>
                    <p className="text-violet-200 text-sm sm:text-base leading-relaxed">
                      فقط ۵ دقیقه در روز کافیه تا مثل یک حرفه‌ای اصطلاحات واقعی انگلیسی رو یاد بگیری و توی کافه با دوستات با اعتماد به نفس صحبت کنی.
                    </p>
                    <div className="pt-2 flex flex-wrap gap-3">
                      <button
                        onClick={() => setCurrentLesson(lessons[completedCount < lessons.length ? completedCount : 0])}
                        className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold hover:opacity-95 shadow-lg shadow-pink-500/30 transition transform hover:-translate-y-0.5"
                      >
                        <BookOpen className="h-5 w-5" />
                        <span>شروع درس امروز ({lessons[completedCount < lessons.length ? completedCount : 0]?.idiom})</span>
                      </button>
                      <button
                        onClick={() => setActiveTab('ai_tutor')}
                        className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold backdrop-blur-sm transition"
                      >
                        <MessageSquare className="h-5 w-5 text-violet-300" />
                        <span>تمرین صوتی با Elli AI</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* KPI Metrics Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm flex items-center gap-4">
                    <div className="h-12 w-12 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
                      <Flame className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 font-medium">مداومت (Streak)</div>
                      <div className="text-xl font-black text-slate-900">{user.streak_days} روز متوالی</div>
                    </div>
                  </div>

                  <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm flex items-center gap-4">
                    <div className="h-12 w-12 rounded-2xl bg-violet-100 text-violet-600 flex items-center justify-center shrink-0">
                      <Award className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 font-medium">امتیاز کل</div>
                      <div className="text-xl font-black text-slate-900">{user.xp} XP</div>
                    </div>
                  </div>

                  <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm flex items-center gap-4">
                    <div className="h-12 w-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 font-medium">دروس تکمیل‌شده</div>
                      <div className="text-xl font-black text-slate-900">{completedCount} از {lessons.length}</div>
                    </div>
                  </div>

                  <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm flex items-center gap-4">
                    <div className="h-12 w-12 rounded-2xl bg-pink-100 text-pink-600 flex items-center justify-center shrink-0">
                      <Crown className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 font-medium">پکیج فعال</div>
                      <div className="text-xl font-black text-slate-900 capitalize">Silver 🥈</div>
                    </div>
                  </div>
                </div>

                {/* Learning Journey Path & Today's Idiom */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Duolingo style lessons list */}
                  <div className="lg:col-span-2 bg-white rounded-3xl p-6 md:p-8 border border-slate-100 shadow-sm space-y-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-xl font-extrabold text-slate-900">مسیر یادگیری اصطلاحات FEE</h3>
                        <p className="text-slate-500 text-sm">روزی یک اصطلاح کاربردی برای کافه، فیلم و مدرسه</p>
                      </div>
                      <button
                        onClick={() => setActiveTab('lessons')}
                        className="text-sm font-bold text-violet-600 hover:text-violet-700 flex items-center gap-1"
                      >
                        <span>مشاهده همه</span>
                        <ArrowLeft className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="space-y-4">
                      {lessons.map((lesson) => (
                        <div
                          key={lesson.id}
                          onClick={() => setCurrentLesson(lesson)}
                          className={`p-5 rounded-2xl border transition cursor-pointer flex items-center justify-between ${
                            lesson.completed
                              ? 'bg-emerald-50/50 border-emerald-200 hover:bg-emerald-50'
                              : 'bg-white border-slate-200 hover:border-violet-300 hover:shadow-md'
                          }`}
                        >
                          <div className="flex items-center gap-4">
                            <div className={`h-12 w-12 rounded-2xl flex items-center justify-center font-black text-lg ${
                              lesson.completed ? 'bg-emerald-600 text-white shadow-emerald-500/30 shadow-md' : 'bg-violet-100 text-violet-700'
                            }`}>
                              {lesson.completed ? <CheckCircle2 className="h-6 w-6" /> : lesson.day_index}
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-bold text-violet-600 bg-violet-50 px-2.5 py-0.5 rounded-full">
                                  روز {lesson.day_index}
                                </span>
                                <span className="text-xs text-slate-400">• {lesson.category}</span>
                              </div>
                              <h4 className="text-lg font-bold text-slate-900 mt-0.5">{lesson.title}</h4>
                              <p className="text-xs text-slate-600 line-clamp-1">{lesson.persian_meaning}</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className={`text-xs font-bold px-3 py-1.5 rounded-xl ${
                              lesson.completed ? 'bg-emerald-100 text-emerald-800' : 'bg-violet-600 text-white shadow-sm'
                            }`}>
                              {lesson.completed ? 'تکمیل‌شده' : 'شروع درس'}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Sidebar Widget: Elli AI Tutor quick card */}
                  <div className="space-y-6">
                    <div className="bg-gradient-to-br from-violet-900 to-indigo-900 text-white rounded-3xl p-6 shadow-xl space-y-4 relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-32 h-32 bg-pink-500/10 rounded-full blur-2xl"></div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-pink-300 bg-pink-500/20 px-3 py-1 rounded-full border border-pink-500/30">
                          هوش مصنوعی تخصصی
                        </span>
                        <Sparkles className="h-5 w-5 text-pink-400" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-xl font-bold">دستیار صوتی Elli</h3>
                        <p className="text-violet-200 text-xs leading-relaxed">
                          با Elli در کافه شبیه‌سازی کنید، اصطلاحات رو تمرین کنید و اشکالات گرامری‌تون رو فوراً اصلاح کنید.
                        </p>
                      </div>
                      <button
                        onClick={() => setActiveTab('ai_tutor')}
                        className="w-full py-3 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold hover:opacity-95 shadow-lg transition text-center block"
                      >
                        شروع چت با Elli ☕
                      </button>
                    </div>

                    <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4">
                      <h3 className="text-lg font-bold text-slate-900">پشتیبانی و منتورشیپ ماهانه</h3>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        اگر پکیج طلایی (Gold) دارید، می‌توانید جلسه اختصاصی ماهانه خود را با استاد رزرو کنید.
                      </p>
                      <button
                        onClick={() => setActiveTab('mentor')}
                        className="w-full py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold transition text-center block text-sm"
                      >
                        رزرو جلسه با منتور 🥇
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'lessons' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-100 shadow-sm space-y-6">
                  <div>
                    <h2 className="text-2xl font-black text-slate-900">کتابخانه کامل اصطلاحات روزمره FEE</h2>
                    <p className="text-slate-500 text-sm">تمام روزهای دوره برای تمرین و یادگیری در دسترس شماست.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {lessons.map(lesson => (
                      <div
                        key={lesson.id}
                        onClick={() => setCurrentLesson(lesson)}
                        className="p-5 rounded-2xl border border-slate-200 hover:border-violet-400 hover:shadow-md transition cursor-pointer bg-white flex flex-col justify-between space-y-4"
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <span className="text-xs font-bold text-violet-600 bg-violet-50 px-2.5 py-0.5 rounded-full">
                              روز {lesson.day_index} • {lesson.category}
                            </span>
                            <h3 className="text-lg font-bold text-slate-900 mt-2">{lesson.title}</h3>
                            <p className="text-xs text-slate-600 mt-1">{lesson.persian_meaning}</p>
                          </div>
                          {lesson.completed ? (
                            <span className="h-8 w-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold">
                              ✓
                            </span>
                          ) : (
                            <span className="h-8 w-8 rounded-full bg-violet-100 text-violet-700 flex items-center justify-center text-xs font-bold">
                              آماده
                            </span>
                          )}
                        </div>

                        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                          <span>مثال: "{lesson.example.slice(0, 35)}..."</span>
                          <span className="font-bold text-violet-600">شروع یادگیری ←</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'ai_tutor' && (
              <div className="space-y-6 animate-fadeIn max-w-4xl mx-auto">
                <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden flex flex-col h-[650px]">
                  {/* Chat Header */}
                  <div className="p-5 bg-gradient-to-r from-violet-900 to-indigo-900 text-white flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-pink-500 to-rose-500 flex items-center justify-center font-black text-white shadow-md">
                          Elli
                        </div>
                        <div className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-emerald-500 border-2 border-violet-900"></div>
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">Elli AI Tutor</h3>
                        <p className="text-xs text-violet-200">شبیه‌ساز مکالمه کافه و فیلم (فعال ۲۴ ساعته)</p>
                      </div>
                    </div>
                    <div className="bg-violet-800/80 px-3.5 py-1.5 rounded-xl text-xs font-semibold text-violet-200 border border-violet-700">
                      پکیج Silver / Gold
                    </div>
                  </div>

                  {/* Messages Area */}
                  <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50">
                    {aiChatMessages.map((msg, idx) => (
                      <div
                        key={idx}
                        className={`flex items-start gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
                      >
                        <div className={`h-9 w-9 rounded-2xl flex items-center justify-center font-bold text-xs shrink-0 shadow-sm ${
                          msg.sender === 'user' ? 'bg-violet-600 text-white' : 'bg-pink-500 text-white'
                        }`}>
                          {msg.sender === 'user' ? 'آتوسا' : 'Elli'}
                        </div>
                        <div className={`max-w-md p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                          msg.sender === 'user' 
                            ? 'bg-violet-600 text-white rounded-tr-none' 
                            : 'bg-white text-slate-800 border border-slate-100 rounded-tl-none'
                        }`}>
                          <p>{msg.text}</p>
                          <span className={`block text-[10px] mt-1 text-right ${msg.sender === 'user' ? 'text-violet-200' : 'text-slate-400'}`}>
                            {msg.time}
                          </span>
                        </div>
                      </div>
                    ))}
                    {isAiLoading && (
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-2xl bg-pink-500 text-white flex items-center justify-center font-bold text-xs">
                          Elli
                        </div>
                        <div className="bg-white p-4 rounded-2xl rounded-tl-none border border-slate-100 shadow-sm flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-violet-600 animate-bounce"></span>
                          <span className="h-2 w-2 rounded-full bg-violet-600 animate-bounce [animation-delay:0.2s]"></span>
                          <span className="h-2 w-2 rounded-full bg-violet-600 animate-bounce [animation-delay:0.4s]"></span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Chat Input */}
                  <form onSubmit={handleSendAiMessage} className="p-4 bg-white border-t border-slate-100 flex items-center gap-3">
                    <input
                      type="text"
                      value={aiInput}
                      onChange={(e) => setAiInput(e.target.value)}
                      placeholder="پیام خود را به انگلیسی یا فارسی بنویسید (مثلاً: Hi Elli, let's talk about the cafe)..."
                      className="flex-1 bg-slate-100 border border-slate-200 rounded-2xl px-4 py-3.5 text-sm text-slate-900 focus:outline-none focus:border-violet-500 transition"
                    />
                    <button
                      type="submit"
                      disabled={isAiLoading || !aiInput.trim()}
                      className="px-6 py-3.5 rounded-2xl bg-violet-600 text-white font-bold hover:bg-violet-700 transition shadow-md disabled:opacity-50"
                    >
                      ارسال
                    </button>
                  </form>
                </div>
              </div>
            )}

            {activeTab === 'pricing' && (
              <div className="space-y-8 animate-fadeIn max-w-5xl mx-auto">
                <div className="text-center space-y-3">
                  <span className="text-xs font-bold text-violet-600 bg-violet-100 px-3.5 py-1.5 rounded-full">
                    پکیج‌های اشتراک FEE
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-black text-slate-900">
                    مناسب‌ترین پکیج را برای خود انتخاب کنید
                  </h2>
                  <p className="text-slate-600 text-sm max-w-xl mx-auto">
                    از یادگیری مستقل تا مربی هوش مصنوعی و منتور اختصاصی؛ با قیمت‌های شفاف و اشتراک یک‌ماهه.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
                  {SUBSCRIPTION_PLANS.map(plan => (
                    <div
                      key={plan.id}
                      className={`relative bg-white rounded-3xl p-8 border shadow-sm flex flex-col justify-between transition transform hover:-translate-y-1 ${
                        plan.popular ? 'border-violet-500 ring-2 ring-violet-500/20 shadow-xl' : 'border-slate-200'
                      }`}
                    >
                      {plan.popular && (
                        <div className="absolute -top-4 right-1/2 translate-x-1/2 bg-gradient-to-r from-violet-600 to-pink-500 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-md">
                          پیشنهاد ویژه آتوسا ⭐
                        </div>
                      )}

                      <div className="space-y-6">
                        <div className="space-y-2 text-center">
                          <span className="text-xs font-bold text-violet-600 bg-violet-50 px-3 py-1 rounded-full">
                            {plan.badge}
                          </span>
                          <h3 className="text-2xl font-black text-slate-900 pt-2">{plan.display_name}</h3>
                          <p className="text-xs text-slate-500 italic">{plan.tagline}</p>
                          <p className="text-xs text-slate-600 pt-1">{plan.description}</p>
                        </div>

                        <div className="text-center py-4 bg-slate-50 rounded-2xl border border-slate-100">
                          <div className="text-2xl sm:text-3xl font-black text-slate-900">
                            {(plan.price_tomans ?? 0).toLocaleString('fa-IR')} <span className="text-xs font-medium text-slate-500">تومان / ماه</span>
                          </div>
                        </div>

                        <ul className="space-y-3 text-sm text-slate-700">
                          {plan.features.map((feat, idx) => (
                            <li key={idx} className="flex items-start gap-2.5">
                              <Check className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                              <span className="text-xs sm:text-sm">{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-8">
                        <button
                          onClick={() => setSelectedPlanForCheckout(plan)}
                          className={`w-full py-3.5 rounded-2xl font-bold transition shadow-md ${
                            plan.popular
                              ? 'bg-gradient-to-r from-violet-600 to-pink-500 text-white hover:opacity-95'
                              : 'bg-slate-900 text-white hover:bg-slate-800'
                          }`}
                        >
                          انتخاب پکیج {plan.display_name}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'mentor' && (
              <div className="space-y-8 animate-fadeIn max-w-4xl mx-auto">
                <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-100 shadow-xl space-y-6">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <div>
                      <span className="text-xs font-bold text-amber-700 bg-amber-100 px-3.5 py-1.5 rounded-full">
                        پکیج طلایی (GOLD VIP)
                      </span>
                      <h2 className="text-2xl font-black text-slate-900 mt-2">رزرو جلسه اختصاصی با منتور زبان</h2>
                      <p className="text-slate-500 text-sm">ارزیابی پیشرفت هفتگی، رفع اشکال تلفظ و برنامه‌ریزی شخصی</p>
                    </div>
                    <Crown className="h-10 w-10 text-amber-500 hidden sm:block" />
                  </div>

                  {bookingSuccess && (
                    <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-bold flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                      <span>جلسه مشاوره و منتورینگ شما با موفقیت رزرو شد! استاد در تاریخ مقرر در اصفهان / آنلاین منتظر شماست.</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <form onSubmit={handleBookMentor} className="space-y-4">
                      <h3 className="text-lg font-bold text-slate-900">ثبت درخواست جلسه جدید</h3>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-700">انتخاب تاریخ و ساعت جلسه</label>
                        <input
                          type="text"
                          required
                          value={bookingDate}
                          onChange={(e) => setBookingDate(e.target.value)}
                          placeholder="مثلاً: ۱۴۰۳/۰۸/۲۸ - ساعت ۱۷:۰۰ عصر"
                          className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-violet-500"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-700">توضیحات و نکات مورد نظر برای منتور</label>
                        <textarea
                          rows={3}
                          value={bookingNote}
                          onChange={(e) => setBookingNote(e.target.value)}
                          placeholder="مثلاً: میخواهم روی اصطلاحات کافه و مکالمه فیلم بیشتر تمرین کنیم..."
                          className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm focus:outline-none focus:border-violet-500"
                        ></textarea>
                      </div>

                      <button
                        type="submit"
                        className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 text-white font-bold hover:opacity-95 shadow-lg shadow-amber-500/20 transition"
                      >
                        رزرو نهایی جلسه منتورشیپ 🥇
                      </button>
                    </form>

                    <div className="space-y-4">
                      <h3 className="text-lg font-bold text-slate-900">جلسات رزرو شده شما</h3>
                      <div className="space-y-3">
                        {mentorSessions.map(session => (
                          <div key={session.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold text-violet-700 bg-violet-100 px-2.5 py-0.5 rounded-full">
                                {session.mentor_name}
                              </span>
                              <span className="text-xs text-emerald-700 font-semibold bg-emerald-100 px-2.5 py-0.5 rounded-full">
                                رزرو شده
                              </span>
                            </div>
                            <div className="text-sm font-bold text-slate-800 flex items-center gap-2 pt-1">
                              <Calendar className="h-4 w-4 text-slate-500" />
                              <span>{session.session_date}</span>
                            </div>
                            {session.notes && (
                              <p className="text-xs text-slate-600 italic">موضوع: {session.notes}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </main>

      {/* Checkout Modal */}
      {selectedPlanForCheckout && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-6 shadow-2xl animate-scaleUp">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-xl font-black text-slate-900">تکمیل خرید اشتراک {selectedPlanForCheckout.display_name}</h3>
              <button
                onClick={() => { setSelectedPlanForCheckout(null); setCheckoutSuccess(false); }}
                className="h-8 w-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {checkoutSuccess ? (
              <div className="text-center space-y-4 py-4">
                <div className="h-16 w-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-2xl shadow-inner">
                  ✓
                </div>
                <h4 className="text-xl font-bold text-slate-900">پرداخت با موفقیت انجام شد!</h4>
                <p className="text-xs text-slate-600">اشتراک شما فعال شد و به تمام امکانات این پکیج دسترسی دارید.</p>
                <button
                  onClick={() => {
                    setUser(prev => ({ ...prev, current_tier: selectedPlanForCheckout.tier_name }));
                    setSelectedPlanForCheckout(null);
                    setCheckoutSuccess(false);
                  }}
                  className="w-full py-3 rounded-2xl bg-violet-600 text-white font-bold hover:bg-violet-700 transition"
                >
                  بازگشت به داشبورد
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-violet-50 border border-violet-100 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">پکیج انتخابی:</span>
                    <span className="font-bold text-violet-900">{selectedPlanForCheckout.display_name}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">مدت اعتبار:</span>
                    <span className="font-bold text-slate-900">اشتراک یک‌ماهه</span>
                  </div>
                  <div className="flex justify-between text-base font-black pt-2 border-t border-violet-200">
                    <span className="text-slate-900">مبلغ قابل پرداخت:</span>
                    <span className="text-violet-700">{(selectedPlanForCheckout.price_tomans ?? 0).toLocaleString('fa-IR')} تومان</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700">شماره کارت بانکی (شبیه‌ساز درگاه پرداخت)</label>
                  <input
                    type="text"
                    defaultValue="۶۰۳۷ ۹974 ۱۲۳۴ ۵۶۷۸"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm text-center font-mono font-bold text-slate-800"
                  />
                </div>

                <button
                  onClick={() => setCheckoutSuccess(true)}
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-violet-600 to-pink-500 text-white font-bold hover:opacity-95 shadow-lg transition"
                >
                  پرداخت امن و فعال‌سازی اشتراک 💳
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-right text-xs text-slate-500">
          <div>
            © ۱۴۰۳ - پلتفرم FEE (Fast Easy English). طراحی شده برای آتوسا و نوجوانان علاقه‌مند به زبان در اصفهان.
          </div>
          <div className="flex items-center gap-4">
            <span className="hover:text-violet-600 cursor-pointer">قوانین و مقررات</span>
            <span className="hover:text-violet-600 cursor-pointer">پشتیبانی تلگرام</span>
            <span className="hover:text-violet-600 cursor-pointer">درباره Elli AI</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
export default App;
