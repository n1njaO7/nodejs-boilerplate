import type { Server } from 'node:http';

import app from './app.js';
import { env } from '@config/env/index.js';
import { connectDB, disconnectDB } from '@db/index.js';

let server: Server | undefined;
let isShuttingDown = false;

// Start application
const startServer = async (): Promise<void> => {
  try {
    // Connect database first
    await connectDB();

    // Start HTTP server after successful DB connection
    server = app.listen(env.PORT, () => {
      console.log(`Server running on port ${env.PORT}`);
    });
  } catch (error) {
    console.error('Application startup failed:', error);
    process.exit(1);
  }
};

// Graceful shutdown
const gracefulShutdown = async (signal: string): Promise<void> => {
  if (isShuttingDown) {
    return;
  }

  isShuttingDown = true;

  console.log(`${signal} received. Starting graceful shutdown...`);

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

      console.log('HTTP server closed successfully');
    }

    // Close MongoDB connection
    await disconnectDB();

    console.log('Application shutdown completed');

    process.exitCode = 0;
  } catch (error) {
    console.error('Graceful shutdown failed:', error);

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
