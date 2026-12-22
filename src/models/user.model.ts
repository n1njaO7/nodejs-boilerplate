// Import Mongoose and Schema.
import mongoose, { Schema } from 'mongoose';

// Import user roles and role type.
import {
  COLLECTION_NAMES,
  USER_ROLES,
  type UserRole,
} from '@constants/index.js';
import { hashPassword } from '@utils/index.js';

// Define the User document interface.
interface IUser {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  isActive: boolean;
}

// Define the User schema with validation rules.
const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [50, 'Name cannot exceed 50 characters'],
    },

    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: [254, 'Email cannot exceed 254 characters'],
    },

    password: {
      type: String,
      required: [true, 'Password is required'],
      select: false,
    },

    role: {
      type: String,
      enum: Object.values(USER_ROLES),
      default: USER_ROLES.USER,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

// Create a unique index on email.
userSchema.index({ email: 1 }, { unique: true });

// Hash the password before saving a new or modified password.
userSchema.pre('save', async function () {
  if (!this.isModified('password')) return;

  this.password = await hashPassword(this.password);
});

// Create the User model from the schema.
const User = mongoose.model<IUser>(COLLECTION_NAMES.USER, userSchema, 'users');

// Export the User model.
export default User;
