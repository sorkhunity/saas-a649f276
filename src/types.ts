export interface UserProfile {
  id: string;
  name: string;
  email: string;
  streak_days: number;
  xp: number;
  current_tier: 'bronze' | 'silver' | 'gold';
  avatar: string;
  city: string;
}

export interface Lesson {
  id: string;
  day_index: number;
  title: string;
  idiom: string;
  meaning: string;
  persian_meaning: string;
  example: string;
  example_persian: string;
  dialogue_line: string;
  category: string;
  completed: boolean;
  quiz_question: string;
  quiz_options: string[];
  quiz_correct_index: number;
  quiz_explanation: string;
}

export interface SubscriptionPlan {
  id: string;
  tier_name: 'bronze' | 'silver' | 'gold';
  display_name: string;
  price_tomans: number;
  badge: string;
  tagline: string;
  description: string;
  features: string[];
  popular?: boolean;
}

export interface MentorSession {
  id: string;
  user_id: string;
  mentor_name: string;
  session_date: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  notes?: string;
}
