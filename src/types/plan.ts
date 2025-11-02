export type Exercise = {
  name: string;
  sets: number;
  reps: string;
  rest: string;
  equipment?: string;
  tips?: string[];
};

export type DayPlan = {
  day: string;
  exercises: Exercise[];
};

export type Meal = {
  name: string;
  calories?: number;
  macros?: { protein?: string; carbs?: string; fat?: string };
  recipe?: string;
};

export type DietPlan = {
  breakfast: Meal[];
  lunch: Meal[];
  dinner: Meal[];
  snacks: Meal[];
};

export type Plan = {
  workout: DayPlan[];
  diet: DietPlan;
  tips: string[];
  motivation: string;
};

export type UserProfile = {
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  heightCm: number;
  weightKg: number;
  goal: 'Weight Loss' | 'Muscle Gain' | 'Endurance' | 'General Fitness';
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  location: 'Home' | 'Gym' | 'Outdoor';
  diet: 'Veg' | 'Non-Veg' | 'Vegan' | 'Keto';
  medicalHistory?: string;
  stressLevel?: 'Low' | 'Moderate' | 'High';
};
