// Defines available user roles.
export const USER_ROLES = {
  USER: 'user',
  ADMIN: 'admin',
} as const;

// Extracts all possible role values from USER_ROLES and creates a union type.
export type UserRole = (typeof USER_ROLES)[keyof typeof USER_ROLES];

// Centralized MongoDB model and collection names.
export const COLLECTION_NAMES = {
  USER: 'User',
  REFRESH_SESSION: 'RefreshSession',
} as const;
