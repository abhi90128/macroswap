import { Alternative, DietFilter, Food } from "../types";

export function findBestFood(query: string, allFoods: Food[]) {
  const normalizedQuery = normalize(query);

  if (!normalizedQuery) {
    return null;
  }

  const exactMatch = allFoods.find((food) =>
    [food.name, ...food.aliases].some(
      (name) => normalize(name) === normalizedQuery
    )
  );

  if (exactMatch) {
    return exactMatch;
  }

  const partialMatch = allFoods.find((food) =>
    [food.name, ...food.aliases].some((name) =>
      normalize(name).includes(normalizedQuery)
    )
  );

  if (partialMatch) {
    return partialMatch;
  }

  const fuzzyMatch = allFoods
    .map((food) => ({
      food,
      score: [food.name, ...food.aliases].reduce(
        (best, name) => Math.max(best, wordScore(normalizedQuery, normalize(name))),
        0
      )
    }))
    .sort((a, b) => b.score - a.score)[0];

  return fuzzyMatch && fuzzyMatch.score >= 0.85 ? fuzzyMatch.food : null;
}

export function buildAlternatives(
  baseFood: Food,
  allFoods: Food[],
  dietFilter: DietFilter
): Alternative[] {
  return allFoods
    .filter((food) => food.id !== baseFood.id)
    .filter((food) => dietFilter === "all" || food.diet === dietFilter)
    .map((food) => scoreFood(baseFood, food))
    .sort((a, b) => b.score - a.score);
}

function scoreFood(baseFood: Food, candidate: Food): Alternative {
  const proteinDiff = Math.abs(
    baseFood.nutrients.protein - candidate.nutrients.protein
  );
  const calorieDiff = Math.abs(
    baseFood.nutrients.calories - candidate.nutrients.calories
  );
  const fatDiff = Math.abs(baseFood.nutrients.fat - candidate.nutrients.fat);
  const tagOverlap = candidate.tags.filter((tag) =>
    baseFood.tags.includes(tag)
  ).length;
  const categoryBonus = baseFood.category === candidate.category ? 8 : 0;
  const leanBonus =
    baseFood.tags.includes("lean") && candidate.tags.includes("lean") ? 6 : 0;

  const score = Math.max(
    1,
    Math.round(
      100 -
        proteinDiff * 2.4 -
        calorieDiff * 0.04 -
        fatDiff * 0.55 +
        tagOverlap * 4 +
        categoryBonus +
        leanBonus
    )
  );

  return {
    food: candidate,
    score: Math.min(score, 99),
    reason: buildReason(baseFood, candidate, proteinDiff)
  };
}

function buildReason(baseFood: Food, candidate: Food, proteinDiff: number) {
  if (proteinDiff <= 2) {
    return `Almost the same protein as ${baseFood.name.toLowerCase()}.`;
  }

  if (candidate.nutrients.protein > baseFood.nutrients.protein) {
    return "Higher protein per 100 g, with similar macro use cases.";
  }

  return "Lower protein per 100 g, but a practical food swap.";
}

function normalize(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function wordScore(query: string, target: string) {
  const queryWords = query.split(" ");
  const targetWords = target.split(" ");
  const total = queryWords.reduce((sum, queryWord) => {
    const bestTokenScore = targetWords.reduce(
      (best, targetWord) =>
        Math.max(best, tokenSimilarity(queryWord, targetWord)),
      0
    );

    return sum + bestTokenScore;
  }, 0);

  return total / Math.max(queryWords.length, 1);
}

function tokenSimilarity(a: string, b: string) {
  if (a === b) {
    return 1;
  }

  if (a.length <= 2 || b.length <= 2) {
    return 0;
  }

  const distance = levenshteinDistance(a, b);
  return 1 - distance / Math.max(a.length, b.length);
}

function levenshteinDistance(a: string, b: string) {
  const previous = Array.from({ length: b.length + 1 }, (_, index) => index);
  const current = Array.from({ length: b.length + 1 }, () => 0);

  for (let i = 1; i <= a.length; i += 1) {
    current[0] = i;

    for (let j = 1; j <= b.length; j += 1) {
      const substitutionCost = a[i - 1] === b[j - 1] ? 0 : 1;
      current[j] = Math.min(
        current[j - 1] + 1,
        previous[j] + 1,
        previous[j - 1] + substitutionCost
      );
    }

    previous.splice(0, previous.length, ...current);
  }

  return previous[b.length];
}
