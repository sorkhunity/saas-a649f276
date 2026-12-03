import React, { useState, useEffect, useRef } from 'react';
import { 
  Flame, Award, BookOpen, Sparkles, User, Calendar, CheckCircle2, 
  Clock, ArrowLeft, ArrowRight, Play, Volume2, Mic, MessageSquare, 
  Send, Shield, Star, Crown, Check, ChevronRight, X, Clock3, 
  GraduationCap, Coffee, Heart, Smile, AlertCircle, RefreshCw, Lock,
  FileText, Headphones, Trophy, Compass, CheckCircle, Info
} from 'lucide-react';
import { INITIAL_LESSONS, SUBSCRIPTION_PLANS, INITIAL_USER } from './data/seed';
import { Lesson, UserProfile, SubscriptionPlan, MentorSession } from './types';
import { LessonPlayer } from './components/LessonPlayer';

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'lessons' | 'ai_tutor' | 'pricing' | 'mentor'>('dashboard');
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'ai' | 'user'; text: string; time: string }>>([
    { 
      sender: 'ai', 
      text: 'Hey Atousa! Welcome to our cozy cafe chat. How was your school day today? Let\'s practice today\'s slang! Try using "Spill the tea" or "Hit the books".', 
      time: 'اکنون' 
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isAiTyping, setIsAiTyping] = useState(false);
  const [sessions, setSessions] = useState<MentorSession[]>([
    {
      id: 's1',
      user_id: 'u1',
      mentor_name: 'استاد سارا راد (متخصص آیلتس و مکالمه)',
      session_date: '۱۴۰۳/۰۹/۲۵ - ساعت ۱۷:۰۰',
      status: 'upcoming',
      notes: 'بررسی اصطلاحات کافه و رفع اشکال تلفظ'
    }
  ]);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    mentor_name: 'استاد سارا راد (متخصص آیلتس و مکالمه)',
    session_date: '۱۴۰۳/۰۹/۲۸ - ساعت ۱۸:۰۰',
    notes: 'تمرین مکالمه پیشرفته فیلم و اصطلاحات روزمره'
  });
  const [selectedPlanForCheckout, setSelectedPlanForCheckout] = useState<SubscriptionPlan | null>(null);
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Initialize DB data or fallback to seeds
  useEffect(() => {
    let isMounted = true;
    async function loadData() {
      try {
        setLoading(true);
        // Try db query if available, else seeds
        let loadedLessons: Lesson[] = [];
        try {
          const res = await db.query('fee_lessons', { order: { field: 'day_index', dir: 'asc' } });
          if (res && res.rows && res.rows.length > 0) {
            loadedLessons = res.rows as Lesson[];
          }
        } catch {
          // ignore db error, fallback to initial
        }

        if (loadedLessons.length === 0) {
          // seed initial lessons into db if empty
          for (const item of INITIAL_LESSONS) {
            try {
              await db.insert('fee_lessons', item);
            } catch {
              // ignore
            }
          }
          const res2 = await db.query('fee_lessons', { order: { field: 'day_index', dir: 'asc' } });
          loadedLessons = (res2?.rows as Lesson[]) || INITIAL_LESSONS.map((l, i) => ({ ...l, id: `seed_${i}` }));
        }

        if (isMounted) {
          setLessons(loadedLessons);
        }
      } catch (err) {
        console.error(err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    loadData();
    return () => { isMounted = false; };
  }, []);

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isAiTyping]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const handleCompleteLesson = async (lessonId: string) => {
    const updated = lessons.map(l => l.id === lessonId ? { ...l, completed: true } : l);
    setLessons(updated);
    
    // update user xp & streak
    const newXp = user.xp + 50;
    const newStreak = user.streak_days + 1;
    setUser({ ...user, xp: newXp, streak_days: newStreak });

    try {
      await db.update('fee_lessons', lessonId, { completed: true });
    } catch {
      // offline support
    }

    showToast('آفرین آتوسا! درس امروز با موفقیت تکمیل شد (+۵۰ XP)');
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    if (user.current_tier === 'bronze') {
      showToast('دسترسی به Elli AI Tutor مختص پکیج‌های Silver و Gold است. ارتقا دهید!');
      setActiveTab('pricing');
      return;
    }

    const userText = inputMessage;
    setInputMessage('');
    const newMsg = { sender: 'user' as const, text: userText, time: 'همین الان' };
    setChatMessages(prev => [...prev, newMsg]);
    setIsAiTyping(true);

    try {
      let aiReply = '';
      try {
        aiReply = await ai.generate(
          `You are Elli, a friendly AI English tutor for 12-18 year old Iranian teenagers. 
          The user is Atousa, a 12-year-old student from Isfahan who loves cafe hangouts and movies. 
          Respond in friendly English with a touch of Persian encouragement or translation explanation if helpful. 
          Keep your response under 3 sentences, natural, and conversational about daily life or slang.
          User said: "${userText}"`
        );
      } catch {
        aiReply = "That's awesome! Keep practicing your slang. In Isfahan cafe style, we say 'You nailed it!'";
      }

      setChatMessages(prev => [...prev, { sender: 'ai', text: aiReply || 'Great sentence! You are improving fast.', time: 'همین الان' }]);
    } finally {
      setIsAiTyping(false);
    }
  };

  const handleBookSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (user.current_tier !== 'gold') {
      showToast('رزرو منتور اختصاصی مختص پکیج Gold است.');
      setActiveTab('pricing');
      return;
    }

    const newSession: MentorSession = {
      id: `ses_${Date.now()}`,
      user_id: 'u1',
      mentor_name: bookingForm.mentor_name,
      session_date: bookingForm.session_date,
      status: 'upcoming',
      notes: bookingForm.notes
    };

    setSessions([newSession, ...sessions]);
    setIsBookingModalOpen(false);
    showToast('جلسه مشاوره و منتورینگ شما با موفقیت رزرو شد!');
  };

  const handleStartCheckout = (plan: SubscriptionPlan) => {
    setSelectedPlanForCheckout(plan);
    setIsCheckoutModalOpen(true);
    setCheckoutSuccess(false);
  };

  const confirmCheckout = () => {
    if (!selectedPlanForCheckout) return;
    setUser({ ...user, current_tier: selectedPlanForCheckout.tier_name });
    setCheckoutSuccess(true);
    setTimeout(() => {
      setIsCheckoutModalOpen(false);
      showToast(`پکیج ${selectedPlanForCheckout.display_name} برای شما فعال شد! مبارکه 🎉`);
    }, 1500);
  };

  const todayLesson = lessons.find(l => !l.completed) || lessons[0];
  const completedCount = lessons.filter(l => l.completed).length;
  const progressPercent = Math.round((completedCount / (lessons.length || 5)) * 100);

  return (
    <div className="min-h-dvh bg-slate-50 text-slate-900 font-sans antialiased flex flex-col lg:flex-row rtl">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-xl flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-300 border border-slate-700">
          <Sparkles className="w-5 h-5 text-amber-400 shrink-0" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Sidebar Navigation (Desktop) */}
      <aside className="hidden lg:flex w-72 bg-white border-e border-slate-200 p-6 flex-col justify-between shrink-0 shadow-sm">
        <div>
          {/* Brand Header */}
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-rose-500 to-pink-500 flex items-center justify-center text-white shadow-md shadow-rose-500/20">
              <GraduationCap className="w-7 h-7" />
            </div>
            <div>
              <h1 className="font-extrabold text-lg text-slate-900 tracking-tight">FEE.Fast.Easy.English</h1>
              <p className="text-xs text-rose-600 font-medium">پلتفرم هوشمند اصطلاحات زبان</p>
            </div>
          </div>

          {/* User Profile Mini Card */}
          <div className="bg-rose-50/60 border border-rose-100 rounded-2xl p-4 mb-6 flex items-center gap-3">
            <img 
              src={user.avatar} 
              alt={user.name} 
              className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm" 
            />
            <div className="overflow-hidden">
              <h2 className="font-bold text-sm text-slate-800 truncate">{user.name}</h2>
              <p className="text-xs text-slate-500 truncate">{user.city} • پایه هفتم</p>
              <div className="inline-flex items-center gap-1 bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full text-[10px] font-bold mt-1">
                <Crown className="w-3 h-3 text-amber-600" />
                <span>پکیج {user.current_tier.toUpperCase()}</span>
              </div>
            </div>
          </div>

          {/* Nav Items */}
          <nav className="space-y-1.5">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all ${
                activeTab === 'dashboard' 
                  ? 'bg-rose-500 text-white shadow-md shadow-rose-500/20 font-semibold' 
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Compass className="w-5 h-5" />
              <span>داشبورد یادگیری</span>
            </button>

            <button
              onClick={() => setActiveTab('lessons')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all ${
                activeTab === 'lessons' 
                  ? 'bg-rose-500 text-white shadow-md shadow-rose-500/20 font-semibold' 
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <BookOpen className="w-5 h-5" />
              <span>کتابخانه اصطلاحات (Elli)</span>
            </button>

            <button
              onClick={() => setActiveTab('ai_tutor')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all relative ${
                activeTab === 'ai_tutor' 
                  ? 'bg-rose-500 text-white shadow-md shadow-rose-500/20 font-semibold' 
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <MessageSquare className="w-5 h-5" />
              <span>دستیار صوتی هوش مصنوعی</span>
              {user.current_tier === 'bronze' && (
                <Lock className="w-3.5 h-3.5 ms-auto text-amber-500" />
              )}
            </button>

            <button
              onClick={() => setActiveTab('mentor')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all relative ${
                activeTab === 'mentor' 
                  ? 'bg-rose-500 text-white shadow-md shadow-rose-500/20 font-semibold' 
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <User className="w-5 h-5" />
              <span>منتور اختصاصی VIP</span>
              {user.current_tier !== 'gold' && (
                <Lock className="w-3.5 h-3.5 ms-auto text-amber-500" />
              )}
            </button>

            <button
              onClick={() => setActiveTab('pricing')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all ${
                activeTab === 'pricing' 
                  ? 'bg-rose-500 text-white shadow-md shadow-rose-500/20 font-semibold' 
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Award className="w-5 h-5" />
              <span>ارتقای اشتراک و پکیج‌ها</span>
            </button>
          </nav>
        </div>

        {/* Footer Stats / Streak */}
        <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-slate-500 font-medium">امتیاز کل (XP)</span>
            <div className="flex items-center gap-1 text-amber-600 font-bold text-sm">
              <Award className="w-4 h-4" />
              <span>{user.xp}</span>
            </div>
          </div>
          <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
            <div 
              className="bg-amber-500 h-full rounded-full transition-all duration-500" 
              style={{ width: `${Math.min(100, (user.xp % 2000) / 20)}%` }}
            />
          </div>
        </div>
      </aside>

      {/* Mobile Top Header */}
      <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between sticky top-0 z-40 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-rose-500 to-pink-500 flex items-center justify-center text-white">
            <GraduationCap className="w-5 h-5" />
          </div>
          <span className="font-bold text-sm text-slate-900">FEE English</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-amber-50 text-amber-700 px-2.5 py-1 rounded-full text-xs font-bold border border-amber-200">
            <Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            <span>{user.streak_days} روز</span>
          </div>
          <div className="flex items-center gap-1 bg-rose-50 text-rose-700 px-2.5 py-1 rounded-full text-xs font-bold border border-rose-200">
            <Award className="w-3.5 h-3.5 text-rose-500" />
            <span>{user.xp} XP</span>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 pb-20 lg:pb-0 overflow-y-auto">
        
        {/* Top Header Bar for Desktop */}
        <header className="hidden lg:flex items-center justify-between bg-white border-b border-slate-200 px-8 py-5">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
              {activeTab === 'dashboard' && `سلام ${user.name}! آماده‌ای برای اصطلاح امروز؟`}
              {activeTab === 'lessons' && 'کتابخانه اصطلاحات و چالش‌های روزانه'}
              {activeTab === 'ai_tutor' && 'تمرین صوتی و مکالمه کافه با Elli AI'}
              {activeTab === 'mentor' && 'منتورینگ اختصاصی و برنامه‌ریزی ماهانه'}
              {activeTab === 'pricing' && 'پکیج‌های اشتراک اختصاصی FEE'}
            </h2>
            <p className="text-xs text-slate-500 mt-1">یادگیری سریع، آسان و جذاب اصطلاحات واقعی انگلیسی برای نوجوانان</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 px-4 py-2 rounded-2xl shadow-sm">
              <Flame className="w-5 h-5 text-amber-500 fill-amber-500 animate-pulse" />
              <div>
                <div className="text-[10px] text-amber-700 font-bold">زنجیره یادگیری (Streak)</div>
                <div className="text-sm font-extrabold text-amber-900">{user.streak_days} روز متوالی</div>
              </div>
            </div>

            <button 
              onClick={() => setActiveTab('pricing')}
              className="bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white px-5 py-2.5 rounded-2xl font-bold text-sm shadow-md shadow-rose-500/20 transition-all flex items-center gap-2"
            >
              <Crown className="w-4 h-4 text-amber-300" />
              <span>ارتقای پکیج VIP</span>
            </button>
          </div>
        </header>

        {/* Tab 1: Dashboard */}
        {activeTab === 'dashboard' && (
          <div className="p-4 lg:p-8 space-y-8 max-w-6xl mx-auto w-full">
            
            {/* Hero Banner / Subject Image */}
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-slate-900 via-slate-800 to-rose-950 text-white shadow-xl">
              <div className="absolute inset-0 opacity-40 mix-blend-overlay">
                <img 
                  src="/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg" 
                  alt="Education" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative z-10 p-6 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="max-w-xl">
                  <div className="inline-flex items-center gap-2 bg-rose-500/30 text-rose-300 px-3 py-1 rounded-full text-xs font-bold mb-3 border border-rose-500/30">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>برنامه روزانه کلاس هفتم • اصفهان</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">سلام آتوسا! وقت یادگیری اصطلاح جدید کافه است ☕</h3>
                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    امروز فقط ۵ دقیقه وقت بذار و یه اصطلاح واقعی انگلیسی یاد بگیر تا توی فیلم‌ها و چت با دوستات ازش استفاده کنی.
                  </p>
                  <button
                    onClick={() => {
                      setSelectedLesson(todayLesson);
                      setIsPlayerOpen(true);
                    }}
                    className="bg-rose-500 hover:bg-rose-600 text-white font-bold px-6 py-3 rounded-2xl shadow-lg shadow-rose-500/30 transition-all flex items-center gap-2 text-sm"
                  >
                    <Play className="w-4 h-4 fill-white" />
                    <span>شروع درس امروز ({todayLesson.idiom})</span>
                  </button>
                </div>

                <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-2xl w-full md:w-auto shrink-0 flex flex-col gap-3">
                  <div className="text-xs text-slate-300 font-medium">پیشرفت کلی دوره</div>
                  <div className="flex items-center gap-3">
                    <div className="text-2xl font-black text-white">{progressPercent}٪</div>
                    <div className="text-xs text-rose-300 bg-rose-500/20 px-2.5 py-1 rounded-lg">
                      {completedCount} از {lessons.length} درس تکمیل شده
                    </div>
                  </div>
                  <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden w-48">
                    <div className="bg-rose-400 h-full rounded-full transition-all duration-500" style={{ width: `${progressPercent}%` }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                  <Flame className="w-6 h-6 fill-amber-500 text-amber-500" />
                </div>
                <div>
                  <div className="text-2xl font-black text-slate-900">{user.streak_days} روز</div>
                  <div className="text-xs text-slate-500 font-medium">زنجیره یادگیری فعال</div>
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-black text-slate-900">{user.xp} XP</div>
                  <div className="text-xs text-slate-500 font-medium">امتیاز کسب شده</div>
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-black text-slate-900">{completedCount} درس</div>
                  <div className="text-xs text-slate-500 font-medium">اصطلاحات آموخته‌شده</div>
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <Crown className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-black text-slate-900 uppercase">{user.current_tier}</div>
                  <div className="text-xs text-slate-500 font-medium">وضعیت اشتراک فعلی</div>
                </div>
              </div>
            </div>

            {/* Today's Featured Lesson Card */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center font-bold text-sm">
                    روز {todayLesson.day_index}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-lg text-slate-900">{todayLesson.title}</h3>
                    <p className="text-xs text-slate-500">دسته‌بندی: {todayLesson.category}</p>
                  </div>
                </div>
                {todayLesson.completed ? (
                  <span className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 border border-emerald-200">
                    <Check className="w-4 h-4" />
                    <span>تکمیل شده</span>
                  </span>
                ) : (
                  <span className="bg-amber-50 text-amber-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 border border-amber-200">
                    <Clock className="w-4 h-4" />
                    <span>درس امروز</span>
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50 p-6 rounded-2xl border border-slate-100 mb-6">
                <div>
                  <div className="text-xs font-bold text-rose-600 mb-1">اصطلاح کلیدی (Idiom)</div>
                  <div className="text-xl font-black text-slate-900 mb-2">{todayLesson.idiom}</div>
                  <p className="text-sm text-slate-700 mb-3">{todayLesson.meaning}</p>
                  <p className="text-xs text-slate-500 bg-white p-3 rounded-xl border border-slate-200 font-medium">
                    🇮🇷 {todayLesson.persian_meaning}
                  </p>
                </div>
                <div className="flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-bold text-slate-500 mb-1">مثال کاربردی در فیلم و کافه:</div>
                    <p className="text-sm italic font-medium text-slate-800 bg-white p-3.5 rounded-xl border border-slate-200 mb-2">
                      "{todayLesson.example}"
                    </p>
                    <p className="text-xs text-slate-600">
                      ترجمه: {todayLesson.example_persian}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => {
                    setSelectedLesson(todayLesson);
                    setIsPlayerOpen(true);
                  }}
                  className="bg-rose-500 hover:bg-rose-600 text-white font-bold px-6 py-3 rounded-xl text-sm shadow-md shadow-rose-500/20 transition-all flex items-center gap-2"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>{todayLesson.completed ? 'مرور مجدد درس' : 'شروع یادگیری و تمرین'}</span>
                </button>
              </div>
            </div>

            {/* Quick Access to AI Tutor Prompt */}
            <div className="bg-gradient-to-r from-indigo-900 to-slate-900 text-white rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
              <div>
                <div className="inline-flex items-center gap-2 bg-indigo-500/30 text-indigo-300 px-3 py-1 rounded-full text-xs font-bold mb-3 border border-indigo-500/30">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Elli AI Tutor 24/7</span>
                </div>
                <h4 className="text-xl font-black mb-2">دوست داری با هوش مصنوعی توی کافه تمرین کنی؟</h4>
                <p className="text-slate-300 text-sm max-w-xl">
                  سناریوهای واقعی سفارش دادن در کافه، صحبت درباره فیلم‌ها و رفع اشکال گرامر با دستیار هوشمند FEE.
                </p>
              </div>
              <button
                onClick={() => setActiveTab('ai_tutor')}
                className="bg-white text-slate-900 hover:bg-slate-100 font-bold px-6 py-3 rounded-2xl shadow-lg transition-all text-sm shrink-0 flex items-center gap-2"
              >
                <MessageSquare className="w-4 h-4 text-indigo-600" />
                <span>ورود به چت هوش مصنوعی</span>
              </button>
            </div>

          </div>
        )}

        {/* Tab 2: Lessons Library */}
        {activeTab === 'lessons' && (
          <div className="p-4 lg:p-8 space-y-6 max-w-6xl mx-auto w-full">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-extrabold text-slate-900">کتابخانه اصطلاحات روزمره (Elli)</h3>
                <p className="text-xs text-slate-500 mt-1">لیست تمام درس‌های سطح‌بندی‌شده ویژه نوجوانان</p>
              </div>
              <div className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-2xl shadow-sm text-xs font-bold text-slate-700">
                <BookOpen className="w-4 h-4 text-rose-500" />
                <span>کل درس‌ها: {lessons.length}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {lessons.map((lesson) => (
                <div 
                  key={lesson.id}
                  onClick={() => {
                    setSelectedLesson(lesson);
                    setIsPlayerOpen(true);
                  }}
                  className="bg-white border border-slate-200 hover:border-rose-300 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="bg-rose-50 text-rose-600 px-3 py-1 rounded-full text-xs font-extrabold">
                        روز {lesson.day_index}
                      </span>
                      {lesson.completed ? (
                        <span className="bg-emerald-50 text-emerald-700 p-1.5 rounded-full">
                          <Check className="w-4 h-4" />
                        </span>
                      ) : (
                        <span className="bg-slate-100 text-slate-500 p-1.5 rounded-full group-hover:bg-rose-500 group-hover:text-white transition-colors">
                          <ArrowLeft className="w-4 h-4" />
                        </span>
                      )}
                    </div>

                    <h4 className="font-extrabold text-lg text-slate-900 mb-1 group-hover:text-rose-600 transition-colors">
                      {lesson.idiom}
                    </h4>
                    <p className="text-xs text-slate-500 mb-3 line-clamp-1">{lesson.title}</p>
                    <p className="text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-100 mb-4 line-clamp-2">
                      🇮🇷 {lesson.persian_meaning}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-100 text-xs font-bold text-rose-600">
                    <span>{lesson.completed ? 'مرور درس' : 'شروع یادگیری'}</span>
                    <Play className="w-3.5 h-3.5 fill-rose-600" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: AI Tutor */}
        {activeTab === 'ai_tutor' && (
          <div className="p-4 lg:p-8 max-w-4xl mx-auto w-full flex flex-col h-[calc(100vh-100px)]">
            <div className="bg-white border border-slate-200 rounded-3xl shadow-sm flex flex-col flex-1 overflow-hidden">
              
              {/* Chat Header */}
              <div className="p-4 sm:p-6 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500 to-rose-500 text-white flex items-center justify-center font-black shadow-md">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-base">دستیار صوتی و متنی Elli AI</h3>
                    <p className="text-xs text-emerald-600 font-medium flex items-center gap-1.5 mt-0.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                      آنلاین و آماده تمرین (سناریو: کافه و فیلم)
                    </p>
                  </div>
                </div>

                <div className="hidden sm:flex items-center gap-2">
                  <span className="bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-xl text-xs font-bold border border-indigo-200">
                    پکیج {user.current_tier.toUpperCase()}
                  </span>
                </div>
              </div>

              {/* Chat Messages Area */}
              <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 bg-slate-50/50">
                {user.current_tier === 'bronze' && (
                  <div className="bg-amber-50 border border-amber-200 text-amber-900 p-4 rounded-2xl text-sm flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <Lock className="w-5 h-5 text-amber-600 shrink-0" />
                      <div>
                        <span className="font-bold">دسترسی محدود:</span> پکیج Bronze شامل چت با هوش مصنوعی نیست. برای باز شدن Elli AI Tutor پکیج خود را ارتقا دهید.
                      </div>
                    </div>
                    <button 
                      onClick={() => setActiveTab('pricing')}
                      className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-xl font-bold text-xs shrink-0"
                    >
                      ارتقا به Silver
                    </button>
                  </div>
                )}

                {chatMessages.map((msg, index) => (
                  <div 
                    key={index} 
                    className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                  >
                    <div className="flex items-end gap-2 max-w-[85%] sm:max-w-[75%]">
                      {msg.sender === 'ai' && (
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-rose-500 text-white flex items-center justify-center text-xs font-bold shrink-0 shadow-sm">
                          AI
                        </div>
                      )}
                      <div className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                        msg.sender === 'user' 
                          ? 'bg-rose-500 text-white rounded-bl-none font-medium' 
                          : 'bg-white text-slate-800 rounded-br-none border border-slate-200'
                      }`}>
                        {msg.text}
                      </div>
                    </div>
                    <span className="text-[10px] text-slate-400 mt-1 px-2">{msg.time}</span>
                  </div>
                ))}

                {isAiTyping && (
                  <div className="flex items-center gap-2 text-slate-400 text-xs italic bg-white p-3 rounded-2xl w-fit border border-slate-200 shadow-sm">
                    <Sparkles className="w-4 h-4 text-rose-500 animate-spin" />
                    <span>Elli در حال نوشتن پاسخ...</span>
                  </div>
                )}
                <div ref={chatBottomRef} />
              </div>

              {/* Chat Input */}
              <form onSubmit={handleSendMessage} className="p-4 bg-white border-t border-slate-200 flex items-center gap-3">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder={user.current_tier === 'bronze' ? 'برای چت با Elli پکیج خود را ارتقا دهید...' : 'متن انگلیسی خود را اینجا بنویسید (مثلا: Hi Elli, let\'s talk about the cafe)...'}
                  disabled={user.current_tier === 'bronze'}
                  className="flex-1 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-rose-500 transition-colors disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={user.current_tier === 'bronze' || !inputMessage.trim()}
                  className="bg-rose-500 hover:bg-rose-600 disabled:opacity-50 text-white px-5 py-3 rounded-2xl font-bold text-sm shadow-md shadow-rose-500/20 transition-all flex items-center gap-2 shrink-0"
                >
                  <span>ارسال</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>

            </div>
          </div>
        )}

        {/* Tab 4: Mentor Booking (Gold) */}
        {activeTab === 'mentor' && (
          <div className="p-4 lg:p-8 max-w-5xl mx-auto w-full space-y-8">
            <div className="bg-gradient-to-r from-amber-500 to-rose-600 rounded-3xl p-6 md:p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <div className="inline-flex items-center gap-2 bg-white/20 text-white px-3 py-1 rounded-full text-xs font-bold mb-3 border border-white/20">
                  <Crown className="w-3.5 h-3.5 text-amber-200" />
                  <span>پکیج طلایی (GOLD VIP)</span>
                </div>
                <h3 className="text-2xl font-black mb-2">منتور اختصاصی زبان و برنامه‌ریزی ماهانه</h3>
                <p className="text-white/90 text-sm max-w-xl leading-relaxed">
                  آتوسا عزیز! با منتور اختصاصی خودت در اصفهان به‌صورت آنلاین جلسه داشته باش و روی رفع نقاط ضعف و تلفظ کار کن.
                </p>
              </div>

              <button
                onClick={() => {
                  if (user.current_tier !== 'gold') {
                    showToast('رزرو منتور اختصاصی مختص پکیج Gold است.');
                    setActiveTab('pricing');
                    return;
                  }
                  setIsBookingModalOpen(true);
                }}
                className="bg-white text-slate-900 hover:bg-slate-100 font-extrabold px-6 py-3.5 rounded-2xl shadow-lg transition-all text-sm shrink-0 flex items-center gap-2"
              >
                <Calendar className="w-4 h-4 text-rose-600" />
                <span>رزرو جلسه جدید با منتور</span>
              </button>
            </div>

            {/* Sessions List */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
              <h4 className="font-extrabold text-lg text-slate-900">جلسات مشاوره و منتورینگ شما</h4>

              {sessions.length === 0 ? (
                <div className="text-center py-12 text-slate-400">
                  <Calendar className="w-12 h-12 mx-auto mb-3 opacity-40" />
                  <p className="text-sm font-medium">هنوز جلسه رزرو شده‌ای ندارید.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {sessions.map((ses) => (
                    <div key={ses.id} className="bg-slate-50 border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 font-bold">
                          VIP
                        </div>
                        <div>
                          <h5 className="font-extrabold text-slate-900 text-base">{ses.mentor_name}</h5>
                          <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-rose-500" />
                            <span>زمان: {ses.session_date}</span>
                          </p>
                          {ses.notes && (
                            <p className="text-xs text-slate-700 bg-white px-3 py-1.5 rounded-xl border border-slate-200 mt-2">
                              موضوع: {ses.notes}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1 rounded-full text-xs font-bold">
                          تایید شده
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 5: Pricing & Plans */}
        {activeTab === 'pricing' && (
          <div className="p-4 lg:p-8 max-w-6xl mx-auto w-full space-y-8">
            <div className="text-center max-w-2xl mx-auto">
              <span className="bg-rose-50 text-rose-600 px-3.5 py-1.5 rounded-full text-xs font-extrabold inline-block mb-3 border border-rose-100">
                پکیج‌های اشتراک FEE
              </span>
              <h3 className="text-3xl font-black text-slate-900 tracking-tight mb-3">مسیر یادگیری خودت رو انتخاب کن</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                از یادگیری مستقل تا هوش مصنوعی پیشرفته و منتور اختصاصی؛ متناسب با نیازهای آتوسا و نوجوانان عزیز.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
              {SUBSCRIPTION_PLANS.map((plan) => {
                const isCurrent = user.current_tier === plan.tier_name;
                return (
                  <div 
                    key={plan.id}
                    className={`bg-white rounded-3xl p-6 md:p-8 border flex flex-col justify-between relative shadow-sm transition-all hover:shadow-md ${
                      plan.popular ? 'border-rose-500 ring-2 ring-rose-500/20' : 'border-slate-200'
                    }`}
                  >
                    {plan.popular && (
                      <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-rose-500 text-white px-4 py-1 rounded-full text-xs font-black shadow-md">
                        محبوب‌ترین پکیج ✨
                      </span>
                    )}

                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-sm font-extrabold text-slate-900">{plan.display_name}</span>
                        <span className="text-xs bg-slate-100 text-slate-600 px-2.5 py-1 rounded-lg font-bold">
                          {plan.badge}
                        </span>
                      </div>

                      <div className="mb-4">
                        <div className="text-3xl font-black text-slate-900">
                          {(plan.price_tomans ?? 0).toLocaleString('fa-IR')} <span className="text-xs font-medium text-slate-500">تومان / ماهانه</span>
                        </div>
                        <p className="text-xs text-slate-500 mt-1 italic">{plan.tagline}</p>
                      </div>

                      <p className="text-xs text-slate-600 mb-6 pb-4 border-b border-slate-100 leading-relaxed">
                        {plan.description}
                      </p>

                      <ul className="space-y-3 mb-8">
                        {plan.features.map((feat, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-700">
                            <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                            <span className="leading-relaxed">{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      onClick={() => handleStartCheckout(plan)}
                      disabled={isCurrent}
                      className={`w-full py-3.5 rounded-2xl font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 ${
                        isCurrent 
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-default shadow-none' 
                          : plan.popular 
                            ? 'bg-rose-500 hover:bg-rose-600 text-white shadow-rose-500/20' 
                            : 'bg-slate-900 hover:bg-slate-800 text-white shadow-slate-900/10'
                      }`}
                    >
                      {isCurrent ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>پکیج فعلی شما</span>
                        </>
                      ) : (
                        <span>خرید اشتراک {plan.display_name}</span>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

      </main>

      {/* Mobile Bottom Navigation */}
      <nav aria-label="منوی موبایل" className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-4 py-2 flex items-center justify-around z-40 shadow-lg">
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${
            activeTab === 'dashboard' ? 'text-rose-500 font-bold' : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <Compass className="w-5 h-5" />
          <span className="text-[10px]">داشبورد</span>
        </button>

        <button
          onClick={() => setActiveTab('lessons')}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${
            activeTab === 'lessons' ? 'text-rose-500 font-bold' : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <BookOpen className="w-5 h-5" />
          <span className="text-[10px]">درس‌ها</span>
        </button>

        <button
          onClick={() => setActiveTab('ai_tutor')}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${
            activeTab === 'ai_tutor' ? 'text-rose-500 font-bold' : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <MessageSquare className="w-5 h-5" />
          <span className="text-[10px]">هوش مصنوعی</span>
        </button>

        <button
          onClick={() => setActiveTab('mentor')}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${
            activeTab === 'mentor' ? 'text-rose-500 font-bold' : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <User className="w-5 h-5" />
          <span className="text-[10px]">منتور</span>
        </button>

        <button
          onClick={() => setActiveTab('pricing')}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${
            activeTab === 'pricing' ? 'text-rose-500 font-bold' : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <Award className="w-5 h-5" />
          <span className="text-[10px]">پکیج‌ها</span>
        </button>
      </nav>

      {/* Lesson Player Modal */}
      {isPlayerOpen && selectedLesson && (
        <LessonPlayer
          lesson={selectedLesson}
          onClose={() => setIsPlayerOpen(false)}
          onComplete={(id) => {
            handleCompleteLesson(id);
            setIsPlayerOpen(false);
          }}
        />
      )}

      {/* Mentor Booking Modal */}
      {isBookingModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-extrabold text-lg text-slate-900">رزرو جلسه منتورینگ VIP</h3>
              <button 
                onClick={() => setIsBookingModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-200 transition-colors"
                aria-label="بستن"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleBookSession} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">انتخاب منتور</label>
                <select
                  value={bookingForm.mentor_name}
                  onChange={(e) => setBookingForm({ ...bookingForm, mentor_name: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-medium focus:outline-none focus:border-rose-500"
                >
                  <option>استاد سارا راد (متخصص آیلتس و مکالمه)</option>
                  <option>استاد علی رضایی (مدرس اصطلاحات فیلم و سریال)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">تاریخ و ساعت جلسه</label>
                <select
                  value={bookingForm.session_date}
                  onChange={(e) => setBookingForm({ ...bookingForm, session_date: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-medium focus:outline-none focus:border-rose-500"
                >
                  <option>۱۴۰۳/۰۹/۲۸ - ساعت ۱۸:۰۰</option>
                  <option>۱۴۰۳/۰۹/۲۹ - ساعت ۱۶:۳۰</option>
                  <option>۱۴۰۳/۱۰/۰۲ - ساعت ۱۷:۰۰</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">موضوع یا سوال اصلی برای بحث</label>
                <textarea
                  value={bookingForm.notes}
                  onChange={(e) => setBookingForm({ ...bookingForm, notes: e.target.value })}
                  rows={3}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-medium focus:outline-none focus:border-rose-500"
                  placeholder="مثلا: تمرین مکالمه در کافه و رفع اشکال گرامر..."
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-rose-500 hover:bg-rose-600 text-white font-bold py-3.5 rounded-2xl text-sm shadow-lg shadow-rose-500/20 transition-all flex items-center justify-center gap-2"
                >
                  <Check className="w-4 h-4" />
                  <span>تایید و ثبت نهایی رزرو</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      {isCheckoutModalOpen && selectedPlanForCheckout && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-extrabold text-lg text-slate-900">تکمیل خرید اشتراک</h3>
              <button 
                onClick={() => setIsCheckoutModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-200 transition-colors"
                aria-label="بستن"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {checkoutSuccess ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                  <Check className="w-8 h-8" />
                </div>
                <h4 className="font-black text-xl text-slate-900">پرداخت با موفقیت انجام شد!</h4>
                <p className="text-xs text-slate-500">پکیج {selectedPlanForCheckout.display_name} برای شما فعال گردید.</p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="bg-rose-50/60 border border-rose-100 p-4 rounded-2xl">
                  <div className="text-xs font-bold text-rose-600 mb-1">پکیج انتخابی</div>
                  <div className="font-black text-lg text-slate-900">{selectedPlanForCheckout.display_name}</div>
                  <div className="text-sm font-bold text-slate-700 mt-2">
                    {(selectedPlanForCheckout.price_tomans ?? 0).toLocaleString('fa-IR')} تومان / ماهانه
                  </div>
                </div>

                <div className="space-y-3 text-xs text-slate-600 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  <div className="flex justify-between">
                    <span>نام کاربر:</span>
                    <span className="font-bold text-slate-800">{user.name} ({user.city})</span>
                  </div>
                  <div className="flex justify-between">
                    <span>مدت اشتراک:</span>
                    <span className="font-bold text-slate-800">۳۰ روز کامل</span>
                  </div>
                </div>

                <button
                  onClick={confirmCheckout}
                  className="w-full bg-rose-500 hover:bg-rose-600 text-white font-bold py-3.5 rounded-2xl text-sm shadow-lg shadow-rose-500/20 transition-all flex items-center justify-center gap-2"
                >
                  <Shield className="w-4 h-4" />
                  <span>تایید و پرداخت آنلاین (شبیه‌ساز)</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
