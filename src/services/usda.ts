import { Food, Nutrients } from "../types";

type FdcFoodSearchResponse = {
  foods?: Array<{
    fdcId: number;
    description: string;
    foodNutrients?: Array<{
      nutrientName?: string;
      value?: number;
      unitName?: string;
    }>;
  }>;
};

const FDC_SEARCH_URL = "https://api.nal.usda.gov/fdc/v1/foods/search";

export async function searchUsdaFoods(
  query: string,
  apiKey: string
): Promise<Food[]> {
  if (!apiKey) {
    return [];
  }

  const params = new URLSearchParams({ api_key: apiKey });

  const response = await fetch(`${FDC_SEARCH_URL}?${params.toString()}`, {
    body: JSON.stringify({
      dataType: ["Foundation", "SR Legacy", "Survey (FNDDS)"],
      pageSize: 10,
      query
    }),
    headers: {
      "Content-Type": "application/json"
    },
    method: "POST"
  });

  if (!response.ok) {
    throw new Error("Could not load USDA foods.");
  }

  const data = (await response.json()) as FdcFoodSearchResponse;

  return (data.foods ?? []).map((food) => ({
    id: `fdc-${food.fdcId}`,
    name: titleCase(food.description),
    aliases: [food.description],
    category: "verified food",
    diet: "omnivore",
    nutrients: extractNutrients(food.foodNutrients ?? []),
    tags: ["verified"]
  }));
}

function extractNutrients(
  nutrients: NonNullable<FdcFoodSearchResponse["foods"]>[number]["foodNutrients"]
): Nutrients {
  const protein = findNutrient(nutrients, "protein");
  const calories =
    findNutrient(nutrients, "energy") || findNutrient(nutrients, "calorie");
  const carbs = findNutrient(nutrients, "carbohydrate");
  const fat = findNutrient(nutrients, "total lipid");
  const fiber = findNutrient(nutrients, "fiber");

  return {
    calories: round(calories),
    protein: round(protein),
    carbs: round(carbs),
    fat: round(fat),
    fiber: round(fiber)
  };
}

function findNutrient(
  nutrients: NonNullable<FdcFoodSearchResponse["foods"]>[number]["foodNutrients"],
  name: string
) {
  return (
    nutrients?.find((nutrient) =>
      nutrient.nutrientName?.toLowerCase().includes(name)
    )?.value ?? 0
  );
}

function round(value: number) {
  return Math.round(value * 10) / 10;
}

function titleCase(value: string) {
  return value
    .toLowerCase()
    .split(" ")
    .filter(Boolean)
    .map((word) => `${word[0]?.toUpperCase() ?? ""}${word.slice(1)}`)
    .join(" ");
}
