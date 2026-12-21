import { Router } from 'express';

import { validateRequest } from '@middleware/index.js';
import { registerController } from '../controllers/auth.controller.js';
import { registerSchema } from '../validators/auth.validator.js';

const router = Router();

// Register a new user after validating the request body.
router.post('/register', validateRequest(registerSchema), registerController);

export default router;
