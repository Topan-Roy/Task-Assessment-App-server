import mongoose from 'mongoose';
import { env } from './env';

/**
 * Connect to MongoDB.
 */
export const connectDB = async (): Promise<void> => {
  try {
    await mongoose.connect(env.MONGODB_URI);
    console.log('✅  MongoDB connected');
  } catch (error) {
    console.error('❌  MongoDB connection error:', error);
    process.exit(1);
  }
};

/**
 * Disconnect from MongoDB.
 */
export const disconnectDB = async (): Promise<void> => {
  try {
    await mongoose.disconnect();
    console.log('✅  MongoDB disconnected');
  } catch (error) {
    console.error('❌  MongoDB disconnection error:', error);
  }
};