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
  },



{
  id: "moong-dal",
  name: "Moong dal, cooked",
  aliases: ["moong dal", "green gram dal"],
  category: "legumes",
  diet: "vegan",
  nutrients: { calories: 105, protein: 7, carbs: 19.2, fat: 0.4, fiber: 7.6 },
  tags: ["plant protein", "indian", "high fiber"]
},
{
  id: "masoor-dal",
  name: "Masoor dal, cooked",
  aliases: ["masoor dal", "red lentils"],
  category: "legumes",
  diet: "vegan",
  nutrients: { calories: 116, protein: 9, carbs: 20.1, fat: 0.4, fiber: 7.9 },
  tags: ["plant protein", "indian", "high fiber"]
},
{
  id: "toor-dal",
  name: "Toor dal, cooked",
  aliases: ["toor dal", "arhar dal", "pigeon peas"],
  category: "legumes",
  diet: "vegan",
  nutrients: { calories: 121, protein: 8.1, carbs: 21.5, fat: 0.6, fiber: 6.5 },
  tags: ["plant protein", "indian"]
},
{
  id: "urad-dal",
  name: "Urad dal, cooked",
  aliases: ["urad dal", "black gram"],
  category: "legumes",
  diet: "vegan",
  nutrients: { calories: 111, protein: 8.3, carbs: 18.3, fat: 0.5, fiber: 7.4 },
  tags: ["plant protein", "indian"]
},
{
  id: "chana-dal",
  name: "Chana dal, cooked",
  aliases: ["chana dal", "split chickpeas"],
  category: "legumes",
  diet: "vegan",
  nutrients: { calories: 160, protein: 8.8, carbs: 27.4, fat: 2.6, fiber: 7.8 },
  tags: ["plant protein", "indian"]
},
{
  id: "rajma",
  name: "Rajma, cooked",
  aliases: ["rajma", "kidney beans"],
  category: "legumes",
  diet: "vegan",
  nutrients: { calories: 127, protein: 8.7, carbs: 22.8, fat: 0.5, fiber: 6.4 },
  tags: ["plant protein", "indian"]
},
{
  id: "black-rajma",
  name: "Black rajma, cooked",
  aliases: ["black rajma"],
  category: "legumes",
  diet: "vegan",
  nutrients: { calories: 130, protein: 9.2, carbs: 22.4, fat: 0.6, fiber: 7.2 },
  tags: ["plant protein", "indian"]
},
{
  id: "black-chana",
  name: "Black chana, cooked",
  aliases: ["black chana", "kala chana"],
  category: "legumes",
  diet: "vegan",
  nutrients: { calories: 164, protein: 8.9, carbs: 27.4, fat: 2.6, fiber: 7.6 },
  tags: ["plant protein", "indian"]
},
{
  id: "soy-granules",
  name: "Soy granules, cooked",
  aliases: ["soy granules", "soya granules"],
  category: "soy",
  diet: "vegan",
  nutrients: { calories: 170, protein: 18.2, carbs: 10.5, fat: 6.2, fiber: 5.4 },
  tags: ["plant protein", "high protein", "indian"]
},
{
  id: "soybeans",
  name: "Soybeans, cooked",
  aliases: ["soybeans", "soy beans"],
  category: "soy",
  diet: "vegan",
  nutrients: { calories: 173, protein: 18.2, carbs: 9.9, fat: 9, fiber: 6 },
  tags: ["plant protein", "high protein"]
},
{
  id: "edamame",
  name: "Edamame",
  aliases: ["edamame", "green soybeans"],
  category: "soy",
  diet: "vegan",
  nutrients: { calories: 121, protein: 11.9, carbs: 8.9, fat: 5.2, fiber: 5.2 },
  tags: ["plant protein", "high protein"]
},
{
  id: "low-fat-paneer",
  name: "Low fat paneer",
  aliases: ["low fat paneer", "diet paneer"],
  category: "dairy",
  diet: "vegetarian",
  nutrients: { calories: 145, protein: 23, carbs: 3, fat: 4.5, fiber: 0 },
  tags: ["high protein", "indian"]
},
{
  id: "hung-curd",
  name: "Hung curd",
  aliases: ["hung curd", "strained curd"],
  category: "dairy",
  diet: "vegetarian",
  nutrients: { calories: 95, protein: 10.5, carbs: 4.2, fat: 4.1, fiber: 0 },
  tags: ["high protein", "indian"]
},
{
  id: "skim-milk",
  name: "Skim milk",
  aliases: ["skim milk"],
  category: "dairy",
  diet: "vegetarian",
  nutrients: { calories: 34, protein: 3.4, carbs: 5, fat: 0.1, fiber: 0 },
  tags: ["low fat"]
},
{
  id: "double-toned-milk",
  name: "Double toned milk",
  aliases: ["double toned milk"],
  category: "dairy",
  diet: "vegetarian",
  nutrients: { calories: 45, protein: 3.1, carbs: 4.8, fat: 1.5, fiber: 0 },
  tags: ["indian"]
},
{
  id: "sattu",
  name: "Sattu",
  aliases: ["sattu", "roasted gram flour"],
  category: "protein flour",
  diet: "vegan",
  nutrients: { calories: 413, protein: 20, carbs: 58, fat: 7, fiber: 10 },
  tags: ["indian", "high protein"]
},
{
  id: "roasted-chana",
  name: "Roasted chana",
  aliases: ["roasted chana", "bhuna chana"],
  category: "snack",
  diet: "vegan",
  nutrients: { calories: 370, protein: 22, carbs: 60, fat: 6, fiber: 18 },
  tags: ["indian", "high protein"]
},
{
  id: "sprouts",
  name: "Mixed sprouts",
  aliases: ["sprouts", "mixed sprouts"],
  category: "legumes",
  diet: "vegan",
  nutrients: { calories: 105, protein: 8.5, carbs: 18, fat: 1, fiber: 5.5 },
  tags: ["plant protein", "indian"]
},
{
  id: "moong-sprouts",
  name: "Moong sprouts",
  aliases: ["moong sprouts"],
  category: "legumes",
  diet: "vegan",
  nutrients: { calories: 30, protein: 3.2, carbs: 5.9, fat: 0.2, fiber: 1.8 },
  tags: ["plant protein", "indian"]
},
{
  id: "besan",
  name: "Besan",
  aliases: ["besan", "gram flour"],
  category: "protein flour",
  diet: "vegan",
  nutrients: { calories: 387, protein: 22, carbs: 58, fat: 6.7, fiber: 11 },
  tags: ["indian", "high protein"]
},
{
  id: "besan-chilla",
  name: "Besan chilla",
  aliases: ["besan chilla", "chilla"],
  category: "indian meal",
  diet: "vegetarian",
  nutrients: { calories: 180, protein: 10, carbs: 22, fat: 5, fiber: 4 },
  tags: ["indian", "protein meal"]
},
{
  id: "moong-chilla",
  name: "Moong chilla",
  aliases: ["moong chilla"],
  category: "indian meal",
  diet: "vegan",
  nutrients: { calories: 170, protein: 11, carbs: 20, fat: 4, fiber: 5 },
  tags: ["indian", "protein meal"]
},
{
  id: "peanut-butter",
  name: "Peanut butter",
  aliases: ["peanut butter"],
  category: "nuts",
  diet: "vegan",
  nutrients: { calories: 588, protein: 25, carbs: 20, fat: 50, fiber: 6 },
  tags: ["high protein", "high calorie"]
},
{
  id: "peanuts",
  name: "Peanuts",
  aliases: ["peanuts", "groundnuts"],
  category: "nuts",
  diet: "vegan",
  nutrients: { calories: 567, protein: 26, carbs: 16, fat: 49, fiber: 8.5 },
  tags: ["high protein", "indian"]
},
{
  id: "pumpkin-seeds",
  name: "Pumpkin seeds",
  aliases: ["pumpkin seeds"],
  category: "seeds",
  diet: "vegan",
  nutrients: { calories: 559, protein: 30, carbs: 11, fat: 49, fiber: 6 },
  tags: ["high protein", "superfood"]
},

