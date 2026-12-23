import { Router } from 'express';

import { authMiddleware } from '@middleware/index.js';

const router = Router();

// Allow access only to authenticated users.
router.get('/me', authMiddleware, (req, res) => {
  return res.status(200).json({
    success: true,
    message: 'Authenticated user access granted',
    user: req.user,
  });
});

export default router;
