import mongoose from 'mongoose';

import { env } from '@config/env/index.js';

import { logger } from '@utils/index.js';

const MAX_RETRIES = 5;
const RETRY_DELAY = 3000;

// Delay helper
const delay = (ms: number): Promise<void> => {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
};

// Mongoose sanitizeFilter
mongoose.set('sanitizeFilter', true);

// Database connection with retry
export const connectDB = async (): Promise<void> => {
  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    try {
      logger.info(`MongoDB connection attempt ${attempt}`);

      await mongoose.connect(env.MONGODB_URI, {
        serverSelectionTimeoutMS: 5000,
      });

      logger.info('MongoDB connected successfully');

      return;
    } catch (error) {
      logger.error({ err: error }, `MongoDB attempt ${attempt} failed:`);

      if (attempt === MAX_RETRIES) {
        throw new Error('MongoDB connection failed after maximum retries', {
          cause: error,
        });
      }

      logger.info(
        `Retrying MongoDB connection in ${RETRY_DELAY / 1000} seconds...`,
      );

      await delay(RETRY_DELAY);
    }
  }
};

// Connection monitoring
mongoose.connection.on('connected', () => {
  logger.info('Mongoose connected to MongoDB');
});

mongoose.connection.on('disconnected', () => {
  logger.warn('MongoDB disconnected');
});

mongoose.connection.on('reconnected', () => {
  logger.info('Database reconnected');
});

mongoose.connection.on('error', (error) => {
  logger.error({ err: error }, 'MongoDB connection error:');
});

// Disconnect from MongoDB
export const disconnectDB = async (): Promise<void> => {
  try {
    await mongoose.disconnect();
    logger.info('MongoDB disconnected successfully');
  } catch (error) {
    logger.error({ err: error }, 'MongoDB disconnection failed:');
    throw error;
  }
};
