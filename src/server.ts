import type { Server } from 'node:http';

import app from './app.js';
import { env } from '@config/env/index.js';
import { connectDB, disconnectDB } from '@db/index.js';
import { logger } from '@utils/index.js';

let server: Server | undefined;
let isShuttingDown = false;

// Start application
const startServer = async (): Promise<void> => {
  try {
    // Connect database first
    await connectDB();

    // Start HTTP server after successful DB connection
    server = app.listen(env.PORT, () => {
      logger.info(`Server running on port ${env.PORT}`);
    });
  } catch (error) {
    logger.error({ err: error }, 'Application startup failed:');
    process.exit(1);
  }
};

// Graceful shutdown
const gracefulShutdown = async (signal: string): Promise<void> => {
  if (isShuttingDown) {
    return;
  }

  isShuttingDown = true;

  logger.info(`${signal} received. Starting graceful shutdown...`);

  try {
    // Close HTTP server
    if (server?.listening) {
      const activeServer = server;
      await new Promise<void>((resolve, reject) => {
        activeServer.close((error) => {
          if (error) {
            reject(error);
          } else {
            resolve();
          }
        });

        // Close remaining HTTP connections
        activeServer.closeAllConnections();
      });

      logger.info('HTTP server closed successfully');
    }

    // Close MongoDB connection
    await disconnectDB();

    logger.info('Application shutdown completed');

    process.exitCode = 0;
  } catch (error) {
    logger.error({ err: error }, 'Graceful shutdown failed:');

    process.exitCode = 1;
  }
};

// Handle termination signals
process.on('SIGINT', () => {
  void gracefulShutdown('SIGINT');
});

process.on('SIGTERM', () => {
  void gracefulShutdown('SIGTERM');
});

// Start server
void startServer();
