import type { RequestHandler } from 'express';
import { z } from 'zod';

import { asyncHandler, sendSuccess } from '@utils/index.js';
import { registerSchema } from '../validators/auth.validator.js';
import { registerUser } from '../services/auth.service.js';

// Infer the registration input type from the Zod schema.
type RegisterInput = z.infer<typeof registerSchema>;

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
