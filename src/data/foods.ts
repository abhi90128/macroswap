import { Food } from "../types";

// Starter values are approximate cooked-food nutrition per 100 g.
// For production accuracy, connect the USDA FoodData Central service in src/services/usda.ts.
export const foods: Food[] = [
  {
    id: "chicken-breast",
    name: "Chicken breast, cooked",
    aliases: ["chicken", "chicken breast", "grilled chicken"],
    category: "lean meat",
    diet: "omnivore",
    nutrients: { calories: 165, protein: 31, carbs: 0, fat: 3.6, fiber: 0 },
    tags: ["lean", "savory", "high protein", "low carb"]
  },
  {
    id: "chicken-thigh",
    name: "Chicken thigh, cooked",
    aliases: ["chicken thigh", "dark chicken"],
    category: "meat",
    diet: "omnivore",
    nutrients: { calories: 209, protein: 26, carbs: 0, fat: 10.9, fiber: 0 },
    tags: ["savory", "high protein", "low carb"]
  },
  {
    id: "turkey-breast",
    name: "Turkey breast, cooked",
    aliases: ["turkey", "turkey breast"],
    category: "lean meat",
    diet: "omnivore",
    nutrients: { calories: 135, protein: 30, carbs: 0, fat: 1, fiber: 0 },
    tags: ["lean", "savory", "high protein", "low carb"]
  },
  {
    id: "tuna",
    name: "Tuna, canned in water",
    aliases: ["tuna", "canned tuna"],
    category: "seafood",
    diet: "omnivore",
    nutrients: { calories: 116, protein: 26, carbs: 0, fat: 1, fiber: 0 },
    tags: ["lean", "savory", "high protein", "low carb"]
  },
  {
    id: "shrimp",
    name: "Shrimp, cooked",
    aliases: ["shrimp", "prawns"],
    category: "seafood",
    diet: "omnivore",
    nutrients: { calories: 99, protein: 24, carbs: 0.2, fat: 0.3, fiber: 0 },
    tags: ["lean", "savory", "high protein", "low carb"]
  },
  {
    id: "salmon",
    name: "Salmon, cooked",
    aliases: ["salmon"],
    category: "seafood",
    diet: "omnivore",
    nutrients: { calories: 206, protein: 22, carbs: 0, fat: 12, fiber: 0 },
    tags: ["savory", "high protein", "omega 3", "low carb"]
  },
  {
    id: "egg-whites",
    name: "Egg whites, cooked",
    aliases: ["egg white", "egg whites", "eggs"],
    category: "eggs",
    diet: "vegetarian",
    nutrients: { calories: 52, protein: 10.9, carbs: 0.7, fat: 0.2, fiber: 0 },
    tags: ["lean", "mild", "high protein", "low carb"]
  },
  {
    id: "whole-eggs",
    name: "Whole eggs, cooked",
    aliases: ["whole eggs", "boiled eggs", "egg"],
    category: "eggs",
    diet: "vegetarian",
    nutrients: { calories: 155, protein: 12.6, carbs: 1.1, fat: 10.6, fiber: 0 },
    tags: ["savory", "breakfast", "low carb"]
  },
  {
    id: "greek-yogurt",
    name: "Greek yogurt, plain nonfat",
    aliases: ["greek yogurt", "yogurt", "curd"],
    category: "dairy",
    diet: "vegetarian",
    nutrients: { calories: 59, protein: 10.3, carbs: 3.6, fat: 0.4, fiber: 0 },
    tags: ["mild", "high protein", "low fat"]
  },
  {
    id: "cottage-cheese",
    name: "Cottage cheese, low fat",
    aliases: ["cottage cheese"],
    category: "dairy",
    diet: "vegetarian",
    nutrients: { calories: 82, protein: 11.1, carbs: 3.4, fat: 2.3, fiber: 0 },
    tags: ["mild", "high protein"]
  },
  {
    id: "paneer",
    name: "Paneer",
    aliases: ["paneer", "cottage paneer"],
    category: "dairy",
    diet: "vegetarian",
    nutrients: { calories: 265, protein: 18.3, carbs: 1.2, fat: 20.8, fiber: 0 },
    tags: ["savory", "indian", "high protein"]
  },
  {
    id: "tofu",
    name: "Tofu, firm",
    aliases: ["tofu", "bean curd"],
    category: "soy",
    diet: "vegan",
    nutrients: { calories: 144, protein: 17.3, carbs: 2.8, fat: 8.7, fiber: 2.3 },
    tags: ["mild", "plant protein", "low carb"]
  },
  {
    id: "tempeh",
    name: "Tempeh",
    aliases: ["tempeh"],
    category: "soy",
    diet: "vegan",
    nutrients: { calories: 192, protein: 20.3, carbs: 7.6, fat: 10.8, fiber: 1.4 },
    tags: ["savory", "plant protein", "fermented"]
  },
  {
    id: "seitan",
    name: "Seitan",
    aliases: ["seitan", "wheat gluten"],
    category: "wheat protein",
    diet: "vegan",
    nutrients: { calories: 143, protein: 25, carbs: 5.3, fat: 1.9, fiber: 0.6 },
    tags: ["savory", "plant protein", "high protein"]
  },
  {
    id: "soy-chunks",
    name: "Soy chunks, cooked",
    aliases: ["soy chunks", "soya chunks", "meal maker"],
    category: "soy",
    diet: "vegan",
    nutrients: { calories: 172, protein: 16.6, carbs: 9.9, fat: 6.9, fiber: 6 },
    tags: ["savory", "indian", "plant protein"]
  },
  {
    id: "lentils",
    name: "Lentils, cooked",
    aliases: ["lentils", "dal", "daal"],
    category: "legumes",
    diet: "vegan",
    nutrients: { calories: 116, protein: 9, carbs: 20.1, fat: 0.4, fiber: 7.9 },
    tags: ["plant protein", "indian", "high fiber"]
  },
  {
    id: "chickpeas",
    name: "Chickpeas, cooked",
    aliases: ["chickpeas", "chana", "garbanzo"],
    category: "legumes",
    diet: "vegan",
    nutrients: { calories: 164, protein: 8.9, carbs: 27.4, fat: 2.6, fiber: 7.6 },
    tags: ["plant protein", "indian", "high fiber"]
  },
  {
    id: "black-beans",
    name: "Black beans, cooked",
    aliases: ["black beans", "beans"],
    category: "legumes",
    diet: "vegan",
    nutrients: { calories: 132, protein: 8.9, carbs: 23.7, fat: 0.5, fiber: 8.7 },
    tags: ["plant protein", "high fiber"]
  }
];
