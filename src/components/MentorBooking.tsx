import React, { useState } from 'react';
import { Calendar, Clock, UserCheck, Video, CheckCircle2, ShieldAlert, Sparkles, Award } from 'lucide-react';
import { UserProfile, MentorSession } from '../types';

interface MentorBookingProps {
  user: UserProfile;
  sessions: MentorSession[];
  onBookSession: (session: Omit<MentorSession, 'id'>) => void;
  onUpgradeToGold: () => void;
}

export const MentorBooking: React.FC<MentorBookingProps> = ({ user = {}, sessions = [], onBookSession, onUpgradeToGold }) => {
  const isGold = user.current_tier === 'gold';

  const [selectedDate, setSelectedDate] = useState('۱۴۰۳/۰۸/۲۵');
  const [selectedTime, setSelectedTime] = useState('۱۸:۰۰');
  const [sessionTopic, setSessionTopic] = useState('بررسی اصطلاحات کافه و رفع اشکال مکالمه');
  const [successMessage, setSuccessMessage] = useState(false);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isGold) return;

    onBookSession?.({
      user_id: user.name,
      mentor_name: 'استاد سارا راد (ارشد آموزش زبان - متخصص نوجوانان)',
      session_date: `${selectedDate} - ساعت ${selectedTime}`,
      status: 'upcoming',
      notes: sessionTopic
    });

    setSuccessMessage(true);
    setTimeout(() => setSuccessMessage(false), 4000);
  };

  const availableSlots = [
    { date: '۱۴۰۳/۰۸/۲۵', time: '۱۸:۰۰', day: 'پنج‌شنبه' },
    { date: '۱۴۰۳/۰۸/۲۶', time: '۱۷:۳۰', day: 'جمعه' },
    { date: '۱۴۰۳/۰۸/۲۸', time: '۱۹:۰۰', day: 'یکشنبه' },
    { date: '۱۴۰۳/۰۸/۳۰', time: '۱۸:۳۰', day: 'سه‌شنبه' }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="absolute -left-10 -bottom-10 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="space-y-2 text-center md:text-start z-10">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-bold text-amber-100">
            <Award className="h-3.5 w-3.5 text-yellow-200" />
            <span>پکیج طلایی (GOLD VIP) 🥇</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black">منتور اختصاصی زبان شما</h2>
          <p className="text-amber-100 text-xs sm:text-sm max-w-lg">
            برنامه‌ریزی شخصی ماهانه، بررسی هفتگی پیشرفت و جلسه آنلاین خصوصی با استاد سارا راد.
          </p>
        </div>
        <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/20 z-10">
          <div className="h-12 w-12 rounded-full bg-amber-400 text-amber-950 font-black text-xl flex items-center justify-center shadow-md">
            👩‍🏫
          </div>
          <div>
            <div className="text-xs font-bold text-white">استاد سارا راد</div>
            <div className="text-[10px] text-amber-200 font-medium">ارشد آموزش زبان انگلیسی</div>
          </div>
        </div>
      </div>

      {!isGold && (
        <div className="p-6 rounded-3xl bg-amber-50 border-2 border-amber-300 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-md">
              <ShieldAlert className="h-6 w-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-amber-900">شما در حال حاضر کاربر پکیج {user.current_tier.toUpperCase()} هستید</h4>
              <p className="text-xs text-amber-800 mt-0.5">
                برای رزرو جلسات خصوصی با منتور و دریافت برنامه‌ریزی اختصاصی ماهانه، پکیج خود را به GOLD ارتقا دهید.
              </p>
            </div>
          </div>
          <button
            onClick={onUpgradeToGold}
            className="px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-2xl shadow-md transition shrink-0"
          >
            ارتقا به پکیج Gold 🥇
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Booking Form / Selector */}
        <div className={`md:col-span-2 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6 ${!isGold ? 'opacity-60 pointer-events-none' : ''}`}>
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
              <Calendar className="h-5 w-5 text-amber-500" />
              رزرو جلسه آنلاین ماهانه
            </h3>
            <span className="text-xs bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full font-bold">
              یک جلسه رایگان در این ماه
            </span>
          </div>

          {successMessage && (
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2 animate-fadeIn">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              جلسه مشاوره با موفقیت رزرو شد! جزئیات به ایمیل و پنل شما اضافه گردید.
            </div>
          )}

          <form onSubmit={handleBookingSubmit} className="space-y-5">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700">انتخاب زمان آزاد استاد:</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {availableSlots.map((slot, i) => {
                  const isSelected = selectedDate === slot.date && selectedTime === slot.time;
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => {
                        setSelectedDate(slot.date);
                        setSelectedTime(slot.time);
                      }}
                      className={`p-3.5 rounded-2xl border text-start transition flex items-center justify-between ${
                        isSelected
                          ? 'bg-amber-50 border-amber-500 shadow-sm ring-2 ring-amber-500/20'
                          : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Clock className={`h-4 w-4 ${isSelected ? 'text-amber-600' : 'text-slate-400'}`} />
                        <div>
                          <div className={`text-xs font-bold ${isSelected ? 'text-amber-900' : 'text-slate-800'}`}>
                            {slot.day} - {slot.date}
                          </div>
                          <div className="text-[10px] text-slate-500">ساعت {slot.time}</div>
                        </div>
                      </div>
                      <div className={`h-4 w-4 rounded-full border flex items-center justify-center ${
                        isSelected ? 'border-amber-600 bg-amber-600 text-white' : 'border-slate-300'
                      }`}>
                        {isSelected && <span className="h-1.5 w-1.5 rounded-full bg-white"></span>}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700">موضوع یا سوال اصلی جلسه:</label>
              <input
                type="text"
                value={sessionTopic}
                onChange={(e) => setSessionTopic(e.target.value)}
                placeholder="مثلاً: اشکال در تلفظ کلمات کافه و برنامه‌ریزی امتحانات مدرسه"
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-xs focus:outline-none focus:border-amber-500"
                required
              />
            </div>

            <button
              type="submit"
              disabled={!isGold}
              className="w-full py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm shadow-md transition flex items-center justify-center gap-2"
            >
              <Video className="h-4 w-4" />
              <span>تایید و ثبت نهایی رزرو جلسه</span>
            </button>
          </form>
        </div>

        {/* Upcoming Sessions Sidebar */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-3">
              <UserCheck className="h-4 w-4 text-amber-500" />
              جلسات رزرو شده ({sessions.length})
            </h4>

            {sessions.length === 0 ? (
              <div className="text-center py-6 text-slate-400 text-xs">
                هنوز جلسه‌ای رزرو نکرده‌اید.
              </div>
            ) : (
              <div className="space-y-3">
                {sessions.map(s => (
                  <div key={s.id} className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200/60 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-amber-900">{s.mentor_name}</span>
                      <span className="text-[10px] bg-amber-200 text-amber-900 px-2 py-0.5 rounded-full font-bold">
                        {s.status === 'upcoming' ? 'تایید شده' : 'انجام شده'}
                      </span>
                    </div>
                    <div className="text-xs text-slate-600 flex items-center gap-1.5">
                      <Clock className="h-3 w-3 text-amber-600" />
                      <span>{s.session_date}</span>
                    </div>
                    {s.notes && (
                      <div className="text-[11px] text-slate-500 bg-white/80 p-2 rounded-xl border border-amber-100">
                        موضوع: {s.notes}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="p-5 rounded-3xl bg-slate-900 text-white space-y-3 shadow-lg">
            <div className="text-xs text-amber-400 font-bold">پشتیبانی اختصاصی VIP</div>
            <p className="text-xs text-slate-300 leading-relaxed">
              کاربران پکیج Gold می‌توانند در هر زمان از طریق تلگرام یا واتس‌اپ با منتور خود در ارتباط باشند.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
