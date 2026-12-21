import bcrypt from 'bcrypt';

// Number of salt rounds used for password hashing.
const SALT_ROUNDS = 12;

// Hash the plain-text password before storing it.
export const hashPassword = async (password: string): Promise<string> => {
  return bcrypt.hash(password, SALT_ROUNDS);
};

// Compare the entered password with the stored hash.
export const comparePassword = async (
  password: string,
  hashedPassword: string,
): Promise<boolean> => {
  return bcrypt.compare(password, hashedPassword);
};
