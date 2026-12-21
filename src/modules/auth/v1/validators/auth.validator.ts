import { z } from 'zod';

// Validate user registration input.
export const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name cannot exceed 50 characters'),

  email: z
    .string()
    .trim()
    .email('Please provide a valid email address')
    .toLowerCase(),

  password: z.string().min(8, 'Password must be at least 8 characters'),
});