{
  id: "almonds",
  name: "Almonds",
  aliases: ["almonds", "badam"],
  category: "nuts",
  diet: "vegan",
  nutrients: { calories: 579, protein: 21.2, carbs: 21.6, fat: 49.9, fiber: 12.5 },
  tags: ["high protein", "indian"]
},
{
  id: "cashews",
  name: "Cashews",
  aliases: ["cashews", "kaju"],
  category: "nuts",
  diet: "vegan",
  nutrients: { calories: 553, protein: 18.2, carbs: 30.2, fat: 43.8, fiber: 3.3 },
  tags: ["indian"]
},
{
  id: "pistachios",
  name: "Pistachios",
  aliases: ["pistachios", "pista"],
  category: "nuts",
  diet: "vegan",
  nutrients: { calories: 562, protein: 20.2, carbs: 28, fat: 45.4, fiber: 10.3 },
  tags: ["high protein"]
},
{
  id: "chia-seeds",
  name: "Chia seeds",
  aliases: ["chia seeds", "chia"],
  category: "seeds",
  diet: "vegan",
  nutrients: { calories: 486, protein: 16.5, carbs: 42.1, fat: 30.7, fiber: 34.4 },
  tags: ["superfood"]
},
{
  id: "flax-seeds",
  name: "Flax seeds",
  aliases: ["flax seeds", "alsi"],
  category: "seeds",
  diet: "vegan",
  nutrients: { calories: 534, protein: 18.3, carbs: 28.9, fat: 42.2, fiber: 27.3 },
  tags: ["superfood", "indian"]
},
{
  id: "soy-chaap",
  name: "Soy chaap",
  aliases: ["soy chaap", "soya chaap"],
  category: "soy",
  diet: "vegan",
  nutrients: { calories: 180, protein: 18, carbs: 10, fat: 7, fiber: 3 },
  tags: ["high protein", "indian"]
},
{
  id: "dhokla",
  name: "Dhokla",
  aliases: ["dhokla"],
  category: "indian meal",
  diet: "vegetarian",
  nutrients: { calories: 160, protein: 8, carbs: 26, fat: 3, fiber: 2 },
  tags: ["indian"]
},
{
  id: "paneer-bhurji",
  name: "Paneer bhurji",
  aliases: ["paneer bhurji"],
  category: "dairy",
  diet: "vegetarian",
  nutrients: { calories: 220, protein: 18, carbs: 5, fat: 14, fiber: 1 },
  tags: ["high protein", "indian"]
},
{
  id: "egg-bhurji",
  name: "Egg bhurji",
  aliases: ["egg bhurji"],
  category: "eggs",
  diet: "vegetarian",
  nutrients: { calories: 170, protein: 13, carbs: 3, fat: 11, fiber: 0 },
  tags: ["high protein", "indian"]
},
{
  id: "omelette",
  name: "Omelette",
  aliases: ["omelette", "omelet"],
  category: "eggs",
  diet: "vegetarian",
  nutrients: { calories: 154, protein: 11, carbs: 1.6, fat: 11, fiber: 0 },
  tags: ["high protein"]
},
{
  id: "whey-concentrate",
  name: "Whey protein concentrate",
  aliases: ["whey", "whey concentrate"],
  category: "supplements",
  diet: "vegetarian",
  nutrients: { calories: 400, protein: 80, carbs: 8, fat: 6, fiber: 0 },
  tags: ["very high protein"]
},
{
  id: "whey-isolate",
  name: "Whey protein isolate",
  aliases: ["whey isolate"],
  category: "supplements",
  diet: "vegetarian",
  nutrients: { calories: 370, protein: 90, carbs: 2, fat: 1, fiber: 0 },
  tags: ["very high protein"]
},
{
  id: "rohu-fish",
  name: "Rohu fish",
  aliases: ["rohu"],
  category: "seafood",
  diet: "omnivore",
  nutrients: { calories: 97, protein: 17, carbs: 0, fat: 2, fiber: 0 },
  tags: ["high protein", "indian"]
},
{
  id: "catla-fish",
  name: "Catla fish",
  aliases: ["catla"],
  category: "seafood",
  diet: "omnivore",
  nutrients: { calories: 111, protein: 19, carbs: 0, fat: 3, fiber: 0 },
  tags: ["high protein", "indian"]
},
{
  id: "mackerel",
  name: "Mackerel",
  aliases: ["mackerel", "bangda"],
  category: "seafood",
  diet: "omnivore",
  nutrients: { calories: 205, protein: 19, carbs: 0, fat: 14, fiber: 0 },
  tags: ["omega 3", "high protein"]
},
{
  id: "sardines",
  name: "Sardines",
  aliases: ["sardines"],
  category: "seafood",
  diet: "omnivore",
  nutrients: { calories: 208, protein: 25, carbs: 0, fat: 11, fiber: 0 },
  tags: ["omega 3", "high protein"]
},
{
  id: "chicken-mince",
  name: "Chicken mince",
  aliases: ["chicken mince", "keema"],
  category: "lean meat",
  diet: "omnivore",
  nutrients: { calories: 170, protein: 27, carbs: 0, fat: 6, fiber: 0 },
  tags: ["high protein"]
},
{
  id: "lean-mutton",
  name: "Lean mutton",
  aliases: ["mutton", "lean mutton"],
  category: "meat",
  diet: "omnivore",
  nutrients: { calories: 250, protein: 25, carbs: 0, fat: 16, fiber: 0 },
  tags: ["high protein"]
},
{
  id: "prawns",
  name: "Prawns",
  aliases: ["prawns"],
  category: "seafood",
  diet: "omnivore",
  nutrients: { calories: 99, protein: 24, carbs: 0.2, fat: 0.3, fiber: 0 },
  tags: ["lean", "high protein"]
},
{
  id: "amul-protein-lassi",
  name: "Amul Protein Lassi",
  aliases: ["amul protein lassi"],
  category: "dairy",
  diet: "vegetarian",
  nutrients: { calories: 75, protein: 15, carbs: 4, fat: 0.5, fiber: 0 },
  tags: ["high protein", "indian"]
},

