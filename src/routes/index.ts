import { Router } from 'express';

import authRoutes from '@modules/auth/v1/routes/auth.routes.js';
import userRoutes from '@modules/users/v1/routes/user.routes.js';
import adminRoutes from '@modules/admin/v1/routes/admin.routes.js';

const router = Router();

// Mount authentication routes under the auth prefix.
router.use('/auth', authRoutes);

// Mount protected user routes.
router.use('/users', userRoutes);

// Mount protected admin routes.
router.use('/admin', adminRoutes);

export default router;
