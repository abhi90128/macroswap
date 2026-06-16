export type Diet = "omnivore" | "vegetarian" | "vegan";

export type DietFilter = Diet | "all";

export type Nutrients = {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
};

export type Food = {
  id: string;
  name: string;
  aliases: string[];
  category: string;
  diet: Diet;
  nutrients: Nutrients;
  tags: string[];
};

export type Alternative = {
  food: Food;
  score: number;
  reason: string;
};
