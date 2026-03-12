import dotenv from "dotenv";
dotenv.config();

/** Spoonacular API base url */
const BASE_URL = "https://api.spoonacular.com/";
const SPOONACULAR_API_KEY = process.env.SPOONACULAR_API_KEY;

/**
 * 
 * @param {*} ingredients 
 * @param {*} number 
 * @returns 
 */
export const findRecipesByIngredients = async (ingredients, number = 5) => {
  if (!SPOONACULAR_API_KEY) {
    throw new Error("Spoonacular API key is not configured. Add SPOONACULAR_API_KEY to your .env file");
  }

  try {
    const ingredientsParam = ingredients.map(ingredient => encodeURIComponent(ingredient)).join(",+");

    const url = `${BASE_URL}/recipes/findByIngredients?ingredients=${ingredientsParam}&number=${number}&apiKey=${SPOONACULAR_API_KEY}`;

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Spoonacular API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching recipes by ingredients from Spoonacular API:", error);
    throw error;
  }
};

/**
 * 
 * @param {*} nutrients 
 * @param {*} number 
 * @returns 
 */
export const findRecipesByNutrients = async (nutrients, number = 5) => {
  if (!SPOONACULAR_API_KEY) {
    throw new Error("Spoonacular API key is not configured. Add SPOONACULAR_API_KEY to your .env file");
  }

  try {
    const params = {
      ...nutrients,
      number: number.toString(),
      apiKey: SPOONACULAR_API_KEY
    };

    const queryParams = new URLSearchParams(params).toString();
    const url = `${BASE_URL}/recipes/findByNutrients?${queryParams}`;

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Spoonacular API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching recipes by nutrients from Spoonacular API:", error);
    throw error;
  }
};
