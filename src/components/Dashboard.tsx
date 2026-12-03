import React, { useState, useEffect } from 'react';
import { 
  Flame, Zap, Trophy, BookOpen, MessageSquare, Calendar, Sparkles, 
  CheckCircle2, Lock, Play, ArrowRight, Volume2, Star, Coffee, 
  Smile, ShieldCheck, Heart, User, Check, RefreshCw
} from 'lucide-react';
import { UserProfile, Lesson, SubscriptionPlan, MentorSession } from '../types';
import { INITIAL_LESSONS, SUBSCRIPTION_PLANS, INITIAL_USER } from '../data/seed';

// Helper for currency formatting
const formatTomans = (amount: number) => {
  return (amount ?? 0).toLocaleString('fa-IR') + ' تومان';
};

export function Dashboard({ user = {}, lessons = [], onSelectLesson, onOpenAITutor, onOpenPricing, onOpenMentor }: { 
  user: UserProfile; 
  lessons: Lesson[]; 
  onSelectLesson: (lesson: Lesson) => void;
  onOpenAITutor: () => void;
  onOpenPricing: () => void;
  onOpenMentor: () => void;
}) {
  const completedCount = lessons.filter(l => l.completed).length;
  const progressPercent = Math.round((completedCount / (lessons.length || 1)) * 100);
  const nextLesson = lessons.find(l => !l.completed) || lessons[0];

  return (
    <div className="space-y-8 pb-16">
      {/* Top Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-l from-violet-600 via-purple-600 to-indigo-700 p-6 md:p-8 text-white shadow-xl">
        <div className="absolute -left-10 -bottom-10 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-xs font-medium backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-yellow-300 animate-pulse" />
              <span>پلتفرم تخصصی زبان آتوسا (اصفهان) • سطح {user.current_tier.toUpperCase()}</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              سلام، {user.name} عزیز! 👋 آماده‌ای امروز یه اصطلاح باحال یاد بگیری؟
            </h1>
            <p className="text-violet-100 text-sm md:text-base max-w-xl">
              کافه، فیلم و گپ‌وگفت روزمره؛ هر روز فقط ۵ دقیقه برای تسلط بر اصطلاحات واقعی انگلیسی.
            </p>
          </div>
          
          <div className="flex items-center gap-3 bg-black/20 p-3 rounded-2xl backdrop-blur-md border border-white/10">
            <img 
              src={user.avatar} 
              alt={user.name} 
              className="w-14 h-14 rounded-full object-cover border-2 border-yellow-400 shadow-md" 
            />
            <div>
              <div className="text-xs text-violet-200">امتیاز کل XP</div>
              <div className="text-lg font-black text-yellow-300 flex items-center gap-1">
                <Zap className="w-4 h-4 fill-yellow-300" />
                {user.xp} XP
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-violet-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center text-orange-500 font-bold">
            <Flame className="w-6 h-6 fill-orange-500 text-orange-500 animate-bounce" />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-800">{user.streak_days} روز</div>
            <div className="text-xs text-slate-500 font-medium">زنجیره مطالعه (Streak)</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm border border-violet-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-yellow-100 flex items-center justify-center text-yellow-600 font-bold">
            <Zap className="w-6 h-6 fill-yellow-500 text-yellow-600" />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-800">{user.xp}</div>
            <div className="text-xs text-slate-500 font-medium">امتیاز کسب شده</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm border border-violet-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-800">{completedCount} از {lessons.length}</div>
            <div className="text-xs text-slate-500 font-medium">درس‌های تکمیل شده</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm border border-violet-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-violet-100 flex items-center justify-center text-violet-600 font-bold">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <div className="text-lg font-black text-violet-600 uppercase">{user.current_tier}</div>
            <div className="text-xs text-slate-500 font-medium">پکیج فعلی شما</div>
          </div>
        </div>
      </div>

      {/* Main Grid: Today's Idiom Card + Quick AI & Mentor Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Today's Featured Lesson Card (2 cols) */}
        <div className="lg:col-span-2 bg-gradient-to-br from-white via-violet-50/40 to-white rounded-3xl p-6 md:p-8 border-2 border-violet-200/60 shadow-lg relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 left-0 w-32 h-32 bg-violet-200/30 rounded-full blur-3xl pointer-events-none"></div>
          
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-700 text-xs font-bold uppercase tracking-wide">
                اصطلاح روز • روز {nextLesson?.day_index || 1}
              </span>
              <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
                <Coffee className="w-3.5 h-3.5 text-amber-600" />
                محیط کافه و دوستی
              </span>
            </div>

            <div className="mb-6">
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight mb-2">
                {nextLesson?.idiom}
              </h2>
              <p className="text-violet-900 text-base md:text-lg font-semibold mb-3">
                {nextLesson?.persian_meaning}
              </p>
              <div className="bg-white/80 p-4 rounded-2xl border border-violet-100 text-slate-700 text-sm italic shadow-sm">
                "{nextLesson?.example}"
                <div className="text-xs text-slate-500 mt-1 not-italic font-normal">
                  ترجمه: {nextLesson?.example_persian}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-violet-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-slate-500 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              زمان تقریبی: ۵ دقیقه • شامل کوئیز و تمرین صوتی
            </div>
            
            <button
              onClick={() => onSelectLesson?.(nextLesson)}
              className="w-full sm:w-auto px-6 py-3.5 bg-violet-600 hover:bg-violet-700 text-white font-bold rounded-2xl shadow-lg shadow-violet-500/30 transition-all flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95"
            >
              <Play className="w-5 h-5 fill-white" />
              <span>شروع یادگیری امروز</span>
            </button>
          </div>
        </div>

        {/* Right Side: Quick Action AI Tutor & Mentor */}
        <div className="space-y-6">
          {/* Elli AI Card */}
          <div className="bg-gradient-to-br from-indigo-900 to-violet-900 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
            <div className="absolute -right-8 -top-8 w-32 h-32 bg-pink-500/20 rounded-full blur-2xl"></div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-pink-300" />
              </div>
              <div>
                <h3 className="font-bold text-lg"> Elli AI Tutor 🤖</h3>
                <p className="text-xs text-indigo-200">شبیه‌ساز مکالمه کافه و فیلم</p>
              </div>
            </div>
            <p className="text-xs text-indigo-100 mb-4 leading-relaxed">
              دوست داری با آتوسا توی کافه چت کنی و اصطلاحات رو تمرین کنی؟ هوش مصنوعی آماده‌ست!
            </p>
            <button
              onClick={onOpenAITutor}
              className="w-full py-3 bg-pink-500 hover:bg-pink-600 text-white font-bold rounded-xl shadow-md transition-all text-sm flex items-center justify-center gap-2"
            >
              <span>گفتگو با Elli AI</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Gold Mentor Booking Card */}
          <div className="bg-white rounded-3xl p-6 border border-amber-200 shadow-md relative overflow-hidden">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-700">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-slate-900">جلسه منتورینگ VIP 🥇</h3>
                <p className="text-xs text-amber-700 font-medium">پکیج گلد اختصاصی اصفهان</p>
              </div>
            </div>
            <p className="text-xs text-slate-600 mb-4 leading-relaxed">
              برنامه‌ریزی ماهانه، رفع اشکال و تمرین اصطلاحات پیشرفته با استاد اختصاصی.
            </p>
            <button
              onClick={onOpenMentor}
              className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl shadow-md transition-all text-sm flex items-center justify-center gap-2"
            >
              <span>رزرو جلسه منتور</span>
              <Calendar className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

      {/* Duolingo Style Learning Path / Lesson List */}
      <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-violet-100">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-black text-slate-900">مسیر یادگیری اصطلاحات (نقشه راه)</h3>
            <p className="text-xs text-slate-500 mt-0.5">هر روز یک پله جلوتر برای تسلط بر زبان انگلیسی روزمره</p>
          </div>
          <button 
            onClick={onOpenPricing}
            className="text-xs font-bold text-violet-600 hover:text-violet-700 bg-violet-50 px-3.5 py-2 rounded-xl transition-all"
          >
            مشاهده اشتراک‌ها (Bronze / Silver / Gold)
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {lessons.map((lesson, idx) => {
            const isCompleted = lesson.completed;
            const isCurrent = !isCompleted && (idx === 0 || lessons[idx - 1]?.completed);

            return (
              <div 
                key={lesson.id}
                onClick={() => onSelectLesson?.(lesson)}
                className={`cursor-pointer rounded-2xl p-5 border-2 transition-all flex flex-col justify-between relative overflow-hidden group ${
                  isCompleted 
                    ? 'bg-emerald-50/50 border-emerald-300 hover:border-emerald-400' 
                    : isCurrent
                    ? 'bg-violet-50 border-violet-500 shadow-md scale-[1.02]'
                    : 'bg-slate-50 border-slate-200 hover:border-slate-300 opacity-80'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-lg ${
                      isCompleted ? 'bg-emerald-200 text-emerald-800' : isCurrent ? 'bg-violet-200 text-violet-800' : 'bg-slate-200 text-slate-600'
                    }`}>
                      روز {lesson.day_index}
                    </span>

                    {isCompleted ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    ) : isCurrent ? (
                      <span className="w-3 h-3 rounded-full bg-violet-600 animate-pulse"></span>
                    ) : (
                      <Lock className="w-4 h-4 text-slate-400" />
                    )}
                  </div>

                  <h4 className="font-extrabold text-slate-900 text-base mb-1 group-hover:text-violet-600 transition-colors">
                    {lesson.idiom}
                  </h4>
                  <p className="text-xs text-slate-600 line-clamp-2 mb-4">
                    {lesson.persian_meaning}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200/60 flex items-center justify-between text-xs font-bold">
                  <span className={isCompleted ? 'text-emerald-700' : isCurrent ? 'text-violet-700' : 'text-slate-500'}>
                    {isCompleted ? 'تکمیل شده 🌟' : isCurrent ? 'درس امروز ▶' : 'قفل شده'}
                  </span>
                  <span className="text-slate-400">+۲۰ XP</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
