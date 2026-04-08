import { getRandomRecipes, findRecipesByIngredients, getRecipeInfo, findRecipesByNutrients, getRecipeById } from "../services/spoonacular.service.js";
import Ingredient from "../models/ingredient.model.js";

/**
 * Controller to handle fetching random recipes
 * 
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
export const fetchRandomRecipes = async (req, res) => {
  try {
    // Get the requested number of recipes from query params, or default to 5
    const number = req.query.number ? parseInt(req.query.number) : 5;
    
    // Call the spoonacular service to fetch recipes
    const data = await getRandomRecipes(number);
    
    // Send the data back to the client
    res.status(200).json({
      success: true,
      data: data.recipes
    });
  } catch (error) {
    console.error("Error in fetchRandomRecipes controller:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch random recipes",
      error: error.message
    });
  }
};

/**
 * Controller to handle fetching recipes based on a list of ingredients
 * 
 * The request object should have a list of ingredients in the format of a comma-separated string,
 * and an optional number of recipes to return.
 * 
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * 
 * @example
 * GET /api/recipes/ingredients?ingredients=chicken,carrots,spinach&number=5
 */
export const fetchRecipesByIngredients = async (req, res) => {
  try {
    // Get the ingredients from query params, expecting a comma-separated string
    const ingredientsQuery = req.query.ingredients;
    
    // Validate the ingredients query
    if (!ingredientsQuery) {
      return res.status(400).json({
        success: false,
        message: "Ingredients are required. Please provide add ingredients to your inventory."
      });
    }

    // Split the comma-separated string into an array and trim whitespace
    const ingredientsList = ingredientsQuery.split(',').map(i => i.trim()).filter(i => i.length > 0);
    
    if (ingredientsList.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide at least one valid ingredient."
      });
    }

    // Get the requested number of recipes from query params, or default to 5
    const number = req.query.number ? parseInt(req.query.number) : 5;
    
    // Call the spoonacular service to fetch recipes by ingredients
    const data = await findRecipesByIngredients(ingredientsList, number);
    
    // Send the data back to the client
    res.status(200).json({
      success: true,
      data: data
    });
  } catch (error) {
    console.error("Error in fetchRecipesByIngredients controller:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch recipes by ingredients",
      error: error.message
    });
  }
};


/**
 * Controller to handle fetching recipes based on nutritional requirements
 * 
 * The request object can contain various min/max nutrient parameters 
 * (e.g., minCarbs, maxProtein, minCalories) and an optional number of recipes.
 * 
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * 
 * @example
 * GET /api/recipes/nutrients?minProtein=10&maxFat=50&number=5
 */
export const fetchRecipesByNutrients = async (req, res) => {
  try {
    // Get the nutrients from query params, expecting a JSON string
    const nutrientsQuery = req.query.nutrients;

    // Validate the nutrients query
    if (!nutrientsQuery) {
      return res.status(400).json({
        success: false,
        message: "Nutrients are required. Please provide a JSON string of nutrients."
      });
    }

    // Parse the nutrients query
    let nutrients;
    try {
        nutrients = JSON.parse(nutrientsQuery);
    } catch (e) {
        return res.status(400).json({
            success: false,
            message: "Invalid nutrients format. Must be a valid JSON string."
        });
    }

    // Get the requested number of recipes from query params, or default to 5
    const number = req.query.number ? parseInt(req.query.number) : 5;
    
    // Call the spoonacular service to fetch recipes by nutrients
    const data = await findRecipesByNutrients(nutrients, number);

    // Send the data back to the client
    res.status(200).json({
      success: true,
      data: data
    });
  } catch (error) {
    console.error("Error in fetchRecipesByNutrients controller:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch recipes by nutrients",
      error: error.message
    });
  }
};

export const getRecipesInformation = async (req, res) => {
  try {

    const ids = req.query.ids; // e.g. ?ids=12345,67890
    
    if (!ids) {
      return res.status(400).json({
        success: false,
        message: "Recipe IDs are required"
      });
    }

    const data = await getRecipeInfo(ids); // ✅ correct

    res.status(200).json({
      success: true,
      data: data
    });
  } catch (error) {
    console.error("Error in getRecipesInformation controller:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch recipe information",
      error: error.message
    });
  }
};

/**
 * Controller to handle fetching recipes based on ingredients expiring soon
 * 
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * 
 * @example
 * GET /api/recipes/rescue?number=5
 */
export const fetchRecipesByRescue = async (req, res) => {
  try {
    // Get the requested number of recipes from query params, or default to 5
    const number = req.query.number ? parseInt(req.query.number) : 5;
    
    // Get the date 7 days from now
    const nextWeek = new Date();
    nextWeek.setDate(nextWeek.getDate() + 7);

    // Find all ingredients for this user that expire within the next 7 days
    const expiringSoon = await Ingredient.find({ 
        user: req.user._id,
        expiryDate: { 
            $exists: true, 
            $ne: null,
            $lte: nextWeek
        } 
    }).sort({ expiryDate: 1 });

    // Return if no ingredients are expiring soon
    if (expiringSoon.length === 0) {
        return res.status(200).json({
            success: true,
            message: "No ingredients are expiring soon!",
            data: []
        });
    }

    // Extract just the names of the expiring ingredients for the Spoonacular API
    const ingredientNames = expiringSoon.map(ing => ing.name);
    
    // Call the spoonacular service to fetch recipes by ingredients
    const data = await findRecipesByIngredients(ingredientNames, number);

    // Send the data back to the client
    res.status(200).json({
        success: true,
        data: data
    });
  } catch (error) {
    console.error("Error in fetchRecipesByRescue controller:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch recipes by rescue",
      error: error.message
    });
  }
};

/**
 * Controller to fetch a single recipe's full details by Spoonacular ID
 *
 * @param {Object} req - Express request object (req.params.id = recipe ID)
 * @param {Object} res - Express response object
 *
 * @example
 * GET /api/recipes/716429
 */
export const fetchRecipeById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id || isNaN(Number(id))) {
      return res.status(400).json({
        success: false,
        message: "A valid numeric recipe ID is required."
      });
    }

    const data = await getRecipeById(id);

    res.status(200).json({
      success: true,
      data: data
    });
  } catch (error) {
    console.error("Error in fetchRecipeById controller:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch recipe details",
      error: error.message
    });
  }
};
