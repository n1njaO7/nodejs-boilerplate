import pino from 'pino';

import { env } from '@config/env/index.js';

const isDevelopment = env.NODE_ENV === 'development';

const transport = isDevelopment
  ? pino.transport({
      target: 'pino-pretty',
      options: {
        colorize: true,
        translateTime: 'SYS:standard',
        ignore: 'pid,hostname',
      },
    })
  : undefined;

const logger = pino(
  {
    level: isDevelopment ? 'debug' : 'info',

    redact: {
      paths: [
        'password',
        'token',
        'accessToken',
        'refreshToken',
        'authorization',
        'req.headers.authorization',
        '*.password',
      ],
      censor: '[REDACTED]',
    },
  },
  transport,
);

export default logger;
