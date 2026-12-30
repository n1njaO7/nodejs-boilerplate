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

  components: {
    schemas: {
      UserResponse: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            example: '507f1f77bcf86cd799439011',
          },
          name: {
            type: 'string',
            example: 'Rahul Kumar',
          },
          email: {
            type: 'string',
            format: 'email',
            example: 'rahul@example.com',
          },
          role: {
            type: 'string',
          },
          isActive: {
            type: 'boolean',
          },
        },
      },
    },
  },

  paths: {
    '/api/auth/register': {
      post: {
        tags: ['Auth'],
        summary: 'Register a new user',

        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['name', 'email', 'password'],
                properties: {
                  name: {
                    type: 'string',
                    minLength: 2,
                    maxLength: 50,
                    example: 'Rahul Kumar',
                  },
                  email: {
                    type: 'string',
                    format: 'email',
                    maxLength: 254,
                    example: 'rahul@example.com',
                  },
                  password: {
                    type: 'string',
                    format: 'password',
                    minLength: 8,
                    maxLength: 72,
                    pattern: '^\\S+$',
                    example: 'Password@123',
                  },
                },
              },
            },
          },
        },

        responses: {
          201: {
            description: 'User registered successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: {
                      type: 'boolean',
                      example: true,
                    },
                    message: {
                      type: 'string',
                      example: 'User registered successfully',
                    },
                    data: {
                      type: 'object',
                      properties: {
                        id: {
                          type: 'string',
                          example: '507f1f77bcf86cd799439011',
                        },
                        name: {
                          type: 'string',
                          example: 'Rahul Kumar',
                        },
                        email: {
                          type: 'string',
                          format: 'email',
                          example: 'rahul@example.com',
                        },
                        role: {
                          type: 'string',
                        },
                        isActive: {
                          type: 'boolean',
                        },
                      },
                    },
                  },
                },
              },
            },
          },
          400: {
            description: 'Validation failed',
          },
          409: {
            description: 'User already exists',
          },
          500: {
            description: 'Internal server error',
          },
        },
      },
    },
  },
};

// Export Swagger UI middleware.
export const swaggerServe = swaggerUi.serve;
export const swaggerSetup = swaggerUi.setup(swaggerDocument);
