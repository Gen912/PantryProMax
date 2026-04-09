import { Router } from "express";
import { createIngredient, getUserIngredients, updateIngredient, deleteIngredient, getIngredientEnums, autocompleteIngredients } from "../controllers/ingredient.controller.js";
import { protectRoute } from "../middlewares/auth.middleware.js";

const router = Router();

/**
 * @route   POST /api/ingredients/
 * @desc    Create a new ingredient for the authenticated user
 * @access  Private
 */
router.post("/", protectRoute, createIngredient);

/**
 * @route   GET /api/ingredients/
 * @desc    Get all ingredients for the authenticated user
 * @access  Private
 */
router.get("/", protectRoute, getUserIngredients);

/**
 * @route   PUT /api/ingredients/:ingredientId
 * @desc    Update a specific ingredient's quantity or expiryDate
 * @access  Private
 */
router.put("/:ingredientId", protectRoute, updateIngredient);

/**
 * @route   DELETE /api/ingredients/:ingredientId
 * @desc    Delete a specific ingredient
 * @access  Private
 */
router.delete("/:ingredientId", protectRoute, deleteIngredient);

/**
 * @route   GET /api/ingredients/enums
 * @desc    Get all categories and units for the authenticated user
 * @access  Private
 */
router.get("/enums", protectRoute, getIngredientEnums);

/**
 * @route   GET /api/ingredients/autocomplete
 * @desc    Get ingredient name autocomplete suggestions
 * @access  Private
 */
router.get("/autocomplete", protectRoute, autocompleteIngredients);

export default router;
