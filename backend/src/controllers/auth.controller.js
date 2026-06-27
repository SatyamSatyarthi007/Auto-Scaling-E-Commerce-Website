const bcrypt = require('bcryptjs');
const UserModel = require('../models/user.model');
const { generateToken } = require('../utils/jwt');

const SALT_ROUNDS = 12;

/**
 * Auth controller — handles registration, login, and profile operations.
 */
const AuthController = {
  /**
   * POST /api/auth/register
   * Register a new user account.
   */
  async register(req, res, next) {
    try {
      const { name, email, password, role } = req.body;

      // Check if email already exists
      const existingUser = await UserModel.findByEmail(email);
      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: 'An account with this email already exists.',
        });
      }

      // Hash password
      const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

      // Only allow 'customer' role through public registration
      const userRole = role === 'admin' ? 'customer' : (role || 'customer');

      // Create user
      const user = await UserModel.create(name, email, passwordHash, userRole);

      // Generate JWT
      const token = generateToken(user.id, user.role);

      res.status(201).json({
        success: true,
        message: 'Registration successful.',
        data: { user, token },
      });
    } catch (error) {
      next(error);
    }
  },

  /**
   * POST /api/auth/login
   * Authenticate a user and return a JWT.
   */
  async login(req, res, next) {
    try {
      const { email, password } = req.body;

      // Find user (includes password hash)
      const user = await UserModel.findByEmail(email);
      if (!user) {
        return res.status(401).json({
          success: false,
          message: 'Invalid email or password.',
        });
      }

      // Compare password
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(401).json({
          success: false,
          message: 'Invalid email or password.',
        });
      }

      // Generate JWT
      const token = generateToken(user.id, user.role);

      // Remove password from response
      const { password: _, ...userData } = user;

      res.status(200).json({
        success: true,
        message: 'Login successful.',
        data: { user: userData, token },
      });
    } catch (error) {
      next(error);
    }
  },

  /**
   * GET /api/auth/profile
   * Get the currently authenticated user's profile.
   */
  async getProfile(req, res, next) {
    try {
      const user = await UserModel.findById(req.user.userId);
      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'User not found.',
        });
      }

      res.status(200).json({
        success: true,
        data: { user },
      });
    } catch (error) {
      next(error);
    }
  },

  /**
   * PUT /api/auth/profile
   * Update the currently authenticated user's profile (name, avatar_url).
   */
  async updateProfile(req, res, next) {
    try {
      const { name, avatar_url } = req.body;

      const updatedUser = await UserModel.updateProfile(req.user.userId, {
        name,
        avatar_url,
      });

      if (!updatedUser) {
        return res.status(404).json({
          success: false,
          message: 'User not found.',
        });
      }

      res.status(200).json({
        success: true,
        message: 'Profile updated successfully.',
        data: { user: updatedUser },
      });
    } catch (error) {
      next(error);
    }
  },
};

module.exports = AuthController;
