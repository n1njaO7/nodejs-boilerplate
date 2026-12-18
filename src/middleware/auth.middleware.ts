import type { RequestHandler } from 'express';
import jwt from 'jsonwebtoken';

import { env } from '@config/env/index.js';
import { AppError } from '@utils/index.js';

const authMiddleware: RequestHandler = (req, _res, next) => {
  const authorization = req.headers.authorization;

  if (!authorization?.startsWith('Bearer ')) {
    return next(new AppError(401, 'Authentication token is required'));
  }

  const token = authorization.split(' ')[1];

  if (!token) {
    return next(new AppError(401, 'Invalid authentication token'));
  }

  try {
    const decoded = jwt.verify(token, env.JWT_ACCESS_SECRET);

    if (
      typeof decoded === 'string' ||
      typeof decoded.userId !== 'string' ||
      typeof decoded.role !== 'string'
    ) {
      return next(new AppError(401, 'Invalid authentication token'));
    }

    req.user = {
      userId: decoded.userId,
      role: decoded.role,
    };

    next();
  } catch {
    next(new AppError(401, 'Invalid or expired authentication token'));
  }
};

export default authMiddleware;
