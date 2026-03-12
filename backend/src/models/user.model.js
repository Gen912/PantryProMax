import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

/**
 * User Schema
 * 
 * Represents an application user with authentication credentials and profile information.
 * 
 * @typedef {Object} User Document
 * @property {string} username - Unique identifier for the user (required, min 3 chars)
 * @property {string} email - User's email address (required, unique, lowercase)
 * @property {string} password - User's password (required, min 6 chars)
 * @property {string} firstName - User's first name
 * @property {string} lastName - User's last name
 * @property {Date} createdAt - Timestamp of user creation
 * @property {Date} updatedAt - Timestamp of last user update
 */
const userSchema = new mongoose.Schema({

  /**
   * Username for the user account.
   * - Required field.
   * - Must be unique across all users.
   * - Trim removes leading/trailing whitespace.
   * - Minimum length of 3 characters.
   */
  username: {
    type: String,
    required: [true, 'Username is required'],
    unique: true,
    trim: true,
    minLength: [3, 'Username must be at least 3 characters long']
  },

  /**
   * Email address of the user.
   * - Required field.
   * - Must be unique.
   * - Stored in lowercase for consistency.
   * - Trim removes extra whitespace.
   */
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    trim: true,
    lowercase: true
  },

  /**
   * Password for the user account.
   * - Required field.
   * - Minimum length of 6 characters.
   * - Will be hashed before being saved to the database.
   */
  password: {
    type: String,
    required: [true, 'Password is required'],
    minLength: [6, 'Password must be at least 6 characters long']
  },

  /**
   * User's first name.
   * Optional profile information.
   * Default value is an empty string.
   */
  firstName: {
    type: String,
    trim: true,
    default: ''
  },

  /**
   * User's last name.
   * Optional profile information.
   * Default value is an empty string.
   */
  lastName: {
    type: String,
    trim: true,
    default: ''
  }
}, {
  
  /**
   * Automatically adds timestamp fields:
   * - createdAt: when the user was created
   * - updatedAt: when the user was last modified
   */
  timestamps: true
});

/**
 * Pre-save middleware hook to hash the password before saving to MongoDB.
 * 
 * Automatically runs before each save operation. If the password field 
 * has been modified (or is new), then it hashes the password using bcrypt.
 * 
 * @param {Function} next - Callback to pass control to the next middleware.
 */
userSchema.pre('save', async function (next) {
  // Verify if the password was modified, and skip hashing if it wasn't
  if (!this.isModified('password')) return next;

  // Hash the password
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next;
});
/**
 * Compares an entered password with the user's hashed password in the database.
 * 
 * @param {string} enteredPassword - The unhashed password typed by the user.
 * @returns {Promise<boolean>} - Resolves to true if passwords match, false otherwise.
 */
userSchema.methods.comparePassword = async function (enteredPassword) {
  // Securely verifying the plaintext entered password with the hashed password in the database
  return await bcrypt.compare(enteredPassword, this.password);
};

/**
 * Generate a JWT for the user for stateless authentication
 * 
 * It signs a payload containing user's unique ID and email using a secret key.
 * The resulting token should be sent to client for subsequent requests.
 * 
 * @returns {string} - The generated JWT token
 */
userSchema.methods.generateAuthToken = function () {
  return jwt.sign(
    { id: this._id, email: this.email },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JSON_EXPIRES_IN || '10d' }
  );
}

/** Compile user model from the user schema */
const User = mongoose.model('User', userSchema);

export default User;
