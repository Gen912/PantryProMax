import assert from 'assert';

// --- Mock Models / Data ---
const recipes = [
  {
    id: 1,
    name: 'Pasta with Tomato Sauce',
    ingredients: [
      { name: 'Pasta', quantity: 200, unit: 'g' },
      { name: 'Tomato Sauce', quantity: 150, unit: 'ml' }
    ]
  },
  {
    id: 2,
    name: 'Chicken Salad',
    ingredients: [
      { name: 'Chicken Breast', quantity: 1, unit: 'piece' },
      { name: 'Lettuce', quantity: 100, unit: 'g' },
      { name: 'Salad Dressing', quantity: 30, unit: 'ml' }
    ]
  }
];

// --- Mock Logic to Test ---
/**
 * Generates meals (recipes) based on the available ingredients in the pantry.
 * 
 * @param {Array} pantry - Array of ingredient objects currently in the pantry. e.g., [{ name: 'Pasta', quantity: 500, unit: 'g' }]
 * @param {Array} availableRecipes - Array of recipe objects to check against.
 * @returns {Array} - Array of recipe objects that can be made with the pantry ingredients.
 */
function generateMeals(pantry, availableRecipes) {
  const generated = [];

  for (const recipe of availableRecipes) {
    let canMakeRecipe = true;

    for (const recipeIngredient of recipe.ingredients) {
      // Find the corresponding ingredient in the pantry
      const pantryItem = pantry.find(item => item.name.toLowerCase() === recipeIngredient.name.toLowerCase());

      // If item not in pantry or insufficient quantity
      if (!pantryItem || pantryItem.quantity < recipeIngredient.quantity) {
        canMakeRecipe = false;
        break; // No need to check other ingredients for this recipe
      }
      
      // We assume unit conversions are not needed for this simple acceptance test, 
      // or that they match exactly.
    }

    if (canMakeRecipe) {
      generated.push(recipe);
    }
  }

  return generated;
}

// --- Test Cases ---
function runTests() {
  console.log("Running Acceptance Test: Meal Generation\n");

  // Test Case 1: Pantry has sufficient ingredients for both recipes
  console.log("Test Case 1: Sufficient ingredients for both recipes");
  const pantry1 = [
    { name: 'Pasta', quantity: 500, unit: 'g' },
    { name: 'Tomato Sauce', quantity: 300, unit: 'ml' },
    { name: 'Chicken Breast', quantity: 2, unit: 'piece' },
    { name: 'Lettuce', quantity: 200, unit: 'g' },
    { name: 'Salad Dressing', quantity: 100, unit: 'ml' }
  ];
  const result1 = generateMeals(pantry1, recipes);
  assert.strictEqual(result1.length, 2, "Should generate exactly 2 meals");
  assert.strictEqual(result1.some(r => r.name === 'Pasta with Tomato Sauce'), true, "Should include Pasta");
  assert.strictEqual(result1.some(r => r.name === 'Chicken Salad'), true, "Should include Salad");
  console.log("✅ Passed: Test Case 1\n");

  // Test Case 2: Pantry has sufficient ingredients for only one recipe
  console.log("Test Case 2: Insufficient ingredients for one recipe");
  const pantry2 = [
    { name: 'Pasta', quantity: 500, unit: 'g' },
    { name: 'Tomato Sauce', quantity: 50, unit: 'ml' }, // insufficient Tomato Sauce (needs 150ml)
    { name: 'Chicken Breast', quantity: 2, unit: 'piece' },
    { name: 'Lettuce', quantity: 200, unit: 'g' },
    { name: 'Salad Dressing', quantity: 100, unit: 'ml' }
  ];
  const result2 = generateMeals(pantry2, recipes);
  assert.strictEqual(result2.length, 1, "Should generate exactly 1 meal");
  assert.strictEqual(result2[0].name, 'Chicken Salad', "Should only include Chicken Salad");
  console.log("✅ Passed: Test Case 2\n");

  // Test Case 3: Missing items entirely in the pantry
  console.log("Test Case 3: Missing items completely");
  const pantry3 = [
    { name: 'Chicken Breast', quantity: 2, unit: 'piece' },
    { name: 'Salad Dressing', quantity: 100, unit: 'ml' }
    // Missing Lettuce completely
  ];
  const result3 = generateMeals(pantry3, recipes);
  assert.strictEqual(result3.length, 0, "Should generate 0 meals");
  console.log("✅ Passed: Test Case 3\n");
  
  // Test Case 4: Edge Case - Pantry empty
  console.log("Test Case 4: Empty pantry");
  const pantryEmpty = [];
  const resultEmpty = generateMeals(pantryEmpty, recipes);
  assert.strictEqual(resultEmpty.length, 0, "Should generate 0 meals");
  console.log("✅ Passed: Test Case 4\n");
  
  console.log("🎉 All Acceptance Tests Passed!");
}

try {
  runTests();
} catch (error) {
  console.error("❌ Test Failed:", error.message);
  process.exit(1);
}
