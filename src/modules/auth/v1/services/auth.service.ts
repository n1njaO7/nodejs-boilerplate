import mongoose from 'mongoose';

import { User, RefreshSession } from '@models/index.js';
import {
  AppError,
  comparePassword,
  generateAccessToken,
  generateRefreshToken,
  hashToken,
  verifyRefreshToken,
} from '@utils/index.js';
import { randomUUID } from 'node:crypto';

// Register a new user.
export const registerUser = async (
  name: string,
  email: string,
  password: string,
) => {
  // Check whether the email is already registered.
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    throw new AppError(409, 'Email is already registered');
  }

  // Create the user with the default role and the pre-save hook hashes the password in user model.
  const user = await User.create({
    name,
    email,
    password,
  });

  // Return only safe user details.
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    role: user.role,
    isActive: user.isActive,
  };
};

// Authenticate a user using email and password.
export const loginUser = async (email: string, password: string) => {
  // Find the user and explicitly include the hidden password field.
  const user = await User.findOne({ email }).select('+password');

  if (!user) {
    throw new AppError(401, 'Invalid email or password');
  }

  // Verify the entered password against the stored hash.
  const isPasswordValid = await comparePassword(password, user.password);

  if (!isPasswordValid) {
    throw new AppError(401, 'Invalid email or password');
  }

  // Reject inactive accounts.
  if (!user.isActive) {
    throw new AppError(403, 'Your account is inactive');
  }

  // Generate access and refresh tokens after authentication.
  const accessToken = generateAccessToken({
    userId: user._id.toString(),
    role: user.role,
  });

  const refreshToken = generateRefreshToken({
    userId: user._id.toString(),
  });

  // Create a unique token family for this login session.
  const familyId = randomUUID();

  // Store only the hashed refresh token in MongoDB.
  await RefreshSession.create({
    userId: user._id,
    tokenHash: hashToken(refreshToken),
    familyId,
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
  });

  // Return safe user details after successful authentication.
  return {
    accessToken,
    refreshToken,
    user: {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
      isActive: user.isActive,
    },
  };
};

// Refresh the user's access and refresh tokens.
export const refreshUserTokens = async (token: string) => {
  // Verify the refresh token signature and expiration.
  let decoded;
  try {
    decoded = verifyRefreshToken(token);
  } catch {
    throw new AppError(401, 'Invalid or expired refresh token');
  }

  // // Find the matching refresh session using its hash.
  // const session = await RefreshSession.findOne({
  //   userId: decoded.userId,
  //   tokenHash: hashToken(token),
  //   revokedAt: null,
  //   expiresAt: { $gt: new Date() },
  // });

  // Find the refresh session using its token hash.
  const session = await RefreshSession.findOne({
    userId: decoded.userId,
    tokenHash: hashToken(token),
  });

  if (!session) {
    throw new AppError(401, 'Invalid or revoked refresh token');
  }

  // Detect reuse of an already revoked refresh token.
  if (session.revokedAt) {
    await RefreshSession.updateMany(
      { familyId: session.familyId, revokedAt: null },
      { $set: { revokedAt: new Date() } },
    );
    throw new AppError(401, 'Refresh token reuse detected');
  }

  // Reject expired refresh sessions.
  if (session.expiresAt <= new Date()) {
    throw new AppError(401, 'Refresh token expired');
  }

  // Find the active user associated with the session.
  const user = await User.findById(decoded.userId);

  if (!user || !user.isActive) {
    throw new AppError(401, 'Invalid refresh token');
  }

  // Generate new access and refresh tokens.
  const accessToken = generateAccessToken({
    userId: user._id.toString(),
    role: user.role,
  });

  const refreshToken = generateRefreshToken({
    userId: user._id.toString(),
  });

  // Revoke the old refresh session.
  session.revokedAt = new Date();
  await session.save();

  // Store the new refresh token hash in the same token family.
  await RefreshSession.create({
    userId: user._id,
    tokenHash: hashToken(refreshToken),
    familyId: session.familyId,
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
  });

  // Return the rotated tokens.
  return {
    accessToken,
    refreshToken,
  };
};

// Logout a user by revoking their refresh session.
export const logoutUser = async (token: string) => {
  // Verify the refresh token before revoking its session.
  let decoded;

  try {
    decoded = verifyRefreshToken(token);
  } catch {
    throw new AppError(401, 'Invalid or expired refresh token');
  }

  // Find the active refresh session using its token hash.
  const session = await RefreshSession.findOne({
    userId: decoded.userId,
    tokenHash: hashToken(token),
    revokedAt: null,
    expiresAt: mongoose.trusted({ $gt: new Date() }),
  });

  if (!session) {
    throw new AppError(401, 'Invalid or revoked refresh token');
  }

  // Revoke the current refresh session.
  session.revokedAt = new Date();
  await session.save();

  return { message: 'Logged out successfully' };
};
