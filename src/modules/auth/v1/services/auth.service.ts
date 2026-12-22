import { User } from '@models/index.js';
import { AppError, comparePassword } from '@utils/index.js';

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

  // Return safe user details after successful authentication.
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    role: user.role,
    isActive: user.isActive,
  };
};
