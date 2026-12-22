import { Router } from 'express';

import { validateRequest } from '@middleware/index.js';
import {
  registerController,
  loginController,
} from '../controllers/auth.controller.js';
import { registerSchema, loginSchema } from '../validators/auth.validator.js';

const router = Router();

// Register a new user after validating the request body.
router.post('/register', validateRequest(registerSchema), registerController);

// Login an existing user after validating credentials.
router.post('/login', validateRequest(loginSchema), loginController);

export default router;
