import { Router } from 'express';

import { authMiddleware, authorizeMiddleware } from '@middleware/index.js';

import { USER_ROLES } from '@constants/index.js';

const router = Router();

// Allow access only to authenticated admin users.
router.get(
  '/dashboard',
  authMiddleware,
  authorizeMiddleware(USER_ROLES.ADMIN),
  (_req, res) => {
    return res.status(200).json({
      success: true,
      message: 'Admin access granted',
    });
  },
);

export default router;
