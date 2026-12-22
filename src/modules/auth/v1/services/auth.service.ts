import { User } from '@models/index.js';
import {
  AppError,
  comparePassword,
  generateAccessToken,
  generateRefreshToken,
  hashToken,
} from '@utils/index.js';
import { randomUUID } from 'node:crypto';
import { RefreshSession } from '@models/index.js';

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
