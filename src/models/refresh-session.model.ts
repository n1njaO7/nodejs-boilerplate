import mongoose, { Schema } from 'mongoose';

import { COLLECTION_NAMES } from '@constants/index.js';

// Define the refresh session document structure.
interface IRefreshSession {
  userId: mongoose.Types.ObjectId;
  tokenHash: string;
  familyId: string;
  expiresAt: Date;
  revokedAt: Date | null;
}

// Define the refresh session schema.
const refreshSessionSchema = new Schema<IRefreshSession>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: COLLECTION_NAMES.USER,
      required: true,
    },

    tokenHash: {
      type: String,
      required: true,
    },

    familyId: {
      type: String,
      required: true,
      index: true,
    },

    expiresAt: {
      type: Date,
      required: true,
    },

    revokedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

// Automatically delete expired refresh sessions.
refreshSessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

// Index active sessions by user.
refreshSessionSchema.index({ userId: 1, revokedAt: 1 });

// Create the refresh session model.
const RefreshSession = mongoose.model<IRefreshSession>(
  COLLECTION_NAMES.REFRESH_SESSION,
  refreshSessionSchema,
);

export default RefreshSession;
