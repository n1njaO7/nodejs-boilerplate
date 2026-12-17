import type { ErrorRequestHandler } from 'express';

import { AppError } from '@utils/index.js';
import { logger } from '@utils/index.js';

const errorMiddleware: ErrorRequestHandler = (error, _req, res, _next) => {
  let statusCode = 500;
  let message = 'Internal Server Error';

  if (error instanceof AppError) {
    statusCode = error.statusCode;
    message = error.message;

    logger.warn({ err: error }, 'Operational application error');
  } else {
    logger.error({ err: error }, 'Unexpected application error');
  }

  res.status(statusCode).json({
    success: false,
    status: statusCode >= 500 ? 'error' : 'fail',
    message,
  });
};

export default errorMiddleware;
