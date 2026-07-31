export type FoodStatus = "TAYYIB" | "KHABITH" | "MODERATE";

export interface NutritionalInfo {
  caloriesPer100g?: number;
  benefits: string[];
  warnings?: string[];
}

export interface FoodItem {
  id: string;
  name: string;
  category: string;
  status: FoodStatus;
  reason: string;
  tayyibAlternative?: string;
  nutritionalInfo: NutritionalInfo;
  drTips: string;
  popular?: boolean;
}

export interface FoodCategory {
  id: string;
  name: string;
  iconName: string;
  description: string;
}

export interface HealthTip {
  id: string;
  title: string;
  category: "هضم وقولون" | "أسلوب حياة" | "مواعيد الطعام" | "شرب وماء" | "نوم وشمس";
  summary: string;
  details: string;
  drAdvice: string;
  iconName: string;
}

export interface MealPlanItem {
  id: string;
  mealType: "breakfast" | "lunch" | "dinner" | "snack";
  title: string;
  description: string;
  ingredients: string[];
  tayyibScore: number;
}

export interface AICheckResult {
  status: FoodStatus;
  foodName: string;
  summary: string;
  explanation: string;
  nutritionalHighlights: string[];
  tayyibAlternative: string;
  drTips: string;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
}
