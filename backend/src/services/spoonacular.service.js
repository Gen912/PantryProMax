import dotenv from "dotenv";

import mongoose from "mongoose";
dotenv.config();

/** Spoonacular API base url */
const BASE_URL = "https://api.spoonacular.com/";
const SPOONACULAR_API_KEY = process.env.SPOONACULAR_API_KEY;

/**
 * Find recipes from Spoonacular API based on a list of ingredients.
 * 
 * This function receives a list of ingredients, and uses them along with the number of recipes
 * to construct a URL-encoded query parameter string that will be safely used in an API request.
 * 
 * @param {string[]} ingredients - The list of ingredients to find recipes for
 * @param {number} number - The number of recipes to find (default = 5)
 * @returns {Promise<Object[]>} The list of recipes
 * 
 * @example const recipes = await findRecipesByIngredients(["eggs", "milk", "flour"]);
 * @example
 * // The number of recipes is specified
 * const recipes = await findRecipesByIngredients(["eggs", "milk", "flour"], 10);
 */
export const findRecipesByIngredients = async (ingredients, number = 5) => {
  // Validate Spoonacular API
  if (!SPOONACULAR_API_KEY) {
    throw new Error("Spoonacular API key is not configured. Add SPOONACULAR_API_KEY to your .env file");
  }

  try {
    // Set up the parameters for the API request
    const ingredientsParam = ingredients
      .map(i => encodeURIComponent(i))
      .join(",+");

    // Convert the parameters to a query string for the URL
    const url = `${BASE_URL}/recipes/findByIngredients?ingredients=${ingredientsParam}&ranking=2&number=${number}&apiKey=${SPOONACULAR_API_KEY}`;

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Spoonacular API error: ${response.status} ${response.statusText}`);
    }

    // The findByIngredients endpoint returns simplified recipes without detailed information.
    const simpleRecipes = await response.json();
    
    // If no recipes found, return empty array immediately
    if (!simpleRecipes || simpleRecipes.length === 0) {
      return [];
    }
    
    // Retrieve the recipes' detailed information at /api.spoonacular.com/recipes/informationBulk using their IDs 
    const recipeIds = simpleRecipes.map(recipe => recipe.id).join(',');
    
    // Set up the parameters for the bulk query that will be used at /recipes/informationBulk
    const bulkUrl = `${BASE_URL}/recipes/informationBulk?ids=${recipeIds}&apiKey=${SPOONACULAR_API_KEY}`;
    const bulkResponse = await fetch(bulkUrl);
    
    // Validate the response from the bulk query
    if (!bulkResponse.ok) {
        // If the bulk query fails, return the simple recipes instead
        console.warn(`Spoonacular Bulk API error: ${bulkResponse.status}. Falling back to simple recipes.`);
        return simpleRecipes;
    }
    
    const fullRecipes = await bulkResponse.json();
    return fullRecipes;
  } catch (error) {
    console.error("Error fetching recipes by ingredients from Spoonacular API:", error);
    throw error;
  }
};

/**
 * Find recipes from Spoonacular API based on a list of nutrients.
 * 
 * This function receives an object consisting of nutrients, and uses them along with the number of recipes
 * to construct a URL-encoded query parameter string that will be safely used in an API request. Each nutrient 
 * can have either minimum or maximum value, or both.
 * 
 * @param {Object} nutrients - The list of nutrients to find recipes for
 * @param {number} number - The number of recipes to find (default = 5)
 * @returns {Promise<Object[]>} The list of recipes
 * 
 * @example const recipes = await findRecipesByNutrients({ minCalories: 100, maxCalories: 500 });
 * @example
 * // The number of recipes is specified
 * const recipes = await findRecipesByNutrients({ minCalories: 100, maxCalories: 500 }, 10);
 */
export const findRecipesByNutrients = async (nutrients, number = 5) => {
  // Validate Spoonacular API
  if (!SPOONACULAR_API_KEY) {
    throw new Error("Spoonacular API key is not configured. Add SPOONACULAR_API_KEY to your .env file");
  }

  try {
    // Set up the parameters for the API request
    const params = {
      ...nutrients,
      number: number.toString(),
      apiKey: SPOONACULAR_API_KEY
    };

    // Convert the parameters to a query string for the URL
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



export const getRecipeInfo = async (identity) => {
  // Validate Spoonacular API
  if (!SPOONACULAR_API_KEY) {
    throw new Error("Spoonacular API key is not configured. Add SPOONACULAR_API_KEY to your .env file");
  }

  try {
    // Set up the parameters for the API request
    const params = {
      ids: identity,
      includeNutrition: true,
      apiKey: SPOONACULAR_API_KEY
    };

    // Convert the parameters to a query string for the URL
    const queryParams = new URLSearchParams(params).toString();
    const url = `${BASE_URL}/recipes/informationBulk?${queryParams}`;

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





/**
 * Find similar recipes based on a give recipe ID using Spoonacular API
 * 
 * @param {Number} recipeId - The ID of the recipe to find similar recipes for
 * @param {Number} number - The number of similar recipes to find
 * @returns {Promise<Array<Object>>} - The list of similar recipes
 * 
 * @example const similarRecipes = await findSimilarRecipes(recipeId);
 * @example
 * // Specify the number of recipes
 * const similarRecipes = await findSimilarRecipes(recipeId, 10);
 */
export const findSimilarRecipes = async (recipeId, number = 5) => {
  // Validate Spoonacular API
  if (!SPOONACULAR_API_KEY) {
    throw new Error("Spoonacular API key is not configured. Add SPOONACULAR_API_KEY to your .env file");
  }

  try {
    /**
     * Spoonacular API includes the original recipe in the response, but then it excludes it from the result
     * This is why we request for one more recipe than needed, to get the actual number of recipes
     */
    const requestedNumber = number + 1;
    
    // Set up the parameters for the API request
    const params = {
      number: requestedNumber.toString(),
      apiKey: SPOONACULAR_API_KEY
    };

    // Convert the parameters to a query string for the URL
    const queryParams = new URLSearchParams(params).toString();
    const url = `${BASE_URL}/recipes/${recipeId}/similar/${queryParams}`;

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Spoonacular API error: ${response.status} ${response.statusText}`);
    }

    // Convert the response to JSON
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching similar recipes from Spoonacular API:", error);
    throw error;
  }
};

