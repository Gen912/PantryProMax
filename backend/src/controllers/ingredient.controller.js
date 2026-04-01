import Ingredient from "../models/ingredient.model.js";
import { autocompleteIngredientSearch } from "../services/spoonacular.service.js";

/**
 * Create a new ingredient for the authenticated user
 * 
 * @param {Object} req - Request object
 * @param {Object} res - Response object
 * @returns {Promise<void>}
 */
export const createIngredient = async (req, res) => {
  try {
    const { name, category, quantity, unit, expiryDate } = req.body;

    // Validate required fields
    if (!name || quantity === undefined || !unit) {
      return res.status(400).json({ message: "Name, quantity, and unit are required." });
    }

    // Create ingredient with user reference
    const ingredient = new Ingredient({
      name,
      category,
      quantity,
      unit,
      expiryDate,
      user: req.user._id
    });

    const createdIngredient = await ingredient.save();
    res.status(201).json({
      message: "Ingredient added successfully.",
      ingredient: createdIngredient
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

/**
 * Get all ingredients for the authenticated user
 * 
 * @param {Object} req - Request object
 * @param {Object} res - Response object
 * @returns {Promise<void>}
 */
export const getUserIngredients = async (req, res) => {
  try {
    const ingredients = await Ingredient.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json({
      message: "Ingredients retrieved successfully.",
      count: ingredients.length,
      ingredients: ingredients
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Update an ingredient's quantity for the authenticated user
 * 
 * @param {Object} req - Request object
 * @param {Object} res - Response object
 * @returns {Promise<void>}
 */
export const updateIngredient = async (req, res) => {
  try {
    const { ingredientId } = req.params;
    const { quantity, expiryDate } = req.body;

    // Check if ingredient exists and belongs to the user
    const ingredient = await Ingredient.findOne({
      _id: ingredientId,
      user: req.user._id
    });

    if (!ingredient) {
      return res.status(404).json({ message: "Ingredient not found." });
    }

    // Update fields
    if (quantity !== undefined) {
      if (quantity < 0) {
        return res.status(400).json({ message: "Quantity cannot be negative." });
      }
      ingredient.quantity = quantity;
    }

    if (expiryDate) {
      ingredient.expiryDate = expiryDate;
    }

    const updatedIngredient = await ingredient.save();
    res.status(200).json({
      message: "Ingredient updated successfully.",
      ingredient: updatedIngredient
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

/**
 * Delete an ingredient for the authenticated user
 * 
 * @param {Object} req - Request object
 * @param {Object} res - Response object
 * @returns {Promise<void>}
 */
export const deleteIngredient = async (req, res) => {
  try {
    const { ingredientId } = req.params;

    // Check if ingredient exists and belongs to the user
    const ingredient = await Ingredient.findOne({
      _id: ingredientId,
      user: req.user._id
    });

    if (!ingredient) {
      return res.status(404).json({ message: "Ingredient not found." });
    }

    await Ingredient.findByIdAndDelete(ingredientId);
    res.status(200).json({ message: "Ingredient deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Get all categories and units for the authenticated user
 * 
 * @param {Object} req - Request object
 * @param {Object} res - Response object
 * @returns {Promise<void>}
 */
export const getIngredientEnums = async (req, res) => {
  try {
    // Get all categories and units from the Ingredient model
    const categories = Ingredient.schema.path('category').enumValues;
    const units = Ingredient.schema.path('unit').enumValues;
  
    res.status(200).json({
      message: "Categories and units retrieved successfully.",
      categories: categories,
      units: units
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

/**
 * Autocomplete ingredient names using external API
 * 
 * @param {Object} req - Request object
 * @param {Object} res - Response object
 * @returns {Promise<void>}
 */
export const autocompleteIngredients = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) {
      return res.status(400).json({ message: "Query parameter is required." });
    }

    const suggestions = await autocompleteIngredientSearch(query, 5);
    res.status(200).json({
      message: "Autocomplete suggestions retrieved successfully.",
      suggestions
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
