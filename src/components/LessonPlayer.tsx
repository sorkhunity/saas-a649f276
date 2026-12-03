import React, { useState } from 'react';
import { Lesson } from '../types';
import { 
  Sparkles, Volume2, ArrowRight, ArrowLeft, CheckCircle2, 
  HelpCircle, BookOpen, Coffee, Award, Play, RotateCcw, Send
} from 'lucide-react';

interface LessonPlayerProps {
  lesson: Lesson;
  onComplete: (lessonId: string) => void;
  onBack: () => void;
}

export const LessonPlayer: React.FC<LessonPlayerProps> = ({ lesson = {}, onComplete, onBack }) => {
  const [step, setStep] = useState<'intro' | 'example' | 'quiz'>('intro');
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const handlePlayAudio = () => {
    setIsPlayingAudio(true);
    // Simulate speech synthesis or audio playback
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(lesson.idiom + '. ' + lesson.example);
      utterance.lang = 'en-US';
      utterance.onend = () => setIsPlayingAudio(false);
      window.speechSynthesis.speak(utterance);
    } else {
      setTimeout(() => setIsPlayingAudio(false), 2000);
    }
  };

  const handleQuizSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedOption === null) return;
    setShowExplanation(true);
    if (selectedOption === lesson.quiz_correct_index && !lesson.completed) {
      onComplete?.(lesson.id);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12 animate-fade-in">
      {/* Top Navigation / Breadcrumb */}
      <div className="flex items-center justify-between bg-white dark:bg-slate-900 px-6 py-4 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-indigo-600 transition"
        >
          <ArrowRight className="h-4 w-4" />
          <span>بازگشت به فهرست روزها</span>
        </button>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
            <Sparkles className="h-3.5 w-3.5" />
            روز {lesson.day_index} از برنامه FEE
          </span>
        </div>
      </div>

      {/* Main Lesson Card */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-xl overflow-hidden">
        {/* Header Banner */}
        <div className="bg-gradient-to-r from-indigo-600 to-violet-700 p-8 text-white relative overflow-hidden">
          <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-2">
              <span className="inline-block px-3 py-1 rounded-lg bg-white/20 backdrop-blur-md text-xs font-semibold tracking-wide uppercase">
                {lesson.category}
              </span>
              <h1 className="text-2xl md:text-3xl font-black tracking-tight">{lesson.idiom}</h1>
              <p className="text-indigo-100 text-sm max-w-lg font-medium">{lesson.persian_meaning}</p>
            </div>
            
            <button
              onClick={handlePlayAudio}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-sm backdrop-blur-md transition shadow-lg ${
                isPlayingAudio ? 'bg-amber-400 text-slate-900 scale-105' : 'bg-white/20 hover:bg-white/30 text-white'
              }`}
            >
              <Volume2 className={`h-5 w-5 ${isPlayingAudio ? 'animate-bounce' : ''}`} />
              <span>{isPlayingAudio ? 'در حال پخش تلفظ...' : 'پخش تلفظ صوتی'}</span>
            </button>
          </div>
        </div>

        {/* Steps tabs */}
        <div className="flex border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 p-2 gap-2">
          <button
            onClick={() => setStep('intro')}
            className={`flex-1 py-3 px-4 rounded-2xl text-xs md:text-sm font-bold transition flex items-center justify-center gap-2 ${
              step === 'intro' ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <BookOpen className="h-4 w-4" />
            <span>۱. معنی و مفهوم</span>
          </button>
          <button
            onClick={() => setStep('example')}
            className={`flex-1 py-3 px-4 rounded-2xl text-xs md:text-sm font-bold transition flex items-center justify-center gap-2 ${
              step === 'example' ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Coffee className="h-4 w-4" />
            <span>۲. مثال کافه و مکالمه</span>
          </button>
          <button
            onClick={() => setStep('quiz')}
            className={`flex-1 py-3 px-4 rounded-2xl text-xs md:text-sm font-bold transition flex items-center justify-center gap-2 ${
              step === 'quiz' ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <HelpCircle className="h-4 w-4" />
            <span>۳. کوئیز و تمرین</span>
          </button>
        </div>

        {/* Step Content */}
        <div className="p-6 md:p-8 space-y-6">
          {step === 'intro' && (
            <div className="space-y-6 animate-fade-in">
              <div className="bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/50 rounded-2xl p-6 space-y-3">
                <h3 className="text-sm font-black text-indigo-900 dark:text-indigo-300 uppercase tracking-wider flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-indigo-600" />
                  تعریف اصطلاح به انگلیسی
                </h3>
                <p className="text-lg font-bold text-slate-800 dark:text-slate-100">{lesson.meaning}</p>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">توضیح به زبان ساده (آتوسا طوری!)</h4>
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
                  {lesson.persian_meaning} این اصطلاح دقیقا همون چیزیه که توی کافه یا فیلم‌های مدرن آمریکایی بین جوون‌ها رد و بدل میشه.
                </p>
              </div>

              <div className="flex justify-end pt-4">
                <button
                  onClick={() => setStep('example')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold text-sm shadow-lg shadow-indigo-600/20 transition"
                >
                  <span>بعدی: مثال کاربردی در کافه</span>
                  <ArrowLeft className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {step === 'example' && (
            <div className="space-y-6 animate-fade-in">
              <div className="space-y-4">
                <div className="p-5 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 space-y-2">
                  <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">مثال انگلیسی</span>
                  <p className="text-base font-bold text-slate-900 dark:text-white">&ldquo;{lesson.example}&rdquo;</p>
                  <p className="text-xs text-slate-500 font-medium pt-1 border-t border-slate-200 dark:border-slate-700">ترجمه: {lesson.example_persian}</p>
                </div>

                <div className="p-5 rounded-2xl border border-indigo-100 dark:border-indigo-900/50 bg-indigo-50/30 dark:bg-indigo-950/20 space-y-2">
                  <span className="text-xs font-bold text-indigo-700 dark:text-indigo-300 uppercase tracking-wider flex items-center gap-1.5">
                    <Coffee className="h-4 w-4" />
                    سناریوی مکالمه در کافه با دوستان
                  </span>
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-200 italic">&ldquo;{lesson.dialogue_line}&rdquo;</p>
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  onClick={() => setStep('intro')}
                  className="inline-flex items-center gap-2 px-5 py-3 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 text-slate-700 dark:text-slate-300 rounded-2xl font-bold text-sm transition"
                >
                  <ArrowRight className="h-4 w-4" />
                  <span>قبلی</span>
                </button>
                <button
                  onClick={() => setStep('quiz')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold text-sm shadow-lg shadow-indigo-600/20 transition"
                >
                  <span>بعدی: تست کوئیز هوشمند</span>
                  <ArrowLeft className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {step === 'quiz' && (
            <form onSubmit={handleQuizSubmit} className="space-y-6 animate-fade-in">
              <div className="space-y-3">
                <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">کوئیز روزانه FEE</span>
                <h3 className="text-lg font-black text-slate-900 dark:text-white">{lesson.quiz_question}</h3>
              </div>

              <div className="space-y-3">
                {lesson.quiz_options.map((opt, idx) => (
                  <label
                    key={idx}
                    className={`flex items-center gap-3 p-4 rounded-2xl border cursor-pointer transition ${
                      selectedOption === idx
                        ? 'border-indigo-600 bg-indigo-50/60 dark:bg-indigo-950/40 text-indigo-900 dark:text-indigo-200 shadow-sm'
                        : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="quiz_option"
                      checked={selectedOption === idx}
                      onChange={() => setSelectedOption(idx)}
                      className="h-4 w-4 text-indigo-600 focus:ring-indigo-500"
                    />
                    <span className="text-sm font-semibold">{opt}</span>
                  </label>
                ))}
              </div>

              {!showExplanation ? (
                <button
                  type="submit"
                  disabled={selectedOption === null}
                  className={`w-full py-4 rounded-2xl font-bold transition shadow-md flex items-center justify-center gap-2 ${
                    selectedOption === null
                      ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                      : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-500/20'
                  }`}
                >
                  <span>ثبت پاسخ و بررسی</span>
                  <Sparkles className="h-4 w-4" />
                </button>
              ) : (
                <div className={`p-5 rounded-2xl border space-y-3 ${
                  selectedOption === lesson.quiz_correct_index
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900 text-emerald-900 dark:text-emerald-200'
                    : 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-900 text-amber-900 dark:text-amber-200'
                }`}>
                  <div className="flex items-center gap-2 font-black text-sm">
                    {selectedOption === lesson.quiz_correct_index ? (
                      <>
                        <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                        <span>آفرین! پاسخ شما کاملاً درست بود (+۵۰ XP کسب کردی!)</span>
                      </>
                    ) : (
                      <>
                        <HelpCircle className="h-5 w-5 text-amber-600" />
                        <span>پاسخ شما نادرست بود. اشکالی نداره، تمرین کن!</span>
                      </>
                    )}
                  </div>
                  <p className="text-xs font-medium text-slate-700 dark:text-slate-300 leading-relaxed">{lesson.quiz_explanation}</p>
                  <button
                    type="button"
                    onClick={onBack}
                    className="mt-3 w-full py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-slate-800 dark:text-slate-200 hover:bg-slate-50 text-xs shadow-sm transition flex items-center justify-center gap-2"
                  >
                    <span>بازگشت به فهرست روزهای آموزش FEE</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
