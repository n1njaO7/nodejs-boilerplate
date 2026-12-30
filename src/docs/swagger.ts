import swaggerUi from 'swagger-ui-express';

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
    securitySchemes: {
      refreshCookie: {
        type: 'apiKey',
        in: 'cookie',
        name: 'refreshToken',
        description: 'HTTP-only refresh token cookie received during login.',
      },
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Enter the JWT access token.',
      },
    },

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

      // the common API error response.
      ErrorResponse: {
        type: 'object',
        required: ['success', 'status', 'message'],
        properties: {
          success: {
            type: 'boolean',
            example: false,
          },
          status: {
            type: 'string',
            enum: ['fail', 'error'],
            example: 'fail',
          },
          message: {
            type: 'string',
            example: 'Invalid email or password',
          },
        },
      },
    },
  },

  paths: {
    //Register Api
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
                      $ref: '#/components/schemas/UserResponse',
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

    //Login Api
    '/api/auth/login': {
      post: {
        tags: ['Auth'],
        summary: 'Login an existing user',

        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['email', 'password'],
                properties: {
                  email: {
                    type: 'string',
                    format: 'email',
                    maxLength: 254,
                    example: 'rahul@example.com',
                  },
                  password: {
                    type: 'string',
                    format: 'password',
                    minLength: 1,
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
          200: {
            description: 'Login successful',
            headers: {
              'Set-Cookie': {
                description: 'HTTP-only refresh token cookie',
                schema: {
                  type: 'string',
                },
              },
            },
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
                      example: 'Login successful',
                    },
                    data: {
                      type: 'object',
                      properties: {
                        accessToken: {
                          type: 'string',
                          description: 'JWT access token',
                        },
                        user: {
                          $ref: '#/components/schemas/UserResponse',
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
          401: {
            description: 'Invalid email or password',
          },
          403: {
            description: 'Account is inactive',
          },
          500: {
            description: 'Internal server error',
          },
        },
      },
    },

    // Refresh Token API
    '/api/auth/refresh': {
      post: {
        tags: ['Auth'],
        summary: 'Refresh access token',

        description:
          'Generates a new access token and rotates the refresh token using the HTTP-only cookie.',

        // Require refresh token cookie.
        security: [{ refreshCookie: [] }],

        responses: {
          200: {
            description: 'Token refreshed successfully',

            headers: {
              'Set-Cookie': {
                description: 'Rotated HTTP-only refresh token cookie',
                schema: {
                  type: 'string',
                },
              },
            },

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
                      example: 'Token refreshed successfully',
                    },
                    data: {
                      type: 'object',
                      properties: {
                        accessToken: {
                          type: 'string',
                          description: 'New JWT access token',
                        },
                      },
                    },
                  },
                },
              },
            },
          },

          401: {
            description: 'Missing, invalid, expired or reused refresh token',
          },

          500: {
            description: 'Internal server error',
          },
        },
      },
    },

    // Logout API
    '/api/auth/logout': {
      post: {
        tags: ['Auth'],
        summary: 'Logout current user',

        description:
          'Revokes the current refresh token session and clears the HTTP-only refresh token cookie.',

        // Require refresh token cookie.
        security: [{ refreshCookie: [] }],

        responses: {
          200: {
            description: 'Logged out successfully',

            headers: {
              'Set-Cookie': {
                description: 'Clears the HTTP-only refresh token cookie',
                schema: {
                  type: 'string',
                },
              },
            },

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
                      example: 'Logged out successfully',
                    },
                    data: {
                      type: 'string',
                      nullable: true,
                      enum: [null],
                      example: null,
                    },
                  },
                },
              },
            },
          },

          401: {
            description: 'Missing, invalid or revoked refresh token',
          },

          500: {
            description: 'Internal server error',
          },
        },
      },
    },

    // Get Authenticated User API
    '/api/users/me': {
      get: {
        tags: ['Users'],
        summary: 'Get authenticated user',

        description:
          'Returns the authenticated user details from the verified JWT access token.',

        // Require JWT access token.
        security: [{ bearerAuth: [] }],

        responses: {
          200: {
            description: 'Authenticated user access granted',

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
                      example: 'Authenticated user access granted',
                    },
                    user: {
                      type: 'object',
                      properties: {
                        userId: {
                          type: 'string',
                          example: '507f1f77bcf86cd799439011',
                        },
                        role: {
                          type: 'string',
                          example: 'user',
                        },
                      },
                    },
                  },
                },
              },
            },
          },

          401: {
            description: 'Missing, invalid or expired access token',
          },

          500: {
            description: 'Internal server error',
          },
        },
      },
    },

    // Admin Dashboard API
    '/api/admin/dashboard': {
      get: {
        tags: ['Admin'],
        summary: 'Get admin dashboard',

        description:
          'Allows access only to authenticated users with the admin role.',

        // Require JWT access token.
        security: [{ bearerAuth: [] }],

        responses: {
          200: {
            description: 'Admin access granted',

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
                      example: 'Admin access granted',
                    },
                  },
                },
              },
            },
          },

          401: {
            description: 'Missing, invalid or expired access token',
          },

          403: {
            description: 'Access denied. Admin role required.',
          },

          500: {
            description: 'Internal server error',
          },
        },
      },
    },
  },
};

// Export Swagger UI middleware
export const swaggerServe = swaggerUi.serve;
export const swaggerSetup = swaggerUi.setup(swaggerDocument);
