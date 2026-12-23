import { Router } from 'express';

import { validateRequest } from '@middleware/index.js';
import {
  registerController,
  loginController,
  refreshTokenController,
  logoutController,
} from '../controllers/auth.controller.js';
import { registerSchema, loginSchema } from '../validators/auth.validator.js';

const router = Router();

// Register a new user after validating the request body.
router.post('/register', validateRequest(registerSchema), registerController);

// Login an existing user after validating credentials.
router.post('/login', validateRequest(loginSchema), loginController);

// Refresh the user's authentication tokens.
router.post('/refresh', refreshTokenController);

// Log out the current user and revoke their refresh session.
router.post('/logout', logoutController);

export default router;
