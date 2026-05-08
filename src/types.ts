export interface User {
  id: number;
  name: string;
  email: string;
  daily_goal_ml: number;
  weight_kg: number;
  activity_level: string;
  animal_avatar?: string;
  reminders_enabled?: number;
  reminder_interval_hours?: number;
  sleep_start?: string;
  sleep_end?: string;
}

export interface Beverage {
  id: number;
  name: string;
  icon: string;
  hydration_ratio: number;
  caffeine_mg_per_100ml: number;
  is_custom: boolean;
  is_default: boolean;
}

export interface WaterLog {
  id: number;
  beverage_id: number;
  beverage_name: string;
  beverage_icon: string;
  amount_ml: number;
  hydration_ratio: number;
  notes: string;
  logged_at: string;
}

export interface StatsSummary {
  today_total: number;
  today_hydrated: number;
  goal: number;
  percentage: number;
  hydration_score: number;
}
