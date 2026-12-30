import express from 'express';
import helmet from 'helmet';
import cors from 'cors';

import { env } from '@config/env/index.js';

import {
  errorMiddleware,
  rateLimitMiddleware,
  requestLogger,
} from '@middleware/index.js';
import routes from './routes/index.js';
import cookieParser from 'cookie-parser';
import { swaggerDocument, swaggerServe, swaggerSetup } from './docs/swagger.js';

const app = express();

// Security middleware
app.use(helmet());

// Cors middleware
app.use(
  cors({
    origin: env.CLIENT_URL,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  }),
);

// Global middleware
app.use(express.json());

// Request logging
app.use(requestLogger);

// Rate limiting
app.use(rateLimitMiddleware);

//Health Endpoint
app.get('/health', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
  });
});

// Parse cookies.
app.use(cookieParser());

// Expose OpenAPI specification as JSON.
app.get('/api-docs/swagger.json', (_req, res) => {
  res.json(swaggerDocument);
});

// Mount Swagger API documentation.
app.use('/api-docs', swaggerServe, swaggerSetup);

// Mount all application API routes.
app.use('/api', routes);

// Global error handling middleware
app.use(errorMiddleware);

export default app;
