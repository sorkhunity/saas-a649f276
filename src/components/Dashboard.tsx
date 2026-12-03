import React from 'react';
import { Lesson, UserProfile } from '../types';
import { Flame, Award, Sparkles, BookOpen, MessageSquare, ArrowRight, CheckCircle2, Lock, Play, Star, Coffee, Headphones } from 'lucide-react';

interface DashboardProps {
  user: UserProfile;
  lessons: Lesson[];
  onStartLesson: (lesson: Lesson) => void;
  onOpenAITutor: () => void;
  onOpenPricing: () => void;
  onOpenMentor: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ user = {}, lessons = [], onStartLesson, onOpenAITutor, onOpenPricing, onOpenMentor }) => {
  const completedCount = lessons.filter(l => l.completed).length;
  const progressPercent = Math.round((completedCount / (lessons.length || 1)) * 100);
  const nextLesson = lessons.find(l => !l.completed) || lessons[0];

  return (
    <div className="space-y-8 pb-12">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-700 p-6 md:p-10 text-white shadow-xl">
        <div className="absolute -left-10 -bottom-10 h-64 w-64 rounded-full bg-white/10 blur-3xl pointer-events-none"></div>
        <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-pink-500/20 blur-2xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 text-xs font-medium backdrop-blur-md">
              <Sparkles className="h-4 w-4 text-amber-300 animate-pulse" />
              <span>سلام {user.name}! آماده‌ی یادگیری اصطلاح امروز؟ ✨</span>
            </div>
            <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight">
              روزهای کافه و یادگیری اصطلاحات واقعی انگلیسی
            </h1>
            <p className="text-violet-100 text-sm md:text-base">
              با روش اختصاصی FEE مثل دولینگو روزی یک اصطلاح کاربردی یاد بگیر، با Elli تمرین کن و آماده مهاجرت و صحبت توی کافه شو!
            </p>
          </div>

          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 self-stretch md:self-auto justify-around">
            <div className="flex items-center gap-3 px-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500 text-white shadow-lg">
                <Flame className="h-7 w-7 animate-bounce" />
              </div>
              <div>
                <div className="text-xs text-violet-200">استریک روزانه</div>
                <div className="text-xl font-bold">{user.streak_days} روز</div>
              </div>
            </div>

            <div className="h-10 w-px bg-white/20"></div>

            <div className="flex items-center gap-3 px-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pink-500 text-white shadow-lg">
                <Award className="h-7 w-7" />
              </div>
              <div>
                <div className="text-xs text-violet-200">امتیاز XP</div>
                <div className="text-xl font-bold">{user.xp}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats and Daily Goal Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-100 flex items-center justify-between">
          <div className="space-y-1">
            <div className="text-sm font-medium text-slate-500">پیشرفت کل دوره‌ی جاری</div>
            <div className="text-2xl font-bold text-slate-800">{completedCount} از {lessons.length} درس</div>
            <div className="text-xs text-emerald-600 font-medium">+{progressPercent}% تکمیل شده</div>
          </div>
          <div className="relative flex items-center justify-center h-16 w-16">
            <svg className="h-16 w-16 transform -rotate-90">
              <circle cx="32" cy="32" r="26" stroke="#f1f5f9" strokeWidth="6" fill="transparent" />
              <circle
                cx="32"
                cy="32"
                r="26"
                stroke="#7c3aed"
                strokeWidth="6"
                strokeDasharray={163.36}
                strokeDashoffset={163.36 - (163.36 * progressPercent) / 100}
                strokeLinecap="round"
                fill="transparent"
              />
            </svg>
            <span className="absolute text-xs font-bold text-violet-700">{progressPercent}%</span>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-100 flex items-center justify-between">
          <div className="space-y-1">
            <div className="text-sm font-medium text-slate-500">سطح اشتراک فعلی</div>
            <div className="text-xl font-bold text-slate-800 capitalize flex items-center gap-2">
              <span>{user.current_tier === 'gold' ? 'GOLD 🥇' : user.current_tier === 'silver' ? 'SILVER 🥈' : 'BRONZE 🥉'}</span>
            </div>
            <button onClick={onOpenPricing} className="text-xs text-violet-600 font-semibold hover:underline">
              ارتقای پکیج و امکانات ⚡
            </button>
          </div>
          <div className="h-12 w-12 rounded-2xl bg-violet-100 flex items-center justify-center text-violet-600">
            <Star className="h-6 w-6 fill-violet-600" />
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-100 flex items-center justify-between">
          <div className="space-y-1">
            <div className="text-sm font-medium text-slate-500">دستیار صوتی و منتور</div>
            <div className="text-lg font-bold text-slate-800">Elli AI آماده چت در کافه</div>
            <button onClick={onOpenAITutor} className="text-xs text-pink-600 font-semibold hover:underline">
              شروع مکالمه صوتی با هوش مصنوعی 🎧
            </button>
          </div>
          <div className="h-12 w-12 rounded-2xl bg-pink-100 flex items-center justify-center text-pink-600">
            <Headphones className="h-6 w-6" />
          </div>
        </div>
      </div>

      {/* Featured Next Lesson Card */}
      {nextLesson && (
        <div className="rounded-3xl bg-gradient-to-br from-slate-900 to-indigo-950 p-6 md:p-8 text-white shadow-xl relative overflow-hidden border border-indigo-500/20">
          <div className="absolute right-0 top-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-indigo-500/30 px-3 py-1 text-xs font-semibold text-indigo-300 border border-indigo-400/30">
                <Coffee className="h-3.5 w-3.5" />
                <span>درس روز شماره {nextLesson.day_index} • {nextLesson.category}</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-black text-white">
                {nextLesson.title}
              </h2>
              <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                {nextLesson.persian_meaning}
              </p>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-indigo-200 italic">
                "{nextLesson.example}" — ({nextLesson.example_persian})
              </div>
            </div>

            <button
              onClick={() => onStartLesson?.(nextLesson)}
              className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-pink-500 to-violet-600 text-white font-bold shadow-lg shadow-pink-500/30 hover:opacity-95 transition transform hover:scale-105 active:scale-95 shrink-0"
            >
              <Play className="h-5 w-5 fill-white" />
              <span>شروع درس امروز (+۵۰ XP)</span>
            </button>
          </div>
        </div>
      )}

      {/* Learning Path (Duolingo Style) */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-violet-600" />
            <span>مسیر یادگیری اصطلاحات روزانه (Duolingo Style)</span>
          </h3>
          <span className="text-xs text-slate-500">هر روز یک درس، استریک طلایی برقرار!</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {lessons.map((lesson, idx) => {
            const isCompleted = lesson.completed;
            const isNext = !isCompleted && (idx === 0 || lessons[idx - 1]?.completed);

            return (
              <div
                key={lesson.id}
                onClick={() => onStartLesson?.(lesson)}
                className={`group relative rounded-2xl p-5 border transition cursor-pointer flex flex-col justify-between ${
                  isCompleted
                    ? 'bg-emerald-50/50 border-emerald-200 hover:border-emerald-300 shadow-sm'
                    : isNext
                    ? 'bg-white border-violet-300 shadow-md ring-2 ring-violet-500/20'
                    : 'bg-slate-50 border-slate-200 opacity-80 hover:opacity-100'
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`h-11 w-11 rounded-2xl flex items-center justify-center font-bold text-sm shadow-inner ${
                        isCompleted
                          ? 'bg-emerald-500 text-white'
                          : isNext
                          ? 'bg-violet-600 text-white animate-pulse'
                          : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {isCompleted ? <CheckCircle2 className="h-6 w-6" /> : `0${lesson.day_index}`}
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-400">روز {lesson.day_index}</div>
                      <h4 className="font-bold text-slate-800 text-base">{lesson.idiom}</h4>
                    </div>
                  </div>

                  {isCompleted ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-[10px] font-bold text-emerald-700">
                      تکمیل‌شده ✓
                    </span>
                  ) : isNext ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-violet-100 px-2.5 py-1 text-[10px] font-bold text-violet-700">
                      درس امروز ⭐
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-200 px-2.5 py-1 text-[10px] font-medium text-slate-600">
                      قفل
                    </span>
                  )}
                </div>

                <p className="text-xs text-slate-600 mb-4 line-clamp-2">
                  {lesson.persian_meaning}
                </p>

                <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs">
                  <span className="text-slate-400 font-medium">#{lesson.category}</span>
                  <span className="font-bold text-violet-600 group-hover:translate-x-[-4px] transition flex items-center gap-1">
                    {isCompleted ? 'مرور درس' : 'شروع یادگیری'}
                    <ArrowRight className="h-3.5 w-3.5 rotate-180" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Gold Mentor Promo banner if not gold */}
      {user.current_tier !== 'gold' && (
        <div className="rounded-3xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 p-6 md:p-8 text-white shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-right">
            <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full inline-block">
              پکیج GOLD 🥇 ویژه آتوسا
            </span>
            <h3 className="text-xl md:text-2xl font-bold">
              منتور خصوصی زبان و جلسه آنلاین ماهانه
            </h3>
            <p className="text-amber-100 text-sm max-w-xl">
              اگر دوست داری مثل دانش‌آموزان برتر مدرسه غیرانتفاعی یک منتور اختصاصی داشته باشی که پیشرفتت رو هفته‌به‌هفته بررسی کنه، همین حالا پکیج Gold رو فعال کن!
            </p>
          </div>
          <button
            onClick={onOpenMentor}
            className="px-6 py-3.5 rounded-2xl bg-white text-amber-700 font-extrabold shadow-md hover:bg-amber-50 transition shrink-0"
          >
            مشاهده و رزرو جلسات منتورینگ 🎯
          </button>
        </div>
      )}
    </div>
  );
};
