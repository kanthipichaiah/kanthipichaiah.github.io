import { FOOD_GROUPS, type FoodGroupId, type FoodGroupMeta, type Recipe } from '../data/recipes';

export interface RecipeFilterOptions {
  query: string;
  foodGroup: FoodGroupId | 'all';
  tag: string | 'all';
}

export interface GroupedRecipes {
  group: FoodGroupMeta;
  recipes: Recipe[];
}

export const SPECIAL_TAGS = [
  'Tirunelveli Classic',
  'Diabetic-Friendly',
  'Post-Pregnancy',
  'Baby & Kids',
  'Quick & Instant',
  'Family Contribution',
] as const;

export function getFoodGroupMeta(id: FoodGroupId): FoodGroupMeta {
  return FOOD_GROUPS.find((g) => g.id === id) ?? FOOD_GROUPS[0];
}

export function getRecipeExcerpt(recipe: Recipe): string {
  const isMeaningfulLine = (line: string) => {
    const trimmed = line.trim();
    return trimmed.length > 18 && !trimmed.endsWith(':') && !/^for\s+[a-z\s]+:?$/i.test(trimmed);
  };

  const meaningfulStep = recipe.steps.find(isMeaningfulLine);
  const meaningfulNote = recipe.notes.find(isMeaningfulLine);

  const chosen = meaningfulNote ?? meaningfulStep ?? recipe.steps[0] ?? recipe.notes[0];
  if (chosen) {
    return chosen.length > 140 ? `${chosen.slice(0, 137)}...` : chosen;
  }
  if (recipe.ingredients.length > 0) {
    return `Prepared with ${recipe.ingredients.slice(0, 4).join(', ')}.`;
  }
  return 'Traditional home-cooked preparation from Kanthi Pichaiah’s kitchen.';
}

export function scoreRecipeMatch(recipe: Recipe, normalizedQuery: string): number {
  if (!normalizedQuery) return 1;
  const terms = normalizedQuery.split(/\s+/).filter(Boolean);
  if (terms.length === 0) return 1;

  const title = recipe.title.toLowerCase();
  const groupLabel = getFoodGroupMeta(recipe.foodGroup).label.toLowerCase();
  const tags = recipe.tags.join(' ').toLowerCase();
  const ingredients = recipe.ingredients.join(' ').toLowerCase();
  const steps = recipe.steps.join(' ').toLowerCase();
  const notes = recipe.notes.join(' ').toLowerCase();
  const contributor = recipe.contributor.toLowerCase();

  let score = 0;
  for (const term of terms) {
    let termMatched = false;
    if (title === normalizedQuery) {
      score += 100;
      termMatched = true;
    } else if (title.includes(term)) {
      score += 30;
      termMatched = true;
    }
    if (groupLabel.includes(term) || tags.includes(term)) {
      score += 15;
      termMatched = true;
    }
    if (ingredients.includes(term)) {
      score += 12;
      termMatched = true;
    }
    if (steps.includes(term) || notes.includes(term) || contributor.includes(term)) {
      score += 6;
      termMatched = true;
    }
    if (!termMatched) {
      return 0;
    }
  }
  return score;
}

export function filterRecipes(recipes: Recipe[], options: RecipeFilterOptions): Recipe[] {
  const normalizedQuery = options.query.trim().toLowerCase();

  const matches: Array<{ recipe: Recipe; score: number }> = [];
  for (const recipe of recipes) {
    if (options.foodGroup !== 'all' && recipe.foodGroup !== options.foodGroup) {
      continue;
    }
    if (options.tag !== 'all' && !recipe.tags.includes(options.tag)) {
      continue;
    }
    const score = scoreRecipeMatch(recipe, normalizedQuery);
    if (score > 0) {
      matches.push({ recipe, score });
    }
  }

  if (normalizedQuery) {
    matches.sort((a, b) => b.score - a.score || a.recipe.title.localeCompare(b.recipe.title));
  }

  return matches.map((m) => m.recipe);
}

export function groupRecipesByFoodType(recipes: Recipe[]): GroupedRecipes[] {
  const map = new Map<FoodGroupId, Recipe[]>();
  for (const g of FOOD_GROUPS) {
    map.set(g.id, []);
  }
  for (const recipe of recipes) {
    const list = map.get(recipe.foodGroup);
    if (list) {
      list.push(recipe);
    }
  }
  return FOOD_GROUPS.map((group) => ({
    group,
    recipes: map.get(group.id) ?? [],
  })).filter((entry) => entry.recipes.length > 0);
}

export function countByFoodGroup(recipes: Recipe[]): Record<FoodGroupId, number> {
  const counts = {} as Record<FoodGroupId, number>;
  for (const g of FOOD_GROUPS) {
    counts[g.id] = 0;
  }
  for (const recipe of recipes) {
    counts[recipe.foodGroup] = (counts[recipe.foodGroup] ?? 0) + 1;
  }
  return counts;
}
