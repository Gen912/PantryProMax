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
    const { username, email, password, firstName, lastName } = req.body;

    // Validate user input
    if (!username || !email || !password) {
      return res.status(400).json({ message: "Missing fields for registration." });
    }

    // Check if the user exists using email
    const exist = await User.findOne({ 
      $or: [
        { email: email.toLowerCase() },
        { username: username }
      ]
    });
    if (exist) {
      return res.status(400).json({ message: "User already exists." });
    }

    // Create a new user
    const user = await User.create({
      username: username,
      email: email.toLowerCase(),
      password: password,
      firstName: firstName || '',
      lastName: lastName || '',
      loggedIn: false
    });

    res.status(201).json({
      message: "User registered.",
      user: { id: user._id, email: user.email, username: user.username, firstName: user.firstName, lastName: user.lastName }
    });
  } catch (error) {
    res.status(500).json({ message: "Unexpected internal server error", error: error.message })
  }
}

/**
 * Login a user from the database to the application
 * 
 * @param {Object} req - Request object
 * @param {Object} res - Response object
 * @returns {Promise<void>} - Promise that resolves when the user is logged in
 */
export const loginUser = async (req, res) => {
  try {
    const { loginId, password } = req.body;

    // Validate user input
    if (!loginId || !password) {
      return res.status(400).json({ message: "Missing fields for login." });
    }

    // Check if the user exists using email
    const user = await User.findOne({ 
      $or: [
        { email: loginId.toLowerCase() },
        { username: loginId }
      ]
    });
    if (!user) {
      return res.status(400).json({ message: "User not found." });
    }

    // Compare entered password with user's password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials." })
    }

    // Generate token for the user
    const token = user.generateAuthToken();

    res.status(200).json({
      message: "User logged in.",
      token: token,
      user: { id: user._id, email: user.email, username: user.username, firstName: user.firstName, lastName: user.lastName }
    });
  } catch (error) {
    res.status(500).json({ message: "Unexpected internal server error", error: error.message })
  }
}

/**
 * Logout a user from the application
 *
 * Note: JWT auth is stateless, so logout is handled by the client
 * removing the token. This endpoint exists to provide a clear API action.
 *
 * @param {Object} req - Request object
 * @param {Object} res - Response object
 * @returns {Promise<void>} - Promise that resolves when the user is logged out
 */
export const logoutUser = async (req, res) => {
  try {
    res.status(200).json({
      message: "User logged out.",
      user: { id: req.user._id, email: req.user.email, username: req.user.username }
    });
  } catch (error) {
    res.status(500).json({ message: "Unexpected internal server error", error: error.message })
  }
}
