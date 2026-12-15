import mongoose from 'mongoose';

import { env } from '@config/env/index.js';

const MAX_RETRIES = 5;
const RETRY_DELAY = 3000;

// Delay helper
const delay = (ms: number): Promise<void> => {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
};

// Database connection with retry
export const connectDB = async (): Promise<void> => {
  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    try {
      console.log(`MongoDB connection attempt ${attempt}`);

      await mongoose.connect(env.MONGODB_URI, {
        serverSelectionTimeoutMS: 5000,
      });

      console.log('MongoDB connected successfully');

      return;
    } catch (error) {
      console.error(`MongoDB attempt ${attempt} failed:`, error);

      if (attempt === MAX_RETRIES) {
        throw new Error('MongoDB connection failed after maximum retries', {
          cause: error,
        });
      }

      console.log(
        `Retrying MongoDB connection in ${RETRY_DELAY / 1000} seconds...`,
      );

      await delay(RETRY_DELAY);
    }
  }
};

// Connection monitoring
mongoose.connection.on('connected', () => {
  console.log('Mongoose connected to MongoDB');
});

mongoose.connection.on('disconnected', () => {
  console.warn('MongoDB disconnected');
});

mongoose.connection.on('reconnected', () => {
  console.log('Database reconnected');
});

mongoose.connection.on('error', (error) => {
  console.error('MongoDB connection error:', error);
});

// Disconnect from MongoDB
export const disconnectDB = async (): Promise<void> => {
  try {
    await mongoose.disconnect();
    console.log('MongoDB disconnected successfully');
  } catch (error) {
    console.error('MongoDB disconnection failed:', error);
    throw error;
  }
};
