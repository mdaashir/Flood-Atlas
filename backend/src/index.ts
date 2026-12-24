import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { logger } from './utils/logger';
import app from './app';
import { getJwtSecret } from './utils/jwtSecret';

dotenv.config();

// Fail at startup rather than on the first login.
try {
  getJwtSecret();
} catch (error) {
  logger.error((error as Error).message);
  process.exit(1);
}

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/flood-emergency';

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    logger.info('Connected to MongoDB');
    app.listen(PORT, () => {
      logger.info(`Server running on port ${PORT} in ${process.env.NODE_ENV} mode`);
    });
  })
  .catch((error) => {
    logger.error(`MongoDB connection error: ${error.message}`);
    process.exit(1);
  });

process.on('unhandledRejection', (err: Error) => {
  logger.error(`Unhandled Rejection: ${err.message}`);
  process.exit(1);
});
