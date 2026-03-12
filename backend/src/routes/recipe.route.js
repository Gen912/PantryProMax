import { Router } from "express";
import { fetchRandomRecipes } from "../controllers/recipe.controller.js";

const router = Router();

/**
 * @route GET /api/recipes/random
 * @desc Fetch random recipes from Spoonacular API by calling getRandomRecipes() service
 * @access Private
 */
router.get('/random', fetchRandomRecipes);

export default router;
