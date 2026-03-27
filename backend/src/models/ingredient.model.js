import mongoose from "mongoose";

/**
 * Ingredient Schema
 * 
 * Represents an ingredient stored in the user's inventory.
 * 
 * @typedef {Object} Ingredient Document
 * @property {string} name - Name of the ingredient (required, unique per user)
 * @property {string} category - Category of the ingredient (required, enum)
 * @property {number} quantity - Quantity of the ingredient (required, non-negative)
 * @property {string} unit - Unit of measurement (required, enum)
 * @property {Date} expiryDate - Expiry date of the ingredient
 * @property {mongoose.Schema.Types.ObjectId} user - Reference to the user who owns the ingredient
 * @property {Date} createdAt - Timestamp of ingredient creation
 * @property {Date} updatedAt - Timestamp of last ingredient update
 */
const ingredientSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Ingredient name is required'],
    trim: true,
    lowercase: true
  },

  /**
   * Category of the ingredient.
   * Used for organizing ingredients into groups.
   * Defaults to "Other" if no category is specified.
   */
  category: {
    type: String,
    enum: [
    'Vegetables', 'Fruits', 'Herbs', 'Meat', 'Seafood', 'Dairy', 'Grains', 'Rice', 'Pasta', 'Bread', 'Legumes', 
    'Canned', 'Spices', 'Seasonings', 'Sauces', 'Condiments', 'Oils', 'Sweeteners', 'Frozen', 'Beverages', 'Other'
  ],
    default: 'Other'
  },

  /**
   * Quantity of the ingredient.
   * - Must be provided.
   * - Cannot be negative.
   */
  quantity: {
    type: Number,
    required: [true, 'Quantity is required'],
    min: [0, 'Quantity cannot be negative']
  },

  /**
   * Unit of measurement associated with the quantity.
   * Restricts values to predefined measurement units.
   */
  unit: {
    type: String,
    required: [true, 'Unit for ingredient is required'],
    enum: ['g', 'kg', 'ml', 'l', 'oz', 'lb', 'ct', 'pack'],
  },

  /**
   * Expiration date of the ingredient.
   */
  expiryDate: {
    type: Date
  },

  /**
   * Reference to the user who owns this ingredient.
   * Stored as a MongoDB ObjectId linking to the User collection.
   * Required to associate ingredients with specific users.
   */
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  /**
   * Automatically adds:
   * - createdAt: when the ingredient was created
   * - updatedAt: when the ingredient was last modified
   */
  timestamps: true
})

/** Ingredients are unique, and sorted by username and their names in ascending order */
ingredientSchema.index({ user: 1, name: 1, expiryDate: 1 }, { unique: true });

/** Compile ingredient model from the ingredient schema */
const Ingredient = mongoose.model('Ingredient', ingredientSchema);

export default Ingredient;
