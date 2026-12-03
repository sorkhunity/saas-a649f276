import React, { useState } from 'react';
import { Lesson } from '../types';
import { CheckCircle2, Volume2, Sparkles, HelpCircle, BookOpen, MessageSquare, ArrowRight, ArrowLeft } from 'lucide-react';

interface LessonPlayerProps {
  lesson: Lesson;
  onComplete: (lessonId: string, xpEarned: number) => void;
  onBack: () => void;
}

export const LessonPlayer: React.FC<LessonPlayerProps> = ({ lesson = {}, onComplete, onBack }) => {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [isCompleted, setIsCompleted] = useState(lesson.completed);

  const handleQuizSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedOption === null) return;
    setShowExplanation(true);
    if (selectedOption === lesson.quiz_correct_index && !isCompleted) {
      setIsCompleted(true);
      onComplete?.(lesson.id, 50);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-fadeIn pb-16" dir="rtl">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-bold text-slate-700 hover:text-violet-600 bg-white px-4 py-2 rounded-2xl border border-slate-200 shadow-sm transition"
        >
          <ArrowRight className="h-4 w-4" />
          <span>بازگشت به فهرست درس‌ها</span>
        </button>
        <span className="text-xs font-bold text-violet-700 bg-violet-100 px-3.5 py-1.5 rounded-full">
          روز {lesson.day_index} • {lesson.category}
        </span>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-100 shadow-xl space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-pink-600 uppercase tracking-wider">اصطلاح روز (Idiom)</span>
            <h1 className="text-3xl font-black text-slate-900 mt-1">{lesson.idiom}</h1>
            <p className="text-lg font-bold text-violet-700 mt-1">{lesson.persian_meaning}</p>
          </div>
          <div className="h-14 w-14 rounded-2xl bg-violet-100 text-violet-600 flex items-center justify-center text-2xl shrink-0 shadow-inner">
            🫖
          </div>
        </div>

        {/* Meaning & Details */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
          <div className="text-xs font-bold text-slate-600">تعریف انگلیسی:</div>
          <p className="text-sm font-semibold text-slate-800">{lesson.meaning}</p>
        </div>

        {/* Examples */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-violet-50/60 border border-violet-100 space-y-1.5">
            <span className="text-xs font-bold text-violet-700">مثال انگلیسی:</span>
            <p className="text-sm font-medium text-slate-800">{lesson.example}</p>
          </div>
          <div className="p-4 rounded-2xl bg-pink-50/60 border border-pink-100 space-y-1.5">
            <span className="text-xs font-bold text-pink-700">ترجمه روان:</span>
            <p className="text-sm font-medium text-slate-800">{lesson.example_persian}</p>
          </div>
        </div>

        {/* Dialogue snippet */}
        <div className="p-4 rounded-2xl bg-gradient-to-l from-violet-600 to-indigo-700 text-white space-y-2 shadow-md">
          <div className="flex items-center gap-2 text-violet-200 text-xs font-bold">
            <MessageSquare className="h-4 w-4" />
            <span>مکالمه کوتاه با Elli:</span>
          </div>
          <p className="text-base font-bold italic">"{lesson.dialogue_line}"</p>
        </div>

        {/* Quiz Section */}
        <div className="border-t border-slate-100 pt-6 space-y-4">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-violet-600" />
            <h3 className="text-lg font-black text-slate-900">چالش و کوئیز روزانه</h3>
          </div>

          <form onSubmit={handleQuizSubmit} className="space-y-4">
            <p className="text-sm font-bold text-slate-800">{lesson.quiz_question}</p>

            <div className="space-y-2.5">
              {lesson.quiz_options.map((opt, idx) => (
                <label
                  key={idx}
                  className={`flex items-center gap-3 p-3.5 rounded-2xl border transition cursor-pointer ${
                    selectedOption === idx
                      ? 'border-violet-600 bg-violet-50 text-violet-900 font-bold'
                      : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <input
                    type="radio"
                    name="quiz_option"
                    checked={selectedOption === idx}
                    onChange={() => setSelectedOption(idx)}
                    className="h-4 w-4 text-violet-600 focus:ring-violet-500"
                  />
                  <span className="text-sm">{opt}</span>
                </label>
              ))}
            </div>

            {!showExplanation ? (
              <button
                type="submit"
                disabled={selectedOption === null}
                className={`w-full py-3.5 rounded-2xl font-bold transition shadow-md ${
                  selectedOption === null
                    ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    : 'bg-violet-600 text-white hover:bg-violet-700 shadow-violet-500/20'
                }`}
              >
                ثبت پاسخ و بررسی 🚀
              </button>
            ) : (
              <div className={`p-4 rounded-2xl border space-y-2 ${
                selectedOption === lesson.quiz_correct_index
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-amber-50 border-amber-200 text-amber-900'
              }`}>
                <div className="flex items-center gap-2 font-black text-sm">
                  {selectedOption === lesson.quiz_correct_index ? (
                    <>
                      <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                      <span>آفرین! پاسخ شما کاملاً درست بود (+۵۰ XP)</span>
                    </>
                  ) : (
                    <>
                      <span>پاسخ شما اشتباه بود. اشکالی نداره، تمرین کن!</span>
                    </>
                  )}
                </div>
                <p className="text-xs font-medium text-slate-700 leading-relaxed">{lesson.quiz_explanation}</p>
                <button
                  type="button"
                  onClick={onBack}
                  className="mt-3 w-full py-2.5 bg-white border border-slate-200 rounded-xl font-bold text-slate-800 hover:bg-slate-50 text-xs shadow-sm transition"
                >
                  بازگشت به فهرست روزها ✨
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};
