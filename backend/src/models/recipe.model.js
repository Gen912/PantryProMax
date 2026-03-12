import mongoose from "mongoose";

/**
 * Recipe Schema
 * 
 * Represents a saved and potentially customized recipe.
 * Users can import a recipe from Spoonacular and customize it.
 * 
 * @typedef {Object} Recipe
 * @property {number} spoonacularId - Reference to the original Spoonacular recipe if imported
 * @property {string} title - The title of the recipe (required)
 * @property {string} summary - A brief summary or description of the recipe
 * @property {number} readyInMinutes - Total time required to prepare and cook the recipe in minutes
 * @property {Object[]} ingredients - The list of ingredients needed for this recipe
 * @property {string} ingredients.name - Name of the ingredient
 * @property {number} ingredients.amount - Quantity of the ingredient
 * @property {string} ingredients.unit - Unit of measurement for the ingredient amount
 * @property {mongoose.Schema.Types.ObjectId} ingredients.inventoryItem - Optional reference to a user's inventory item
 * @property {string[]} instructions - The list of steps
 * @property {mongoose.Schema.Types.ObjectId} user - Reference to the user who saved/created the recipe (required)
 * @property {boolean} isFavorite - Whether the user has marked this recipe as a favorite
 * @property {Date} createdAt - Automatically generated creation timestamp
 * @property {Date} updatedAt - Automatically generated update timestamp
 */
const recipeSchema = new mongoose.Schema({
  // Reference to the original Spoonacular recipe if it was imported from there
  spoonacularId: {
    type: Number,
    required: false
  },
  
  title: {
    type: String,
    required: [true, 'Recipe title is required'],
    trim: true
  },

  summary: {
    type: String,
  },
  
  readyInMinutes: {
    type: Number,
  },
  
  // The list of ingredients needed for this recipe
  ingredients: [{
    name: {
      type: String,
      required: true
    },
    amount: {
      type: Number,
      required: true
    },
    unit: {
      type: String,
      required: true
    },
    // Optional reference to a user's inventory item to see if they have it
    inventoryItem: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Ingredient'
    }
  }],
  
  // The list of steps
  instructions: [{
    type: String 
  }],
  
  // Link to the user who saved/created the recipe
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  isFavorite: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

const Recipe = mongoose.model('Recipe', recipeSchema);

export default Recipe;
