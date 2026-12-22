import jwt from 'jsonwebtoken';
import { createHash } from 'node:crypto';
import type { JwtPayload } from 'jsonwebtoken';

import { env } from '@config/env/index.js';

// Define the access token payload.
interface AccessTokenPayload {
  userId: string;
  role: string;
}

// Define the refresh token payload.
interface RefreshTokenPayload {
  userId: string;
}

// Define the decoded refresh token payload.
interface RefreshTokenPayload extends JwtPayload {
  userId: string;
}

// Generate a signed JWT access token.
export const generateAccessToken = (payload: AccessTokenPayload): string => {
  return jwt.sign(payload, env.JWT_ACCESS_SECRET, {
    algorithm: 'HS256',
    expiresIn: '15m',
  });
};

// Generate a signed JWT refresh token.
export const generateRefreshToken = (payload: RefreshTokenPayload): string => {
  return jwt.sign(payload, env.JWT_REFRESH_SECRET, {
    algorithm: 'HS256',
    expiresIn: '7d',
  });
};

// Generate a SHA-256 hash of a refresh token.
export const hashToken = (token: string): string => {
  return createHash('sha256').update(token).digest('hex');
};

// Verify a refresh token using the refresh secret.
export const verifyRefreshToken = (token: string): RefreshTokenPayload => {
  const decoded = jwt.verify(token, env.JWT_REFRESH_SECRET, {
    algorithms: ['HS256'],
  });

  if (typeof decoded === 'string' || typeof decoded.userId !== 'string') {
    throw new Error('Invalid refresh token payload');
  }

  return decoded as RefreshTokenPayload;
};
