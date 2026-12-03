import React, { useState, useEffect } from 'react';
import { UserProfile, Lesson, MentorSession } from './types';
import { INITIAL_LESSONS, SUBSCRIPTION_PLANS, INITIAL_USER } from './data/seed';
import { LessonPlayer } from './components/LessonPlayer';
import { 
  Sparkles, BookOpen, MessageSquare, Award, Flame, Zap, 
  Crown, CheckCircle2, ChevronLeft, Send, Mic, Headphones, 
  Calendar, User, X, Search, Star, ShieldCheck, HelpCircle, 
  ArrowRight, Menu, RefreshCw, Check
} from 'lucide-react';

export function App() {
  const [profile, setProfile] = useState<UserProfile>(INITIAL_USER);
  const [lessons, setLessons] = useState<Lesson[]>(
    INITIAL_LESSONS.map((l, i) => ({ ...l, id: `lesson_${i + 1}` }))
  );
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [currentTab, setCurrentTab] = useState<'dashboard' | 'lessons' | 'ai' | 'pricing' | 'mentor'>('dashboard');
  
  // AI Tutor chat state
  const [chatMessages, setChatMessages] = useState<{ role: 'user' | 'assistant'; text: string }[]>([
    { role: 'assistant', text: 'سلام آتوسا! من Elli AI هستم، دستیار هوشمند زبان شما. امروز چه اصطلاحی رو دوست داری با هم تمرین کنیم؟ Spill the tea یا یه چیز دیگه؟ ☕' }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isAiThinking, setIsAiThinking] = useState(false);

  // Mentor booking modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMentor, setSelectedMentor] = useState('سارا مرادی (ارشد آموزش زبان)');
  const [sessionDate, setSessionDate] = useState('۱۴۰۳/۱۲/۱۵');
  const [sessionNotes, setSessionNotes] = useState('');
  const [bookedSessions, setBookedSessions] = useState<MentorSession[]>([]);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // Mobile drawer state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // URL hash sync
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/', '');
      if (hash.startsWith('lesson/')) {
        const id = hash.split('/')[1];
        setActiveLessonId(id);
        setCurrentTab('lessons');
      } else if (['dashboard', 'lessons', 'ai', 'pricing', 'mentor'].includes(hash)) {
        setCurrentTab(hash as any);
        if (hash !== 'lessons') setActiveLessonId(null);
      }
    };
    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (tab: string, lessonId?: string) => {
    if (lessonId) {
      window.location.hash = `#/lesson/${lessonId}`;
      setActiveLessonId(lessonId);
      setCurrentTab('lessons');
    } else {
      window.location.hash = `#/${tab}`;
      setCurrentTab(tab as any);
      setActiveLessonId(null);
    }
    setMobileMenuOpen(false);
  };

  // Keyboard Escape listener for modal & mobile menu
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsModalOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLessonsComplete = (lessonId: string, xpEarned: number) => {
    setLessons(prev => prev.map(l => l.id === lessonId ? { ...l, completed: true } : l));
    setProfile(prev => ({
      ...prev,
      xp: prev.xp + xpEarned,
      streak_days: prev.streak_days + 1
    }));
  };

  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || isAiThinking) return;
    const userMsg = chatInput.trim();
    setChatMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setChatInput('');
    setIsAiThinking(true);

    try {
      const reply = await window.ai.generate(`You are Elli AI, a friendly English tutor for Persian speakers. The user said: "${userMsg}". Respond in warm Persian mixed with natural English idioms/examples, encouraging their English learning.`);
      setChatMessages(prev => [...prev, { role: 'assistant', text: reply || 'عالی بود! بیایید این اصطلاح رو توی یک جمله واقعی تمرین کنیم. ✨' }]);
    } catch {
      setChatMessages(prev => [...prev, { role: 'assistant', text: 'آفرین! جمله‌ات عالی بود. بیا این اصطلاح رو بیشتر تمرین کنیم 🌟' }]);
    } finally {
      setIsAiThinking(false);
    }
  };

  const handleBookSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sessionNotes.trim()) return;
    const newSession: MentorSession = {
      id: `session_${Date.now()}`,
      user_id: 'user_atousa',
      mentor_name: selectedMentor,
      session_date: sessionDate,
      status: 'upcoming',
      notes: sessionNotes.trim()
    };
    setBookedSessions(prev => [newSession, ...prev]);
    setBookingSuccess(true);
    setTimeout(() => {
      setBookingSuccess(false);
      setIsModalOpen(false);
      setSessionNotes('');
    }, 1800);
  };

  const currentLesson = lessons.find(l => l.id === activeLessonId);

  return (
    <div className="min-h-dvh bg-slate-50 text-slate-900 font-sans selection:bg-violet-500 selection:text-white pb-20" dir="rtl">
      {/* Top Notification / Promo bar */}
      <div className="bg-gradient-to-r from-violet-600 via-indigo-600 to-pink-600 text-white text-xs py-2 px-4 text-center font-bold tracking-wide flex items-center justify-center gap-2">
        <Sparkles className="h-4 w-4 text-amber-300 animate-pulse" />
        <span>پکیج طلایی با تخفیف ویژه زمستانه فعال شد! از هوش مصنوعی و منتور اختصاصی غافل نشوید.</span>
      </div>

      {/* Main Navbar */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <button 
              onClick={() => navigateTo('dashboard')}
              className="flex items-center gap-3 text-start group focus:outline-none focus:ring-2 focus:ring-violet-500 rounded-xl p-1"
            >
              <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-violet-600 to-pink-500 flex items-center justify-center text-white font-black text-xl shadow-md shadow-violet-500/20 group-hover:scale-105 transition">
                فـی
              </div>
              <div>
                <div className="text-lg font-black text-slate-900 tracking-tight flex items-center gap-1.5">
                  Fee English <span className="text-xs font-extrabold text-violet-700 bg-violet-100 px-2 py-0.5 rounded-full">ELLI AI</span>
                </div>
                <p className="text-xs font-semibold text-slate-600">آکادمی هوشمند مکالمه و اصطلاحات</p>
              </div>
            </button>

            {/* Desktop Nav Links */}
            <nav className="hidden md:flex items-center gap-1.5 ms-6">
              {[
                { id: 'dashboard', label: 'داشبورد', icon: BookOpen },
                { id: 'lessons', label: 'درس‌های روزانه', icon: Sparkles },
                { id: 'ai', label: 'دستیار Elli AI', icon: MessageSquare },
                { id: 'mentor', label: 'جلسات منتورینگ', icon: Calendar },
                { id: 'pricing', label: 'تعرفه‌ها و اشتراک', icon: Crown },
              ].map(tab => {
                const Icon = tab.icon;
                const active = currentTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => navigateTo(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-bold transition ${
                      active
                        ? 'bg-violet-600 text-white shadow-md shadow-violet-500/20'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* User Profile Pill & Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-3 bg-slate-100 border border-slate-200 px-4 py-2 rounded-2xl">
              <div className="flex items-center gap-1.5 text-amber-600 font-black text-xs">
                <Flame className="h-4 w-4 fill-amber-500" />
                <span>{profile.streak_days} روز</span>
              </div>
              <div className="h-4 w-px bg-slate-300" />
              <div className="flex items-center gap-1.5 text-violet-700 font-black text-xs">
                <Zap className="h-4 w-4 fill-violet-600" />
                <span>{profile.xp} XP</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 ps-2 border-s border-slate-200">
              <img 
                src={profile.avatar} 
                alt={profile.name}
                className="h-10 w-10 rounded-2xl object-cover border-2 border-violet-500 shadow-sm" 
              />
              <div className="hidden lg:block text-start">
                <div className="text-sm font-black text-slate-900">{profile.name}</div>
                <div className="text-xs font-bold text-violet-700 uppercase">پکیج {profile.current_tier}</div>
              </div>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded-2xl bg-slate-100 text-slate-700 hover:bg-slate-250 transition"
              aria-label="منوی موبایل"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex justify-end md:hidden">
          <div className="w-80 bg-white h-full p-6 shadow-2xl flex flex-col justify-between" dir="rtl">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <img src={profile.avatar} alt="" className="h-12 w-12 rounded-2xl object-cover border border-violet-500" />
                  <div>
                    <h3 className="font-black text-slate-900">{profile.name}</h3>
                    <p className="text-xs font-bold text-violet-600">{profile.city} • پکیج {profile.current_tier}</p>
                  </div>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-slate-500 hover:bg-slate-100 rounded-xl"
                  aria-label="بستن منو"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="space-y-2">
                {[
                  { id: 'dashboard', label: 'داشبورد اصلی', icon: BookOpen },
                  { id: 'lessons', label: 'درس‌های روزانه', icon: Sparkles },
                  { id: 'ai', label: 'دستیار هوشمند Elli AI', icon: MessageSquare },
                  { id: 'mentor', label: 'جلسات منتورینگ', icon: Calendar },
                  { id: 'pricing', label: 'ارتقای اشتراک و تعرفه‌ها', icon: Crown },
                ].map(tab => {
                  const Icon = tab.icon;
                  const active = currentTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => navigateTo(tab.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-sm transition text-start ${
                        active ? 'bg-violet-600 text-white shadow-md shadow-violet-500/20' : 'text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <div className="flex items-center justify-around p-3 bg-violet-50 rounded-2xl border border-violet-100 text-xs font-bold text-violet-900">
                <span>🔥 {profile.streak_days} روز پیوستگی</span>
                <span>⚡ {profile.xp} امتیاز XP</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* 1. LESSON PLAYER VIEW */}
        {currentTab === 'lessons' && activeLessonId && currentLesson ? (
          <LessonPlayer 
            lesson={currentLesson} 
            onComplete={handleLessonsComplete} 
            onBack={() => navigateTo('lessons')} 
          />
        ) : currentTab === 'lessons' ? (
          /* LESSONS LIST VIEW */
          <div className="space-y-8 animate-fadeIn pb-16">
            <div className="bg-gradient-to-l from-violet-600 via-indigo-700 to-purple-800 rounded-3xl p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
              <div className="absolute -left-10 -bottom-10 w-60 h-60 bg-white/10 rounded-full blur-2xl pointer-events-none" />
              <div className="space-y-3 z-10 max-w-xl text-start">
                <span className="bg-white/20 text-white text-xs font-bold px-3.5 py-1.5 rounded-full inline-block">
                  مسیر یادگیری اصطلاحات روزمره 📚
                </span>
                <h1 className="text-3xl font-black">اصطلاحات کلیدی انگلیسی مثل یک native</h1>
                <p className="text-sm font-medium text-violet-100 leading-relaxed">
                  هر روز یک اصطلاح کاربردی با مثال‌های کافه، فیلم و مدرسه یاد بگیرید و با هوش مصنوعی تمرین کنید.
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/20 text-center z-10 min-w-[220px]">
                <div className="text-xs font-bold text-violet-200">درس‌های تکمیل‌شده</div>
                <div className="text-3xl font-black mt-1">
                  {lessons.filter(l => l.completed).length} از {lessons.length}
                </div>
                <div className="w-full bg-black/20 h-2.5 rounded-full mt-3 overflow-hidden">
                  <div 
                    className="bg-amber-400 h-full transition-all duration-500" 
                    style={{ width: `${(lessons.filter(l => l.completed).length / lessons.length) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {lessons.map(lesson => (
                <div 
                  key={lesson.id}
                  onClick={() => navigateTo('lessons', lesson.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      navigateTo('lessons', lesson.id);
                    }
                  }}
                  className={`bg-white rounded-3xl p-6 border shadow-sm hover:shadow-xl transition cursor-pointer flex flex-col justify-between group relative overflow-hidden text-start ${
                    lesson.completed ? 'border-emerald-200 bg-emerald-50/20' : 'border-slate-200 hover:border-violet-500'
                  }`}
                >
                  <div className="absolute top-0 start-0 w-2 h-full bg-gradient-to-b from-violet-600 to-pink-500 opacity-0 group-hover:opacity-100 transition" />
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold bg-violet-100 text-violet-700 px-3 py-1 rounded-full">
                        روز {lesson.day_index} • {lesson.category}
                      </span>
                      {lesson.completed ? (
                        <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-100 px-2.5 py-1 rounded-full">
                          <CheckCircle2 className="h-4 w-4" /> تکمیل‌شده
                        </span>
                      ) : (
                        <span className="text-xs font-bold text-slate-500">۵۰ XP</span>
                      )}
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-slate-900 group-hover:text-violet-600 transition">
                        {lesson.idiom}
                      </h3>
                      <p className="text-sm font-bold text-violet-700 mt-1">{lesson.persian_meaning}</p>
                    </div>
                    <p className="text-xs font-medium text-slate-600 line-clamp-2 bg-slate-50 p-3 rounded-2xl border border-slate-100">
                      "{lesson.example}"
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-bold text-violet-700 group-hover:underline">
                      شروع یادگیری و کوئیز
                    </span>
                    <div className="h-8 w-8 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center group-hover:bg-violet-600 group-hover:text-white transition">
                      <ChevronLeft className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : currentTab === 'dashboard' ? (
          /* 2. DASHBOARD VIEW */
          <div className="space-y-8 animate-fadeIn pb-16">
            {/* Hero Welcome */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 end-0 w-80 h-80 bg-gradient-to-bl from-violet-100 to-pink-50 rounded-full blur-3xl -z-10" />
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="bg-violet-100 text-violet-700 font-bold text-xs px-3 py-1 rounded-full">
                      خوش آمدید، {profile.name} عزیز 🌟
                    </span>
                    <span className="text-xs font-bold text-slate-500">{profile.city}</span>
                  </div>
                  <h1 className="text-3xl md:text-4xl font-black text-slate-900">
                    امروز چه اصطلاح جذابی رو با <span className="text-violet-600">Elli AI</span> یاد می‌گیری؟
                  </h1>
                  <p className="text-sm font-medium text-slate-600 leading-relaxed max-w-xl">
                    شما در مسیر یادگیری زبان انگلیسی هستید. استریک فعلی شما ۱۲ روز پیوسته است؛ آن را حفظ کنید و با تمرین مکالمه سطح خود را بالا ببرید.
                  </p>
                </div>

                <div className="pt-8 flex flex-wrap items-center gap-4">
                  <button
                    onClick={() => navigateTo('lessons', lessons[0].id)}
                    className="px-6 py-3.5 bg-violet-600 hover:bg-violet-700 text-white font-bold rounded-2xl shadow-lg shadow-violet-500/25 transition flex items-center gap-2"
                  >
                    <Sparkles className="h-5 w-5" />
                    <span>ادامه درس امروز (روز ۱)</span>
                  </button>
                  <button
                    onClick={() => navigateTo('ai')}
                    className="px-6 py-3.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold rounded-2xl shadow-sm transition flex items-center gap-2"
                  >
                    <MessageSquare className="h-5 w-5 text-violet-600" />
                    <span>تمرین با دستیار صوتی Elli AI</span>
                  </button>
                </div>
              </div>

              {/* Stats Card */}
              <div className="bg-gradient-to-br from-violet-600 to-indigo-800 text-white rounded-3xl p-8 shadow-xl flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex items-center justify-between text-violet-200 text-xs font-bold">
                    <span>وضعیت پیشرفت هفتگی</span>
                    <Award className="h-5 w-5 text-amber-300" />
                  </div>
                  <div className="text-3xl font-black mt-2">سطح {profile.current_tier.toUpperCase()}</div>
                  <p className="text-xs text-violet-100 mt-1">تعداد امتیاز کل: {profile.xp} XP</p>
                </div>

                <div className="space-y-4 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20">
                  <div className="flex items-center justify-between text-sm font-bold">
                    <span>پیویستگی استریک</span>
                    <span className="text-amber-300">🔥 {profile.streak_days} روز</span>
                  </div>
                  <div className="flex items-center justify-between text-sm font-bold">
                    <span>درس‌های تکمیل‌شده</span>
                    <span className="text-emerald-300">✅ {lessons.filter(l => l.completed).length} درس</span>
                  </div>
                  <div className="flex items-center justify-between text-sm font-bold">
                    <span>جلسات منتورینگ</span>
                    <span className="text-pink-300">📅 {bookedSessions.length} جلسه</span>
                  </div>
                </div>

                <button
                  onClick={() => navigateTo('pricing')}
                  className="w-full py-3 bg-white text-violet-900 font-black rounded-xl hover:bg-violet-50 transition text-sm shadow-md"
                >
                  ارتقا به پکیج طلایی 👑
                </button>
              </div>
            </div>

            {/* Daily Streak & Quick Lesson Access */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-violet-600" />
                    <h3 className="text-xl font-black text-slate-900">درس‌های اخیر و اصطلاحات برتر</h3>
                  </div>
                  <button 
                    onClick={() => navigateTo('lessons')}
                    className="text-sm font-bold text-violet-600 hover:underline"
                  >
                    مشاهده همه درس‌ها
                  </button>
                </div>

                <div className="space-y-3">
                  {lessons.slice(0, 3).map(lesson => (
                    <div 
                      key={lesson.id}
                      onClick={() => navigateTo('lessons', lesson.id)}
                      className="p-4 rounded-2xl bg-slate-50 hover:bg-violet-50/50 border border-slate-200 hover:border-violet-300 transition cursor-pointer flex items-center justify-between group text-start"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-violet-600 bg-violet-100 px-2.5 py-0.5 rounded-full">
                            روز {lesson.day_index}
                          </span>
                          <h4 className="font-black text-slate-900 text-base group-hover:text-violet-700 transition">
                            {lesson.idiom}
                          </h4>
                        </div>
                        <p className="text-xs font-medium text-slate-600">{lesson.persian_meaning}</p>
                      </div>
                      <div className="h-9 w-9 rounded-xl bg-white border border-slate-200 text-slate-700 flex items-center justify-center group-hover:bg-violet-600 group-hover:text-white group-hover:border-violet-600 transition shadow-xs">
                        <ChevronLeft className="h-4 w-4" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick AI Tip Card */}
              <div className="bg-gradient-to-br from-pink-500 to-purple-700 text-white rounded-3xl p-6 md:p-8 shadow-lg flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <span className="bg-white/20 text-xs font-bold px-3 py-1 rounded-full inline-block">
                    نکته روز Elli AI 💡
                  </span>
                  <h3 className="text-xl font-black">چطور در کافه انگلیسی سفارش دهیم؟</h3>
                  <p className="text-xs font-medium text-pink-100 leading-relaxed">
                    به‌جای گفتن «I want coffee»، از عبارت مؤدبانه‌تر «I would love a caramel macchiato, please» استفاده کنید تا مثل یک native صحبت کنید!
                  </p>
                </div>
                <button
                  onClick={() => navigateTo('ai')}
                  className="w-full py-3 bg-white text-pink-700 font-black rounded-2xl hover:bg-pink-50 transition text-sm shadow-md"
                >
                  شروع مکالمه با دستیار هوشمند 🎙️
                </button>
              </div>
            </div>
          </div>
        ) : currentTab === 'ai' ? (
          /* 3. AI TUTOR VIEW */
          <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn pb-16">
            <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-xl flex flex-col h-[650px] justify-between">
              {/* Header */}
              <div className="flex items-center justify-between pb-6 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-violet-600 to-pink-500 text-white flex items-center justify-center font-black text-xl shadow-md">
                    Elli
                  </div>
                  <div>
                    <h2 className="text-xl font-black text-slate-900">دستیار هوشمند مکالمه (Elli AI)</h2>
                    <p className="text-xs font-bold text-violet-700">آماده برای تمرین اصطلاحات، گرامر و تلفظ ۲۴ ساعته</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-xs font-bold text-emerald-600">آنلاین و فعال</span>
                </div>
              </div>

              {/* Chat Messages Box */}
              <div className="flex-1 overflow-y-auto py-6 space-y-4 px-2">
                {chatMessages.map((msg, i) => (
                  <div
                    key={i}
                    className={`flex ${msg.role === 'user' ? 'justify-start' : 'justify-end'}`}
                  >
                    <div className={`max-w-lg p-4 rounded-3xl text-sm font-medium shadow-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-violet-600 text-white rounded-se-sm'
                        : 'bg-slate-100 text-slate-800 rounded-ss-sm border border-slate-200'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
                {isAiThinking && (
                  <div className="flex justify-end">
                    <div className="bg-slate-100 border border-slate-200 p-4 rounded-3xl rounded-ss-sm text-xs text-slate-600 font-bold animate-pulse">
                      Elli در حال تایپ پاسخ و تحلیل اصطلاح... ✨
                    </div>
                  </div>
                )}
              </div>

              {/* Chat Input */}
              <form onSubmit={handleSendChat} className="pt-4 border-t border-slate-100 flex items-center gap-3">
                <input
                  type="text"
                  value={chatInput}
                  onChange={e => setChatInput(e.target.value)}
                  placeholder="پیام خود را به انگلیسی یا فارسی بنویسید (مثلاً: Spill the tea یعنی چی؟)..."
                  className="flex-1 bg-slate-50 border border-slate-200 px-5 py-3.5 rounded-2xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
                <button
                  type="submit"
                  disabled={!chatInput.trim() || isAiThinking}
                  className="h-12 px-6 bg-violet-600 hover:bg-violet-700 disabled:bg-slate-200 text-white font-bold rounded-2xl transition shadow-md flex items-center gap-2 shrink-0"
                >
                  <Send className="h-4 w-4" />
                  <span>ارسال</span>
                </button>
              </form>
            </div>
          </div>
        ) : currentTab === 'mentor' ? (
          /* 4. MENTOR SESSIONS VIEW */
          <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn pb-16">
            <div className="bg-gradient-to-l from-violet-700 via-indigo-800 to-slate-900 text-white rounded-3xl p-8 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-3 max-w-xl text-start">
                <span className="bg-white/20 text-xs font-bold px-3 py-1.5 rounded-full inline-block">
                  پشتیبانی اختصاصی و منتورینگ VIP 👑
                </span>
                <h1 className="text-3xl font-black">جلسات خصوصی با برترین اساتید زبان</h1>
                <p className="text-sm font-medium text-violet-100 leading-relaxed">
                  با رزرو جلسات منتورینگ ماهانه، اشکالات تلفظ، گرامر و برنامه‌ریزی شخصی خود را زیر نظر مستقیم استاد رفع کنید.
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(true)}
                className="px-6 py-4 bg-white text-violet-900 hover:bg-violet-50 font-black rounded-2xl shadow-lg transition shrink-0"
              >
                رزرو جلسه جدید 📅
              </button>
            </div>

            {/* Booked Sessions List */}
            <div className="space-y-4">
              <h3 className="text-xl font-black text-slate-900">جلسات رزرو شده شما</h3>
              {bookedSessions.length === 0 ? (
                <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-4 shadow-sm">
                  <div className="h-16 w-16 bg-violet-100 text-violet-600 rounded-3xl flex items-center justify-center mx-auto text-2xl">
                    📅
                  </div>
                  <h4 className="text-lg font-black text-slate-900">هنوز جلسه منتورینگی رزرو نکرده‌اید</h4>
                  <p className="text-sm font-medium text-slate-600 max-w-sm mx-auto">
                    برای تسریع در یادگیری مکالمه، اولین جلسه مشاوره و رفع اشکال خود را امروز رزرو کنید.
                  </p>
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="px-6 py-3 bg-violet-600 text-white font-bold rounded-2xl text-sm shadow-md hover:bg-violet-700 transition"
                  >
                    رزرو اولین جلسه منتورینگ
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {bookedSessions.map(session => (
                    <div key={session.id} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4 text-start">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-violet-700 bg-violet-100 px-3 py-1 rounded-full">
                          تایید شده ✅
                        </span>
                        <span className="text-xs font-bold text-slate-500">{session.session_date}</span>
                      </div>
                      <div>
                        <h4 className="text-lg font-black text-slate-900">{session.mentor_name}</h4>
                        <p className="text-xs font-semibold text-slate-600 mt-1">توضیحات و اهداف: {session.notes}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          /* 5. PRICING VIEW */
          <div className="space-y-8 animate-fadeIn pb-16">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="bg-violet-100 text-violet-700 text-xs font-bold px-3.5 py-1.5 rounded-full inline-block">
                تعرفه‌های اشتراک آکادمی 💎
              </span>
              <h1 className="text-3xl md:text-4xl font-black text-slate-900">بهترین پکیج را برای موفقیت خود انتخاب کنید</h1>
              <p className="text-sm font-medium text-slate-600">
                از آموزش مستقل تا همراهی هوش مصنوعی و منتور اختصاصی، همه چیز برای روانی در مکالمه آماده است.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
              {SUBSCRIPTION_PLANS.map(plan => (
                <div
                  key={plan.id}
                  className={`bg-white rounded-3xl p-8 border shadow-sm flex flex-col justify-between relative transition hover:shadow-xl text-start ${
                    plan.popular ? 'border-violet-500 ring-2 ring-violet-500/20' : 'border-slate-200'
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 start-1/2 -translate-x-1/2 bg-gradient-to-r from-violet-600 to-pink-500 text-white text-xs font-black px-4 py-1.5 rounded-full shadow-md">
                      {plan.badge}
                    </div>
                  )}

                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-black text-slate-900">{plan.display_name}</h3>
                      <p className="text-xs font-bold text-violet-600 mt-1">{plan.tagline}</p>
                      <p className="text-xs font-medium text-slate-600 mt-2 leading-relaxed">{plan.description}</p>
                    </div>

                    <div className="py-4 border-y border-slate-100">
                      <div className="text-2xl font-black text-slate-900">
                        {plan.price_tomans === 0 ? 'رایگان' : `${(plan.price_tomans ?? 0).toLocaleString('fa-IR')} تومان`}
                      </div>
                      <div className="text-xs font-semibold text-slate-500 mt-1">دسترسی کامل دوره ماهانه</div>
                    </div>

                    <ul className="space-y-3">
                      {plan.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs font-medium text-slate-700">
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-8">
                    <button
                      onClick={() => {
                        setProfile(prev => ({ ...prev, current_tier: plan.tier_name }));
                        alert(`تبریک! اشتراک شما با موفقیت به پکیج ${plan.display_name} ارتقا یافت 🎉`);
                      }}
                      className={`w-full py-3.5 rounded-2xl font-black text-sm transition shadow-md ${
                        plan.popular
                          ? 'bg-violet-600 hover:bg-violet-700 text-white shadow-violet-500/25'
                          : 'bg-slate-900 hover:bg-slate-800 text-white'
                      }`}
                    >
                      {profile.current_tier === plan.tier_name ? 'پکیج فعلی شما ✨' : 'انتخاب و خرید پکیج 🚀'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Mentor Booking Modal (with Escape, backdrop click, maxLength & character counter, and high contrast) */}
      {isModalOpen && (
        <div 
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setIsModalOpen(false)}
        >
          <div 
            className="bg-white rounded-3xl p-6 md:p-8 max-w-lg w-full shadow-2xl space-y-6 border border-slate-100 text-start"
            onClick={e => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="رزرو جلسه منتورینگ"
          >
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-2xl bg-violet-100 text-violet-700 flex items-center justify-center font-bold">
                  📅
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900">رزرو جلسه منتورینگ خصوصی</h3>
                  <p className="text-xs font-bold text-violet-700">مشاوره و رفع اشکال با اساتید برتر آکادمی</p>
                </div>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-slate-500 hover:bg-slate-100 rounded-xl transition"
                aria-label="بستن پنجره"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {bookingSuccess ? (
              <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-center space-y-3">
                <CheckCircle2 className="h-12 w-12 text-emerald-600 mx-auto" />
                <h4 className="font-black text-lg">جلسه شما با موفقیت رزرو شد!</h4>
                <p className="text-xs font-medium text-slate-700">منتور در زمان مقرر با شما تماس خواهد گرفت.</p>
              </div>
            ) : (
              <form onSubmit={handleBookSession} className="space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="mentor_select" className="text-xs font-bold text-slate-800">انتخاب استاد منتور:</label>
                  <select
                    id="mentor_select"
                    value={selectedMentor}
                    onChange={e => setSelectedMentor(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 px-4 py-3 rounded-2xl text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-500"
                  >
                    <option value="سارا مرادی (ارشد آموزش زبان)">سارا مرادی (ارشد آموزش زبان)</option>
                    <option value="دکتر علی رضایی (متخصص آیلتس و مکالمه)">دکتر علی رضایی (متخصص آیلتس و مکالمه)</option>
                    <option value="مینا احمدی (مدرس تخصصی اصطلاحات روزمره)">مینا احمدی (مدرس تخصصی اصطلاحات روزمره)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="session_date" className="text-xs font-bold text-slate-800">تاریخ پیشنهادی:</label>
                  <input
                    id="session_date"
                    type="text"
                    value={sessionDate}
                    onChange={e => setSessionDate(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 px-4 py-3 rounded-2xl text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="session_notes" className="text-xs font-bold text-slate-800">توضیحات و اهداف شما از این جلسه:</label>
                  <textarea
                    id="session_notes"
                    rows={3}
                    maxLength={250}
                    value={sessionNotes}
                    onChange={e => setSessionNotes(e.target.value)}
                    placeholder="مثلاً: می‌خواهم روی اصطلاحات کافه و تلفظ کلمات تمرکز کنم..."
                    className="w-full bg-slate-50 border border-slate-300 p-4 rounded-2xl text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-500"
                  />
                  <div className="flex justify-between items-center text-xs font-bold text-slate-600 px-1">
                    <span>حداقل ۱۰ کاراکتر</span>
                    <span>{sessionNotes.length} / ۲۵۰ کاراکتر</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={!sessionNotes.trim()}
                  className="w-full py-3.5 bg-violet-600 hover:bg-violet-700 disabled:bg-slate-200 text-white font-black rounded-2xl shadow-md transition text-sm"
                >
                  ثبت و نهایی کردن رزرو جلسه 🚀
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
