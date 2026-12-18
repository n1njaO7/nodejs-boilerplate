import type { RequestHandler } from 'express';
import type { ZodType } from 'zod';

import { AppError } from '@utils/index.js';

const validateRequest = (schema: ZodType): RequestHandler => {
  return (req, _res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const message = result.error.issues
        .map((issue) => issue.message)
        .join(', ');

      return next(new AppError(400, message));
    }

    req.body = result.data;

    next();
  };
};

export default validateRequest;
