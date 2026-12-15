import test from 'node:test';
import assert from 'node:assert/strict';
import { RECIPES, FOOD_GROUPS } from '../data/recipes';
import {
  filterRecipes,
  groupRecipesByFoodType,
  countByFoodGroup,
  getRecipeExcerpt,
} from './recipeLogic';

test('dataset includes all 10 food groups and over 150 recipes', () => {
  assert.equal(FOOD_GROUPS.length, 10);
  assert.ok(RECIPES.length >= 160, `Expected >=160 recipes, got ${RECIPES.length}`);
  for (const r of RECIPES) {
    assert.ok(r.id.length > 0);
    assert.ok(r.title.length > 0);
    assert.ok(r.steps.length > 0 || r.notes.length > 0, `Recipe ${r.title} missing steps and notes`);
  }
});

test('filterRecipes matches title, ingredient, and food group accurately', () => {
  const sodhiMatches = filterRecipes(RECIPES, { query: 'sodhi', foodGroup: 'all', tag: 'all' });
  assert.ok(sodhiMatches.some((r) => r.id === 'sodhi'));
  assert.equal(sodhiMatches[0].id, 'sodhi');

  const tamarindMatches = filterRecipes(RECIPES, {
    query: 'tamarind',
    foodGroup: 'chutneys-thovayals',
    tag: 'all',
  });
  assert.ok(tamarindMatches.length > 0);
  for (const r of tamarindMatches) {
    assert.equal(r.foodGroup, 'chutneys-thovayals');
  }
});

test('filterRecipes supports dietary and heritage tag filtering', () => {
  const diabetic = filterRecipes(RECIPES, {
    query: '',
    foodGroup: 'all',
    tag: 'Diabetic-Friendly',
  });
  assert.ok(diabetic.length >= 4);
  for (const r of diabetic) {
    assert.ok(r.tags.includes('Diabetic-Friendly'));
  }
});

test('groupRecipesByFoodType and countByFoodGroup preserve full counts', () => {
  const grouped = groupRecipesByFoodType(RECIPES);
  const counts = countByFoodGroup(RECIPES);
  const totalGrouped = grouped.reduce((sum, g) => sum + g.recipes.length, 0);
  const totalCounts = Object.values(counts).reduce((a, b) => a + b, 0);
  assert.equal(totalGrouped, RECIPES.length);
  assert.equal(totalCounts, RECIPES.length);
});

test('getRecipeExcerpt always returns non-empty readable summary', () => {
  for (const r of RECIPES.slice(0, 20)) {
    const excerpt = getRecipeExcerpt(r);
    assert.ok(excerpt.length > 10);
  }
});

test('original recipe photos are preserved with valid https URLs', () => {
  const withImages = RECIPES.filter((r) => r.images && r.images.length > 0);
  assert.equal(withImages.length, 39);
  for (const r of withImages) {
    for (const url of r.images ?? []) {
      assert.ok(url.startsWith('https://'), `Expected https image URL for ${r.title}: ${url}`);
    }
  }
  const batter = RECIPES.find((r) => r.id === 'idly-or-dosai-mavu-batter');
  assert.ok(batter?.images && batter.images.length === 2);
});
