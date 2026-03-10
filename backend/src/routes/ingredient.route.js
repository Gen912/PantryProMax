import { Router } from "express";
import { createIngredient, getUserIngredients, updateIngredient, deleteIngredient } from "../controllers/ingredient.controller.js";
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

export default router;
