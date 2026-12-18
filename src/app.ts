import express from 'express';
import helmet from 'helmet';

import { errorMiddleware } from '@middleware/index.js';

const app = express();

// Global middleware
app.use(express.json());

// Security middleware
app.use(helmet());

app.get('/health', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
  });
});

// Global error handling middleware
app.use(errorMiddleware);

export default app;
