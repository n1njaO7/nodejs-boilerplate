import { User } from '@models/index.js';
import { AppError } from '@utils/index.js';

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
