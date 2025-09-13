export type DiabetesType = 'Type 1' | 'Type 2' | 'Gestational';
export type ActivityLevel = 'Sedentary' | 'Lightly Active' | 'Moderately Active' | 'Very Active';
export type IncomeLevel = 'Low' | 'Medium' | 'High';
export type LiteracyLevel = 'Low/Visual Learner' | 'Basic' | 'Proficient';
export type Language = 'en' | 'hi';

export interface UserData {
  age: number;
  weight: string;
  height: string;
  diabetesType: DiabetesType;
  bloodSugar: string;
  dietaryHabits: string;
  activityLevel: ActivityLevel;
  allergies: string;
  location: string;
  income: IncomeLevel;
  literacyLevel: LiteracyLevel;
}

export interface Meal {
  name: string;
  description: string;
  visualPrompt: string;
  imageUrl?: string;
}

export interface DailyPlan {
  day: string;
  breakfast: Meal;
  lunch: Meal;
  dinner: Meal;
  snack: Meal;
}

export interface NutritionPlan {
  weeklyPlan: DailyPlan[];
  generalTips: string[];
}
