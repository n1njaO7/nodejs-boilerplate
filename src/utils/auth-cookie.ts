import type { CookieOptions, Response } from 'express';

import { env } from '@config/env/index.js';

// Define secure cookie settings.
const cookieOptions: CookieOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === 'production',
  sameSite: 'lax',
  path: '/api/auth',
};

// Set the refresh token in an HTTP-only cookie.
export const setRefreshTokenCookie = (res: Response, token: string): void => {
  res.cookie('refreshToken', token, {
    ...cookieOptions,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
};

// Clear the refresh token cookie.
export const clearRefreshTokenCookie = (res: Response): void => {
  res.clearCookie('refreshToken', cookieOptions);
};
