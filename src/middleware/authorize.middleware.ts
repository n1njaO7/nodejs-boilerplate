import type { RequestHandler } from 'express';

import { AppError } from '@utils/index.js';

const authorizeMiddleware = (...allowedRoles: string[]): RequestHandler => {
  return (req, _res, next) => {
    if (!req.user) {
      return next(new AppError(401, 'Authentication required'));
    }

    if (!allowedRoles.includes(req.user.role)) {
      return next(
        new AppError(403, 'You are not authorized to access this resource'),
      );
    }

    next();
  };
};

export default authorizeMiddleware;
