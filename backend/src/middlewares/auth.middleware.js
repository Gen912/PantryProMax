import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

/**
 * Express middleware to protect user private routes
 * 
 * Extracts the JSON Web Token from "Authorization" header of the request, verifies its signature
 * and fetches the associated user from the database. If successful, it attaches the associated user
 * (password excluded) to the `req` object as `req.user`
 * 
 * @param {*} req Request object
 * @param {*} res Response object
 * @param {*} next Next middleware function
 * @returns Calls next() if authenticated, or sends 401 status code otherwise
 */
export const protectRoute = async (req, res, next) => {
  let token;
  const authHeader = req.headers.authorization;

  // Validate if the token exists
  if (authHeader && authHeader.startsWith("Bearer")) {
    try {
      // Get token from the request headers
      token = authHeader.split(" ")[1];

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Get user from the token payload, and validate user's existence
      const currentUser = await User.findById(decoded.id).select("-password");
      if (!currentUser) {
        return res.status(401).json({ message: "The user with this token doesn't exist."});
      }

      // Attach the user to the request
      req.user = currentUser;
      return next();
    } catch (error) {
      return res.status(401).json({ message: "Not authorized. Token failed." });
    }
  }

  // Handle case where token isn't provided in the request
  if (!token) {
    return res.status(401).json({ message: "Not authorized. No token provided." });
  }
}
