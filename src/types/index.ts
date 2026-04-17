export type DietaryTag =
  | 'sugar-free'
  | 'gluten-free'
  | 'vegan'
  | 'vegetarian'
  | 'dairy-free'
  | 'keto'
  | 'low-carb'
  | 'low-sodium'
  | 'nut-free';

export interface UserProfile {
  id: string;
  name: string;
  dietaryNeeds: DietaryTag[];
  calorieGoal?: number;
}

export interface Restaurant {
  id: string;
  name: string;
  address: string;
  distance?: number;
  latitude: number;
  longitude: number;
  placeId: string;
}

export interface MenuItem {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  sugar: number;
  sodium: number;
  tags: DietaryTag[];
  restaurantName: string;
}
