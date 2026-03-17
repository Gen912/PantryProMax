import { Router } from "express";
import { fetchRandomRecipes, fetchRecipesByIngredients, fetchRecipesByNutrients } from "../controllers/recipe.controller.js";

const router = Router();

/**
 * @route GET /api/recipes/random
 * @desc Fetch random recipes from Spoonacular API by calling getRandomRecipes() service
 * @access Private
 */
router.get('/random', fetchRandomRecipes);


/**
 * @route GET /api/recipes/ingredients
 * @desc Fetch recipes by ingredients from Spoonacular API by calling findRecipesByIngredients() service
 * @access Private
 */
router.get('/ingredients', fetchRecipesByIngredients);


/**
 * @route GET /api/recipes/nutrients
 * @desc Fetch recipes by nutrients from Spoonacular API by calling findRecipesByNutrients() service
 * @access Private
 */
router.get('/nutrients', fetchRecipesByNutrients);

export default router;
