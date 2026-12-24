import swaggerUi from 'swagger-ui-express';

// Define the OpenAPI documentation.
const swaggerDocument = {
  openapi: '3.0.0',

  info: {
    title: 'Node.js Boilerplate API',
    version: '1.0.0',
    description: 'API documentation for the Node.js Boilerplate project.',
  },

  servers: [
    {
      url: 'http://localhost:5000',
      description: 'Development server',
    },
  ],

  tags: [
    { name: 'Auth', description: 'Authentication APIs' },
    { name: 'Users', description: 'User APIs' },
    { name: 'Admin', description: 'Admin APIs' },
  ],

  paths: {},
};

// Export Swagger UI middleware.
export const swaggerServe = swaggerUi.serve;
export const swaggerSetup = swaggerUi.setup(swaggerDocument);
