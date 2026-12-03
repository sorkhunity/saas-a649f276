import { Lesson, SubscriptionPlan } from '../types';

export const INITIAL_LESSONS: Omit<Lesson, 'id'>[] = [
  {
    day_index: 1,
    title: 'Spill the tea 🫖',
    idiom: 'Spill the tea',
    meaning: 'To share gossip or reveal secret information.',
    persian_meaning: 'لو دادنِ راز یا تعریف کردن شایعات و اخبار داغ دوستانه!',
    example: 'Come on, sit at the cafe and spill the tea about the new movie!',
    example_persian: 'یالله، بیا تو کافه بشین و اخبار داغ فیلم جدید رو برامون تعریف کن!',
    dialogue_line: 'Hey Atousa, what happened yesterday? Spill the tea!',
    category: 'cafe & friends',
    completed: false,
    quiz_question: 'وقتی دوستتون میگه "Spill the tea"، از شما چی میخواد؟',
    quiz_options: [
      'برایش چای بیایید',
      'اخبار داغ و شایعات رو تعریف کنید',
      'کتابتون رو باز کنید',
      'سریع برید خونه'
    ],
    quiz_correct_index: 1,
    quiz_explanation: 'اصطلاح Spill the tea دقیقاً یعنی تعریف کردن اخبار و رازهای داغ در جمع صمیمی.'
  },
  {
    day_index: 2,
    title: 'Hit the books 📚',
    idiom: 'Hit the books',
    meaning: 'To begin studying hard, especially for an exam.',
    persian_meaning: 'جدی درس خواندن و سراغ کتاب رفتن با تمام تمرکز.',
    example: 'I have a big English test tomorrow, so I need to hit the books tonight.',
    example_persian: 'فردا امتحان بزرگ زبان دارم، برای همین امشب باید بشینم جدی درس بخونم.',
    dialogue_line: 'Sorry I cannot come to the cafe today, I have to hit the books.',
    category: 'study & school',
    completed: false,
    quiz_question: 'اصطلاح Hit the books به چه کاری اشاره داره؟',
    quiz_options: [
      'زدن روی جلد کتاب با دست',
      'کتاب خریدن از کتابفروشی',
      'شروع مطالعه جدی و سخت',
      'پاره کردن صفحات کتاب'
    ],
    quiz_correct_index: 2,
    quiz_explanation: 'وقتی میگید Hit the books یعنی وقتشه با تمرکز بالا درس بخونید.'
  },
  {
    day_index: 3,
    title: 'Bite the bullet ☕',
    idiom: 'Bite the bullet',
    meaning: 'To force yourself to do something difficult or unpleasant.',
    persian_meaning: 'دندان روی جگر گذاشتن و تحمل یک کار سخت یا ناخوشایند.',
    example: 'Speaking English in front of the whole class is scary, but I have to bite the bullet.',
    example_persian: 'حرف زدن انگلیسی جلوی همه کلاس ترسناکه، اما باید دندان روی جگر بذارم و انجامش بدم.',
    dialogue_line: 'Just bite the bullet and order in English at the coffee shop!',
    category: 'daily life',
    completed: false,
    quiz_question: 'معنی دقیق اصطلاح Bite the bullet چیه؟',
    quiz_options: [
      'گاز زدن گلوله فلزی',
      'انجام دادن یک کار سخت و ناخوشایند ولی ضروری',
      'شلیک با تفنگ در بازی ویدیویی',
      'خوردن قهوه تلخ'
    ],
    quiz_correct_index: 1,
    quiz_explanation: 'این اصطلاح برای وقتاییه که یه کار ترسناک یا سخت رو باید شجاعانه پشت سر بذارید.'
  },
  {
    day_index: 4,
    title: 'Piece of cake 🍰',
    idiom: 'Piece of cake',
    meaning: 'Something very easy to do.',
    persian_meaning: 'مثل آب خوردن، خیلی ساده و راحت.',
    example: 'Don’t worry about the daily vocabulary quiz, it is a piece of cake!',
    example_persian: 'نگران کوئیز لغات روزانه نباش، مثل آب خوردنه!',
    dialogue_line: 'Was the English listening test hard? No, a piece of cake!',
    category: 'confidence',
    completed: false,
    quiz_question: 'وقتی کاری "Piece of cake" هست یعنی چه طوره؟',
    quiz_options: [
      'مثل کیک تولد شیرینه',
      'خیلی سخت و پیچیدست',
      'خیلی آسون و راحته',
      'باید توی کافه بخوریمش'
    ],
    quiz_correct_index: 2,
    quiz_explanation: 'کیک تکه کردن کار ساده ایست؛ بنابراین Piece of cake یعنی خیلی آسان.'
  },
  {
    day_index: 5,
    title: 'Break a leg 🎭',
    idiom: 'Break a leg',
    meaning: 'Good luck! (Often used before performing or presenting).',
    persian_meaning: 'موفق باشی! (به‌ویژه قبل از اجرا یا ارائه).',
    example: 'Break a leg on your English presentation at school today!',
    example_persian: 'امروز تو ارائه انگلیسی مدرسه بترکون و موفق باشی!',
    dialogue_line: 'Break a leg at your speaking test with Elli AI!',
    category: 'encouragement',
    completed: false,
    quiz_question: 'چرا به کسی میگیم Break a leg؟',
    quiz_options: [
      'برای اینکه پاش بشکنه',
      'برای آرزوی موفقیت در اجرا یا امتحان',
      'برای دعوت به پیاده‌روی',
      'برای تشویق توی کافه'
    ],
    quiz_correct_index: 1,
    quiz_explanation: 'یک اصطلاح معروف هنری و تئاتری برای آرزوی شانس و موفقیت بزرگ.'
  }
];

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'plan_bronze',
    tier_name: 'bronze',
    display_name: 'BRONZE 🥉',
    price_tomans: 500000,
    badge: 'پایه و مستقل',
    tagline: 'Learn at your own pace.',
    description: 'برای زبان‌آموزانی که می‌خواهند با برنامه و به‌صورت مستقل یاد بگیرند.',
    features: [
      'دسترسی به کتابخانه آموزشی Elli',
      'ویدئوهای آموزشی سطح‌بندی‌شده',
      'آموزش گرامر و واژگان روزمره',
      'اصطلاحات و مکالمات کاربردی کافه و فیلم',
      'تمرین و آزمون پایان درس با پاسخ تشریحی',
      'ذخیره و پیگیری پیشرفت روزانه'
    ],
    popular: false
  },
  {
    id: 'plan_silver',
    tier_name: 'silver',
    display_name: 'SILVER 🥈',
    price_tomans: 1200000,
    badge: 'هوش مصنوعی پیشرفته ✨',
    tagline: 'Learn smarter with AI.',
    description: 'برای زبان‌آموزانی که می‌خواهند علاوه بر آموزش، با هوش مصنوعی تمرین کنند.',
    features: [
      'تمام امکانات پکیج Bronze',
      'Elli AI Tutor اختصاصی ۲۴ ساعته',
      'مکالمه صوتی و متنی با هوش مصنوعی',
      'شبیه‌سازی موقعیت‌های واقعی (کافه، خرید، سینما)',
      'تصحیح هوشمند گرامر و Writing',
      'بررسی تلفظ و ارائه بازخورد صوتی',
      'آزمون تعیین سطح و پیشنهاد تمرین اختصاصی'
    ],
    popular: true
  },
  {
    id: 'plan_gold',
    tier_name: 'gold',
    display_name: 'GOLD 🥇',
    price_tomans: 2500000,
    badge: 'ویژه و VIP 👑',
    tagline: 'Your goals. Your mentor. Your success.',
    description: 'برای زبان‌آموزانی که به یک مسیر اختصاصی و همراهی انسانی نیاز دارند.',
    features: [
      'تمام امکانات پکیج Silver',
      'منتور اختصاصی زبان (پشتیبانی مستقیم)',
      'برنامه‌ریزی شخصی ماهانه متناسب با مدرسه',
      'یک جلسه آنلاین اختصاصی در ماه',
      'بررسی هفتگی پیشرفت و اهداف آموزشی',
      'بازخورد اختصاصی تمرین‌ها و رفع اشکال',
      'اولویت ویژه در پشتیبانی فنی و آموزشی'
    ],
    popular: false
  }
];

export const INITIAL_USER = {
  name: 'آتوسا',
  email: 'atousa.esf@fee-english.ir',
  streak_days: 12,
  xp: 1420,
  current_tier: 'silver' as const,
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
  city: 'اصفهان'
};
