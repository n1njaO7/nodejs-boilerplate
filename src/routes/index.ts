import { Router } from 'express';

import authRoutes from '@modules/auth/v1/routes/auth.routes.js';

const router = Router();

// Mount authentication routes under the auth prefix.
router.use('/auth', authRoutes);

export default router;