{
  id: "white-chana",
  name: "White chana, cooked",
  aliases: ["white chana", "kabuli chana"],
  category: "legumes",
  diet: "vegan",
  nutrients: { calories: 164, protein: 8.9, carbs: 27.4, fat: 2.6, fiber: 7.6 },
  tags: ["plant protein", "indian"]
},
{
  id: "lobia",
  name: "Lobia, cooked",
  aliases: ["lobia", "cowpeas", "black eyed peas"],
  category: "legumes",
  diet: "vegan",
  nutrients: { calories: 116, protein: 8, carbs: 21, fat: 0.5, fiber: 6.5 },
  tags: ["plant protein", "indian"]
},
{
  id: "horse-gram",
  name: "Horse gram, cooked",
  aliases: ["horse gram", "kulthi"],
  category: "legumes",
  diet: "vegan",
  nutrients: { calories: 120, protein: 9.5, carbs: 20, fat: 0.6, fiber: 5.5 },
  tags: ["plant protein", "indian"]
},
{
  id: "moth-beans",
  name: "Moth beans, cooked",
  aliases: ["moth beans", "matki"],
  category: "legumes",
  diet: "vegan",
  nutrients: { calories: 120, protein: 8.3, carbs: 21, fat: 0.8, fiber: 7 },
  tags: ["plant protein", "indian"]
},
{
  id: "green-peas",
  name: "Green peas",
  aliases: ["peas", "green peas", "matar"],
  category: "legumes",
  diet: "vegan",
  nutrients: { calories: 84, protein: 5.4, carbs: 15, fat: 0.4, fiber: 5.7 },
  tags: ["plant protein"]
},
{
  id: "dry-peas",
  name: "Dry peas, cooked",
  aliases: ["dry peas", "yellow peas"],
  category: "legumes",
  diet: "vegan",
  nutrients: { calories: 118, protein: 8.3, carbs: 21.1, fat: 0.4, fiber: 8.3 },
  tags: ["plant protein"]
},
{
  id: "fava-beans",
  name: "Fava beans, cooked",
  aliases: ["fava beans", "broad beans"],
  category: "legumes",
  diet: "vegan",
  nutrients: { calories: 110, protein: 7.6, carbs: 19.6, fat: 0.4, fiber: 5.4 },
  tags: ["plant protein"]
},
{
  id: "soy-flour",
  name: "Soy flour",
  aliases: ["soy flour"],
  category: "soy",
  diet: "vegan",
  nutrients: { calories: 434, protein: 36.5, carbs: 30, fat: 20, fiber: 9 },
  tags: ["high protein", "plant protein"]
},
{
  id: "defatted-soy-flour",
  name: "Defatted soy flour",
  aliases: ["defatted soy flour"],
  category: "soy",
  diet: "vegan",
  nutrients: { calories: 337, protein: 52, carbs: 34, fat: 1, fiber: 15 },
  tags: ["very high protein"]
},
{
  id: "soy-milk",
  name: "Soy milk",
  aliases: ["soy milk"],
  category: "soy",
  diet: "vegan",
  nutrients: { calories: 54, protein: 3.3, carbs: 6.3, fat: 1.8, fiber: 0.6 },
  tags: ["plant protein"]
},
{
  id: "soy-yogurt",
  name: "Soy yogurt",
  aliases: ["soy yogurt"],
  category: "soy",
  diet: "vegan",
  nutrients: { calories: 66, protein: 4.5, carbs: 5.7, fat: 2.3, fiber: 0.8 },
  tags: ["plant protein"]
},
{
  id: "buffalo-milk",
  name: "Buffalo milk",
  aliases: ["buffalo milk"],
  category: "dairy",
  diet: "vegetarian",
  nutrients: { calories: 97, protein: 3.8, carbs: 5.2, fat: 6.9, fiber: 0 },
  tags: ["dairy"]
},
{
  id: "cow-milk",
  name: "Cow milk",
  aliases: ["cow milk"],
  category: "dairy",
  diet: "vegetarian",
  nutrients: { calories: 61, protein: 3.2, carbs: 4.8, fat: 3.3, fiber: 0 },
  tags: ["dairy"]
},
{
  id: "buttermilk",
  name: "Buttermilk",
  aliases: ["buttermilk", "chaas"],
  category: "dairy",
  diet: "vegetarian",
  nutrients: { calories: 40, protein: 3.3, carbs: 4.8, fat: 0.9, fiber: 0 },
  tags: ["indian"]
},
{
  id: "tilapia",
  name: "Tilapia, cooked",
  aliases: ["tilapia"],
  category: "seafood",
  diet: "omnivore",
  nutrients: { calories: 128, protein: 26, carbs: 0, fat: 2.7, fiber: 0 },
  tags: ["lean", "high protein"]
},
{
  id: "pomfret",
  name: "Pomfret, cooked",
  aliases: ["pomfret"],
  category: "seafood",
  diet: "omnivore",
  nutrients: { calories: 114, protein: 20, carbs: 0, fat: 4, fiber: 0 },
  tags: ["high protein"]
},
{
  id: "anchovies",
  name: "Anchovies",
  aliases: ["anchovies"],
  category: "seafood",
  diet: "omnivore",
  nutrients: { calories: 131, protein: 20.4, carbs: 0, fat: 4.8, fiber: 0 },
  tags: ["high protein"]
},
{
  id: "crab",
  name: "Crab meat",
  aliases: ["crab"],
  category: "seafood",
  diet: "omnivore",
  nutrients: { calories: 97, protein: 19.4, carbs: 0, fat: 1.5, fiber: 0 },
  tags: ["lean", "high protein"]
},
{
  id: "squid",
  name: "Squid",
  aliases: ["squid", "calamari"],
  category: "seafood",
  diet: "omnivore",
  nutrients: { calories: 92, protein: 15.6, carbs: 3.1, fat: 1.4, fiber: 0 },
  tags: ["high protein"]
},
{
  id: "chicken-liver",
  name: "Chicken liver",
  aliases: ["chicken liver"],
  category: "meat",
  diet: "omnivore",
  nutrients: { calories: 167, protein: 24, carbs: 1, fat: 6.5, fiber: 0 },
  tags: ["high protein"]
},
{
  id: "turkey-mince",
  name: "Turkey mince",
  aliases: ["turkey mince"],
  category: "lean meat",
  diet: "omnivore",
  nutrients: { calories: 150, protein: 28, carbs: 0, fat: 3.5, fiber: 0 },
  tags: ["lean", "high protein"]
},
{
  id: "lean-beef",
  name: "Lean beef",
  aliases: ["beef", "lean beef"],
  category: "meat",
  diet: "omnivore",
  nutrients: { calories: 217, protein: 26, carbs: 0, fat: 12, fiber: 0 },
  tags: ["high protein"]
},
{
  id: "duck-egg",
  name: "Duck egg",
  aliases: ["duck egg"],
  category: "eggs",
  diet: "vegetarian",
  nutrients: { calories: 185, protein: 13, carbs: 1.4, fat: 14, fiber: 0 },
  tags: ["high protein"]
},
{
  id: "quail-egg",
  name: "Quail egg",
  aliases: ["quail egg"],
  category: "eggs",
  diet: "vegetarian",
  nutrients: { calories: 158, protein: 13, carbs: 0.4, fat: 11, fiber: 0 },
  tags: ["high protein"]
},
{
  id: "watermelon-seeds",
  name: "Watermelon seeds",
  aliases: ["watermelon seeds"],
  category: "seeds",
  diet: "vegan",
  nutrients: { calories: 557, protein: 28, carbs: 15, fat: 47, fiber: 4 },
  tags: ["high protein"]
},

