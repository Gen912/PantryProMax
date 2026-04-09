import { Router } from "express";
import { registerUser, loginUser, logoutUser } from "../controllers/user.controller.js";
import { protectRoute } from "../middlewares/auth.middleware.js";

const router = Router();

/**
 * @route   POST /api/users/register
 * @desc    Register a new user
 * @access  Public
 */
router.post("/register", registerUser);

/**
 * @route   POST /api/users/login
 * @desc    Login a user and get an authentication token
 * @access  Public
 */
router.post("/login", loginUser);

/**
 * @route   POST /api/users/logout
 * @desc    Logout the current user
 * @access  Private (requires authentication token)
 */
router.post("/logout", protectRoute, logoutUser);

export default router;
