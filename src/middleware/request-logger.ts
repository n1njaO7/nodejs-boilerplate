import type { Request, Response, NextFunction } from 'express';

import { logger } from '@utils/index.js';

const requestLogger = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const startTime = process.hrtime.bigint();

  res.on('finish', () => {
    const endTime = process.hrtime.bigint();

    const responseTime = Number(endTime - startTime) / 1_000_000;

    logger.info(
      {
        method: req.method,
        url: req.originalUrl,
        statusCode: res.statusCode,
        responseTime: `${responseTime.toFixed(2)}ms`,
      },
      'HTTP request completed',
    );
  });

  next();
};

export default requestLogger;
