import { getRandomRecipes } from "../services/spoonacular.service.js";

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
