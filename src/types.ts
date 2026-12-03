export interface UserProfile {
  id: string;
  name: string;
  age: number;
  city: string;
  school: string;
  streak_days: number;
  xp: number;
  current_tier: 'bronze' | 'silver' | 'gold';
  avatar_url: string;
}

export interface Lesson {
  id: string;
  day_number: number;
  title: string;
  idiom: string;
  persian_meaning: string;
  scenario: string;
  example_en: string;
  example_fa: string;
  audio_accent?: string;
  quiz_question: string;
  quiz_options: string[];
  quiz_correct_index: number;
  completed: boolean;
}

export interface SubscriptionPackage {
  id: string;
  tier_name: 'bronze' | 'silver' | 'gold';
  title: string;
  price_toman: number;
  subtitle: string;
  description: string;
  features: string[];
  popular?: boolean;
}

export interface MentorSession {
  id: string;
  user_id: string;
  mentor_name: string;
  session_date: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  topic: string;
}

export interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
  audio_simulated?: boolean;
}
