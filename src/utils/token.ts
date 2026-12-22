import jwt from 'jsonwebtoken';

import { env } from '@config/env/index.js';

// Define the access token payload.
interface AccessTokenPayload {
  userId: string;
  role: string;
}

// Generate a signed JWT access token.
export const generateAccessToken = (payload: AccessTokenPayload): string => {
  return jwt.sign(payload, env.JWT_ACCESS_SECRET, {
    algorithm: 'HS256',
    expiresIn: '15m',
  });
};
