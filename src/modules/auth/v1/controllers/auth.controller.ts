import type { RequestHandler } from 'express';
import { z } from 'zod';

import { asyncHandler, sendSuccess } from '@utils/index.js';
import { registerSchema, loginSchema } from '../validators/auth.validator.js';

import { registerUser, loginUser } from '../services/auth.service.js';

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

    // Return the authenticated user's safe details.
    return sendSuccess(res, 200, 'Login successful', user);
  },
);
