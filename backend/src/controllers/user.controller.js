import User from "../models/user.model.js";

/**
 * Register a new user to the database
 * 
 * @param {Object} req - Request object
 * @param {Object} res - Response object
 * @returns {Promise<void>} - Promise that resolves when the user is registered
 */
export const registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Validate user input
    if (!username || !email || !password) {
      return res.status(400).json({ message: "All fields are important." })
    }

    // Check if the user exists already using email
    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(400).json({ message: "User already exists." })
    }

    // Create a new user
    const user = await User.create({
      username: username,
      email: email.toLowerCase(),
      password: password,
      loggedIn: false
    });
    
    res.status(201).json({
      message: "User registered",
      user: { id: user._id, email: user.email, username: user.username }
    });
  } catch (error) {
    res.status(500).json({ message: "Unexpected internal server error", error: error.message })
  }
}
