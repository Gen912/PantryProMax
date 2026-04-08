import { Router } from "express";
import { fetchRandomRecipes, fetchRecipesByIngredients, fetchRecipesByNutrients, getRecipesInformation, fetchRecipesByRescue, fetchRecipeById } from "../controllers/recipe.controller.js";
import { protectRoute } from "../middlewares/auth.middleware.js";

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

router.get('/info', getRecipesInformation);

/**
 * @route GET /api/recipes/rescue
 * @desc Fetch recipes using ingredients expiring within 7 days
 * @access Private
 */
router.get('/rescue', protectRoute, fetchRecipesByRescue);

/**
 * @route GET /api/recipes/:id
 * @desc Fetch full details of a single recipe by its Spoonacular ID
 * @access Public
 */
router.get('/:id', fetchRecipeById);


export default router;