{
  id: "hemp-seeds",
  name: "Hemp seeds",
  aliases: ["hemp seeds"],
  category: "seeds",
  diet: "vegan",
  nutrients: { calories: 553, protein: 31.6, carbs: 8.7, fat: 48.8, fiber: 4 },
  tags: ["high protein", "superfood"]
},
{
  id: "sunflower-seeds",
  name: "Sunflower seeds",
  aliases: ["sunflower seeds"],
  category: "seeds",
  diet: "vegan",
  nutrients: { calories: 584, protein: 20.8, carbs: 20, fat: 51.5, fiber: 8.6 },
  tags: ["high protein"]
},
{
  id: "sesame-seeds",
  name: "Sesame seeds",
  aliases: ["sesame", "til"],
  category: "seeds",
  diet: "vegan",
  nutrients: { calories: 573, protein: 17.7, carbs: 23.5, fat: 49.7, fiber: 11.8 },
  tags: ["high protein", "indian"]
},
{
  id: "black-sesame",
  name: "Black sesame seeds",
  aliases: ["black sesame", "kala til"],
  category: "seeds",
  diet: "vegan",
  nutrients: { calories: 570, protein: 18, carbs: 23, fat: 50, fiber: 12 },
  tags: ["high protein", "indian"]
},
{
  id: "tofu-soft",
  name: "Tofu, soft",
  aliases: ["soft tofu"],
  category: "soy",
  diet: "vegan",
  nutrients: { calories: 76, protein: 8, carbs: 1.9, fat: 4.8, fiber: 0.3 },
  tags: ["plant protein"]
},
{
  id: "tofu-extra-firm",
  name: "Tofu, extra firm",
  aliases: ["extra firm tofu"],
  category: "soy",
  diet: "vegan",
  nutrients: { calories: 144, protein: 18, carbs: 3, fat: 8.5, fiber: 2.3 },
  tags: ["high protein"]
},
{
  id: "textured-vegetable-protein",
  name: "Textured vegetable protein",
  aliases: ["tvp", "textured vegetable protein"],
  category: "soy",
  diet: "vegan",
  nutrients: { calories: 336, protein: 52, carbs: 33, fat: 1.2, fiber: 16 },
  tags: ["very high protein"]
},
{
  id: "soy-curd",
  name: "Soy curd",
  aliases: ["soy curd"],
  category: "soy",
  diet: "vegan",
  nutrients: { calories: 65, protein: 4.5, carbs: 5.2, fat: 2.2, fiber: 0.7 },
  tags: ["plant protein"]
},
{
  id: "kidney-beans",
  name: "Kidney beans",
  aliases: ["kidney beans"],
  category: "legumes",
  diet: "vegan",
  nutrients: { calories: 127, protein: 8.7, carbs: 22.8, fat: 0.5, fiber: 6.4 },
  tags: ["plant protein"]
},
{
  id: "pinto-beans",
  name: "Pinto beans",
  aliases: ["pinto beans"],
  category: "legumes",
  diet: "vegan",
  nutrients: { calories: 143, protein: 9, carbs: 26, fat: 0.6, fiber: 9 },
  tags: ["plant protein"]
},
{
  id: "navy-beans",
  name: "Navy beans",
  aliases: ["navy beans"],
  category: "legumes",
  diet: "vegan",
  nutrients: { calories: 140, protein: 8.2, carbs: 26, fat: 0.6, fiber: 10.5 },
  tags: ["plant protein"]
},
{
  id: "matki-sprouts",
  name: "Matki sprouts",
  aliases: ["matki sprouts"],
  category: "legumes",
  diet: "vegan",
  nutrients: { calories: 40, protein: 4, carbs: 6, fat: 0.4, fiber: 2 },
  tags: ["plant protein", "indian"]
},
{
  id: "soy-sprouts",
  name: "Soy sprouts",
  aliases: ["soy sprouts"],
  category: "soy",
  diet: "vegan",
  nutrients: { calories: 122, protein: 13, carbs: 10, fat: 5.5, fiber: 3 },
  tags: ["high protein"]
},
{
  id: "goat-meat",
  name: "Goat meat",
  aliases: ["goat meat", "goat"],
  category: "meat",
  diet: "omnivore",
  nutrients: { calories: 143, protein: 27, carbs: 0, fat: 3, fiber: 0 },
  tags: ["high protein"]
},
{
  id: "duck-meat",
  name: "Duck meat",
  aliases: ["duck"],
  category: "meat",
  diet: "omnivore",
  nutrients: { calories: 201, protein: 23, carbs: 0, fat: 11, fiber: 0 },
  tags: ["high protein"]
},
{
  id: "cod-fish",
  name: "Cod fish",
  aliases: ["cod"],
  category: "seafood",
  diet: "omnivore",
  nutrients: { calories: 105, protein: 23, carbs: 0, fat: 0.9, fiber: 0 },
  tags: ["lean", "high protein"]
},
{
  id: "haddock",
  name: "Haddock",
  aliases: ["haddock"],
  category: "seafood",
  diet: "omnivore",
  nutrients: { calories: 90, protein: 20, carbs: 0, fat: 0.6, fiber: 0 },
  tags: ["lean", "high protein"]
},
{
  id: "oysters",
  name: "Oysters",
  aliases: ["oysters"],
  category: "seafood",
  diet: "omnivore",
  nutrients: { calories: 81, protein: 9.5, carbs: 4.9, fat: 2.3, fiber: 0 },
  tags: ["seafood"]
},
{
  id: "mussels",
  name: "Mussels",
  aliases: ["mussels"],
  category: "seafood",
  diet: "omnivore",
  nutrients: { calories: 172, protein: 24, carbs: 7, fat: 4.5, fiber: 0 },
  tags: ["high protein"]
},
{
  id: "octopus",
  name: "Octopus",
  aliases: ["octopus"],
  category: "seafood",
  diet: "omnivore",
  nutrients: { calories: 82, protein: 15, carbs: 2, fat: 1, fiber: 0 },
  tags: ["high protein"]
},
{
  id: "turkey-thigh",
  name: "Turkey thigh",
  aliases: ["turkey thigh"],
  category: "meat",
  diet: "omnivore",
  nutrients: { calories: 180, protein: 24, carbs: 0, fat: 8, fiber: 0 },
  tags: ["high protein"]
},
{
  id: "rabbit-meat",
  name: "Rabbit meat",
  aliases: ["rabbit"],
  category: "meat",
  diet: "omnivore",
  nutrients: { calories: 173, protein: 33, carbs: 0, fat: 3.5, fiber: 0 },
  tags: ["very high protein"]
},
{
  id: "protein-oats",
  name: "Protein oats",
  aliases: ["high protein oats"],
  category: "grains",
  diet: "vegan",
  nutrients: { calories: 389, protein: 17, carbs: 66, fat: 7, fiber: 10 },
  tags: ["high protein"]
},
{
  id: "amaranth",
  name: "Amaranth",
  aliases: ["amaranth", "rajgira"],
  category: "grains",
  diet: "vegan",
  nutrients: { calories: 371, protein: 14, carbs: 65, fat: 7, fiber: 7 },
  tags: ["plant protein", "indian"]
},
{
  id: "quinoa",
  name: "Quinoa",
  aliases: ["quinoa"],
  category: "grains",
  diet: "vegan",
  nutrients: { calories: 120, protein: 4.4, carbs: 21.3, fat: 1.9, fiber: 2.8 },
  tags: ["plant protein"]
}];

