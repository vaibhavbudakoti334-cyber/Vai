import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SOURDOUGH_RECIPES,
  getRecipesForLoaf,
  scaleIngredientText,
  filterRecipes,
  sortRecipes,
  sortAndFilterRecipes,
  recipeMatchesIngredient,
  formatRecipeForClipboard,
} from './recipes';

test('SOURDOUGH_RECIPES contains complete vegetarian recipes with loaf pairings', () => {
  assert.ok(SOURDOUGH_RECIPES.length >= 9, 'Should have at least 9 curated vegetarian recipes');
  for (const recipe of SOURDOUGH_RECIPES) {
    assert.ok(recipe.id, 'Recipe must have an id');
    assert.ok(recipe.title, 'Recipe must have a title');
    assert.ok(recipe.breadAge, 'Recipe must recommend bread age');
    assert.equal(recipe.dietary, '100% Vegetarian');
    assert.ok(recipe.image, 'Recipe must have image');
    assert.ok(recipe.ingredients.length > 0, 'Recipe must have ingredients');
    assert.ok(recipe.instructions.length > 0, 'Recipe must have instructions');
    assert.ok(recipe.bakerTip, 'Recipe must have chef tip');
  }
});

test('getRecipesForLoaf correctly pairs recipes with each gourmet loaf', () => {
  const sourdoughRecipes = getRecipesForLoaf('classic-sourdough');
  assert.ok(sourdoughRecipes.some((r) => r.id === 'green-goddess-toast'));
  assert.ok(sourdoughRecipes.some((r) => r.id === 'sourdough-welsh-rarebit'));

  const wholeWheatRecipes = getRecipesForLoaf('whole-wheat-brown');
  assert.ok(wholeWheatRecipes.some((r) => r.id === 'loaded-hummus-veggie-sandwich'));

  const seededMultigrainRecipes = getRecipesForLoaf('seeded-multigrain');
  assert.ok(seededMultigrainRecipes.some((r) => r.id === 'radish-ricotta-seeded-toast'));

  const ryeRecipes = getRecipesForLoaf('dark-rye');
  assert.ok(ryeRecipes.some((r) => r.id === 'rye-gruyere-onion-melt'));

  const speltRecipes = getRecipesForLoaf('ancient-spelt');
  assert.ok(speltRecipes.some((r) => r.id === 'spelt-french-toast-berries'));

  const ciabattaRecipes = getRecipesForLoaf('rustic-ciabatta');
  assert.ok(ciabattaRecipes.some((r) => r.id === 'ciabatta-grilled-veggie-pesto'));

  const baguetteRecipes = getRecipesForLoaf('french-baguette');
  assert.ok(baguetteRecipes.some((r) => r.id === 'air-fryer-cheesy-garlic-baguette'));

  const walnutCranberryRecipes = getRecipesForLoaf('walnut-cranberry');
  assert.ok(walnutCranberryRecipes.some((r) => r.id === 'fig-ricotta-walnut-toast'));
});

test('scaleIngredientText scales whole numbers and fractions correctly', () => {
  assert.equal(scaleIngredientText('4 cups stale sourdough', 1), '4 cups stale sourdough');
  assert.equal(scaleIngredientText('4 cups stale sourdough', 2), '8 cups stale sourdough');
  assert.equal(scaleIngredientText('1/2 cup olive oil', 2), '1 cup olive oil');
  assert.equal(scaleIngredientText('1/4 cup capers', 2), '1/2 cup capers');
  assert.equal(scaleIngredientText('2 tbsp vinegar', 2), '4 tbsp vinegar');
});

test('filterRecipes correctly filters by category, ingredient and meal type search terms', () => {
  const allRecipes = filterRecipes(SOURDOUGH_RECIPES, '', 'all');
  assert.equal(allRecipes.length, SOURDOUGH_RECIPES.length);

  // Search by ingredient: "avocado" should match Green Goddess toast
  const searchAvocado = filterRecipes(SOURDOUGH_RECIPES, 'avocado', 'all');
  assert.ok(searchAvocado.some((r) => r.id === 'green-goddess-toast'));

  // Search by ingredient: "hummus" should match loaded veggie sandwich
  const searchHummus = filterRecipes(SOURDOUGH_RECIPES, 'hummus', 'all');
  assert.ok(searchHummus.some((r) => r.id === 'loaded-hummus-veggie-sandwich'));

  // Search by style/meal type: "toast"
  const searchToast = filterRecipes(SOURDOUGH_RECIPES, '', 'toast');
  assert.ok(searchToast.length >= 2);

  // Search by loaf filter
  const ryeOnly = filterRecipes(SOURDOUGH_RECIPES, '', 'all', 'dark-rye');
  assert.ok(ryeOnly.some((r) => r.id === 'rye-gruyere-onion-melt'));

  // Dedicated ingredient filter including compound "Figs & Honey" and accent "Gruyère"
  const figsHoney = filterRecipes(SOURDOUGH_RECIPES, '', 'all', 'all', 'Figs & Honey');
  assert.ok(figsHoney.some((r) => r.id === 'fig-ricotta-walnut-toast'));

  const gruyere = filterRecipes(SOURDOUGH_RECIPES, '', 'all', 'all', 'Gruyère');
  assert.ok(gruyere.some((r) => r.id === 'rye-gruyere-onion-melt'));
});

test('sortAndFilterRecipes sorts by Style, Gourmet Bread, and Ingredients', () => {
  // Sort by Style ascending (toasts come first)
  const byStyleAsc = sortAndFilterRecipes(SOURDOUGH_RECIPES, { sortBy: 'style-asc' });
  assert.equal(byStyleAsc[0].style, 'toast');
  assert.equal(byStyleAsc[byStyleAsc.length - 1].style, 'topping');

  // Sort by Gourmet Bread A-Z
  const byBreadAsc = sortAndFilterRecipes(SOURDOUGH_RECIPES, { sortBy: 'bread-asc' });
  assert.ok(
    (byBreadAsc[0].loafName || '').localeCompare(byBreadAsc[byBreadAsc.length - 1].loafName || '') <= 0
  );

  // Sort by Ingredients count (fewest first vs most first)
  const fewestIngs = sortAndFilterRecipes(SOURDOUGH_RECIPES, { sortBy: 'ingredients-fewest' });
  assert.ok(
    fewestIngs[0].ingredients.length <= fewestIngs[fewestIngs.length - 1].ingredients.length
  );

  const mostIngs = sortAndFilterRecipes(SOURDOUGH_RECIPES, { sortBy: 'ingredients-most' });
  assert.ok(
    mostIngs[0].ingredients.length >= mostIngs[mostIngs.length - 1].ingredients.length
  );
});

test('formatRecipeForClipboard outputs a readable printable card', () => {
  const first = SOURDOUGH_RECIPES[0];
  const formatted = formatRecipeForClipboard(first, 2);
  assert.ok(formatted.includes('THE GREEN GODDESS SOURDOUGH TOAST'));
  assert.ok(formatted.includes('4 servings'));
  assert.ok(formatted.includes('INGREDIENTS:'));
  assert.ok(formatted.includes('INSTRUCTIONS:'));
  assert.ok(formatted.includes('100% Vegetarian'));
});

