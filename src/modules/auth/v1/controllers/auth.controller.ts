import type { RequestHandler } from 'express';
import { z } from 'zod';

import {
  AppError,
  asyncHandler,
  sendSuccess,
  setRefreshTokenCookie,
  clearRefreshTokenCookie,
} from '@utils/index.js';

import { registerSchema, loginSchema } from '../validators/auth.validator.js';

import {
  registerUser,
  loginUser,
  refreshUserTokens,
  logoutUser,
} from '../services/auth.service.js';

// Infer the registration input type from the Zod schema.
type RegisterInput = z.infer<typeof registerSchema>;

// Infer login input type from the Zod schema.
type LoginInput = z.infer<typeof loginSchema>;

// Handle user registration requests.
export const registerController: RequestHandler = asyncHandler(
  async (req, res) => {
    // Read the validated registration data.
    const { name, email, password } = req.body as RegisterInput;

    // Execute the registration business logic.
    const user = await registerUser(name, email, password);

    // Return the newly registered user's safe details.
    return sendSuccess(res, 201, 'User registered successfully', user);
  },
);

// Handle user login requests.
export const loginController: RequestHandler = asyncHandler(
  async (req, res) => {
    // Read the validated login credentials.
    const { email, password } = req.body as LoginInput;

    // Authenticate the user.
    const user = await loginUser(email, password);

    // Store the refresh token in an HTTP-only cookie.
    setRefreshTokenCookie(res, user.refreshToken);

    // Return the access token and safe user details.
    return sendSuccess(res, 200, 'Login successful', {
      accessToken: user.accessToken,
      user: user.user,
    });
  },
);

// Handle refresh token requests.
export const refreshTokenController: RequestHandler = asyncHandler(
  async (req, res) => {
    // Read the refresh token from the HTTP-only cookie.
    const refreshToken = req.cookies?.refreshToken;

    if (!refreshToken) {
      throw new AppError(401, 'Refresh token is required');
    }

    // Generate new tokens using the refresh token service.
    const tokens = await refreshUserTokens(refreshToken);

    // Update the refresh token cookie.
    setRefreshTokenCookie(res, tokens.refreshToken);

    // Return the new access token.
    return sendSuccess(res, 200, 'Token refreshed successfully', {
      accessToken: tokens.accessToken,
    });
  },
);

// Handle user logout requests.
export const logoutController: RequestHandler = asyncHandler(
  async (req, res) => {
    // Read the refresh token from the HTTP-only cookie.
    const refreshToken = req.cookies?.refreshToken;

    if (!refreshToken) {
      throw new AppError(401, 'Refresh token is required');
    }

    // Revoke the user's current refresh session.
    await logoutUser(refreshToken);

    // Clear the refresh token cookie.
    clearRefreshTokenCookie(res);

    return sendSuccess(res, 200, 'Logged out successfully', null);
  },
);