/**
 * Find random recipes using the Spoonacular API
 * 
 * @param {number} number - The number of random recipes to fetch (default = 5, max = 100)
 * @returns {Promise<Object>} An object containing an array of random recipes
 * 
 * @example const randomRecipes = await getRandomRecipes();
 * @example
 * // Fetch 10 random recipes
 * const randomRecipes = await getRandomRecipes(10);
 */
export const getRandomRecipes = async (number = 5) => {
  // Validate Spoonacular API
  if (!SPOONACULAR_API_KEY) {
    throw new Error("Spoonacular API key is not configured. Add SPOONACULAR_API_KEY to your .env file");
  }

  try {
    // Set up the parameters for the API request
    const params = {
      number: number.toString(),
      apiKey: SPOONACULAR_API_KEY
    };

    // Convert the parameters to a query string for the URL
    const queryParams = new URLSearchParams(params).toString();
    const url = `${BASE_URL}/recipes/random?${queryParams}`;

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Spoonacular API error: ${response.status} ${response.statusText}`);
    }

    // Convert the response to JSON
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching random recipes from Spoonacular API:", error);
    throw error;
  }
};

/**
 * Autocomplete ingredient search using Spoonacular API
 * 
 * @param {string} query - The partial ingredient name to search for
 * @param {number} number - The number of results to return (default = 5)
 * @returns {Promise<Object[]>} A list of ingredient suggestions
 */
export const autocompleteIngredientSearch = async (query, number = 5) => {
  if (!SPOONACULAR_API_KEY) {
    throw new Error("Spoonacular API key is not configured. Add SPOONACULAR_API_KEY to your .env file");
  }

  try {
    const params = {
      query,
      number: number.toString(),
      metaInformation: "true",
      apiKey: SPOONACULAR_API_KEY
    };

    const queryParams = new URLSearchParams(params).toString();
    const url = `${BASE_URL}/food/ingredients/autocomplete?${queryParams}`;

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Spoonacular API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching ingredient autocomplete from Spoonacular API:", error);
    throw error;
  }
};

/**
 * Get full details for a single recipe by its Spoonacular ID.
 *
 * @param {number|string} recipeId - The Spoonacular recipe ID
 * @returns {Promise<Object>} The full recipe object including instructions
 *
 * @example const recipe = await getRecipeById(716429);
 */
export const getRecipeById = async (recipeId) => {
  if (!SPOONACULAR_API_KEY) {
    throw new Error("Spoonacular API key is not configured. Add SPOONACULAR_API_KEY to your .env file");
  }

  try {
    const params = new URLSearchParams({
      includeNutrition: "true",
      apiKey: SPOONACULAR_API_KEY
    });
    const url = `${BASE_URL}recipes/${recipeId}/information?${params.toString()}`;

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Spoonacular API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching recipe by ID from Spoonacular API:", error);
    throw error;
  }
};
