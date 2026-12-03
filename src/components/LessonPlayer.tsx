import React, { useState } from 'react';
import { Lesson } from '../types';
import { Volume2, CheckCircle2, ArrowRight, ArrowLeft, Award, Sparkles, HelpCircle, RefreshCw } from 'lucide-react';

interface LessonPlayerProps {
  lesson: Lesson;
  onComplete: (lessonId: string, xpEarned: number) => void;
  onBack: () => void;
}

export const LessonPlayer: React.FC<LessonPlayerProps> = ({ lesson = {}, onComplete, onBack }) => {
  const [step, setStep] = useState<number>(1); // 1: Intro, 2: Meaning & Example, 3: Dialogue, 4: Quiz
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [completedAwarded, setCompletedAwarded] = useState<boolean>(lesson.completed);

  const handlePlayAudio = () => {
    setIsPlayingAudio(true);
    setTimeout(() => {
      setIsPlayingAudio(false);
    }, 1500);
  };

  const handleCheckQuiz = () => {
    if (selectedOption === null) return;
    const correct = selectedOption === lesson.quiz_correct_index;
    setIsCorrect(correct);
    if (correct && !completedAwarded) {
      setCompletedAwarded(true);
      onComplete?.(lesson.id, 50);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-16">
      {/* Top Header & Progress */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold transition"
        >
          <ArrowRight className="h-4 w-4" />
          <span>بازگشت به داشبورد</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-violet-600 bg-violet-100 px-3 py-1 rounded-full">
            روز {lesson.day_index} • {lesson.category}
          </span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
        <div
          className="bg-gradient-to-r from-violet-600 to-pink-500 h-full transition-all duration-300"
          style={{ width: `${(step / 4) * 100}%` }}
        ></div>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-slate-100 space-y-6">
        {step === 1 && (
          <div className="space-y-6 text-center py-4">
            <div className="inline-flex h-20 w-20 items-center justify-center rounded-3xl bg-violet-100 text-violet-600 text-3xl shadow-inner mx-auto">
              ☕
            </div>
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-pink-600 bg-pink-50 px-3 py-1 rounded-full">
                اصطلاح امروز
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
                {lesson.idiom}
              </h2>
              <p className="text-slate-600 text-base md:text-lg max-w-md mx-auto">
                {lesson.persian_meaning}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between max-w-md mx-auto">
              <div className="text-right">
                <div className="text-xs font-medium text-slate-400">تلفظ صوتی و استماع</div>
                <div className="text-sm font-bold text-slate-700">با صدای طبیعی Elli AI</div>
              </div>
              <button
                onClick={handlePlayAudio}
                disabled={isPlayingAudio}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 text-white font-bold hover:bg-violet-700 transition shadow-md disabled:opacity-50"
              >
                <Volume2 className={`h-5 w-5 ${isPlayingAudio ? 'animate-spin' : ''}`} />
                <span>{isPlayingAudio ? 'در حال پخش...' : 'گوش دادن'}</span>
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 py-2">
            <div className="space-y-2 text-center">
              <h3 className="text-2xl font-bold text-slate-900">معنی دقیق و مثال کاربردی</h3>
              <p className="text-slate-600 text-sm">چطور از این اصطلاح در کافه یا مدرسه استفاده کنیم؟</p>
            </div>

            <div className="p-5 rounded-2xl bg-violet-50 border border-violet-100 space-y-3">
              <div className="text-xs font-bold text-violet-700 uppercase">معنی انگلیسی</div>
              <p className="text-slate-800 font-medium text-base">{lesson.meaning}</p>
            </div>

            <div className="p-5 rounded-2xl bg-pink-50 border border-pink-100 space-y-3">
              <div className="text-xs font-bold text-pink-700 uppercase">مثال در جمله</div>
              <p className="text-slate-900 font-bold italic text-base">"{lesson.example}"</p>
              <p className="text-slate-600 text-sm">{lesson.example_persian}</p>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 py-2">
            <div className="space-y-2 text-center">
              <h3 className="text-2xl font-bold text-slate-900">مکالمه کوتاه کافه (Cafe Dialogue)</h3>
              <p className="text-slate-600 text-sm">ببینید این اصطلاح چطور بین دوستان استفاده میشه</p>
            </div>

            <div className="rounded-2xl bg-slate-900 text-white p-6 space-y-4 shadow-lg">
              <div className="flex items-center gap-2 text-xs text-indigo-400 font-semibold border-b border-slate-800 pb-2">
                <Sparkles className="h-4 w-4" />
                <span>سناریوی کافه اصفهان با آتوسا و دوستان</span>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <div className="h-8 w-8 rounded-full bg-pink-500 flex items-center justify-center font-bold shrink-0">
                    F
                  </div>
                  <div className="bg-slate-800 p-3.5 rounded-2xl rounded-tr-none text-slate-100">
                    {lesson.dialogue_line}
                  </div>
                </div>

                <div className="flex items-start gap-3 justify-end">
                  <div className="bg-violet-600 p-3.5 rounded-2xl rounded-tl-none text-white">
                    I'm ready! Let's talk about it. ({lesson.idiom}!)
                  </div>
                  <div className="h-8 w-8 rounded-full bg-violet-400 flex items-center justify-center font-bold shrink-0 text-slate-900">
                    A
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6 py-2">
            <div className="space-y-2 text-center">
              <span className="text-xs font-bold text-violet-600 bg-violet-100 px-3 py-1 rounded-full">
                آزمون سریع کوئیز
              </span>
              <h3 className="text-xl md:text-2xl font-bold text-slate-900">
                {lesson.quiz_question}
              </h3>
            </div>

            <div className="space-y-3">
              {lesson.quiz_options.map((option, idx) => {
                const isSelected = selectedOption === idx;
                const isTheCorrect = idx === lesson.quiz_correct_index;
                let btnStyle = 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100';

                if (isCorrect !== null) {
                  if (isTheCorrect) {
                    btnStyle = 'bg-emerald-100 border-emerald-500 text-emerald-900 font-bold';
                  } else if (isSelected && !isCorrect) {
                    btnStyle = 'bg-rose-100 border-rose-500 text-rose-900';
                  }
                } else if (isSelected) {
                  btnStyle = 'bg-violet-100 border-violet-500 text-violet-900 font-bold';
                }

                return (
                  <button
                    key={idx}
                    onClick={() => isCorrect === null && setSelectedOption(idx)}
                    className={`w-full text-right p-4 rounded-2xl border transition flex items-center justify-between ${btnStyle}`}
                  >
                    <span className="text-sm md:text-base">{option}</span>
                    <span className="h-6 w-6 rounded-full border border-slate-300 flex items-center justify-center text-xs font-bold">
                      {idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>

            {isCorrect !== null && (
              <div className={`p-4 rounded-2xl text-sm ${isCorrect ? 'bg-emerald-50 border border-emerald-200 text-emerald-800' : 'bg-rose-50 border border-rose-200 text-rose-800'}`}>
                <div className="font-bold flex items-center gap-2 mb-1">
                  {isCorrect ? <CheckCircle2 className="h-5 w-5 text-emerald-600" /> : <HelpCircle className="h-5 w-5 text-rose-600" />}
                  <span>{isCorrect ? 'آفرین! پاسخ کاملاً درست بود 🎉 (+50 XP)' : 'اشکالی نداره، دوباره تلاش کن!'}</span>
                </div>
                <p className="text-xs text-slate-600">{lesson.quiz_explanation}</p>
              </div>
            )}
          </div>
        )}

        {/* Navigation Footer */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-100">
          <button
            onClick={() => {
              if (step > 1) setStep(step - 1);
            }}
            disabled={step === 1}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-semibold hover:bg-slate-50 transition disabled:opacity-40"
          >
            <ArrowRight className="h-4 w-4" />
            <span>مرحله قبل</span>
          </button>

          {step < 4 ? (
            <button
              onClick={() => setStep(step + 1)}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-violet-600 text-white font-bold hover:bg-violet-700 transition shadow-md"
            >
              <span>مرحله بعد</span>
              <ArrowLeft className="h-4 w-4" />
            </button>
          ) : (
            <button
              onClick={handleCheckQuiz}
              disabled={selectedOption === null}
              className="flex items-center gap-2 px-8 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold hover:opacity-95 transition shadow-lg disabled:opacity-50"
            >
              <CheckCircle2 className="h-5 w-5" />
              <span>ثبت پاسخ و تکمیل درس</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
