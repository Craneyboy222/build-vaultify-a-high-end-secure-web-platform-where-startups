import { SwaggerUI } from 'swagger-ui-express';
import swaggerJsdoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Enterprise Document Management API',
      version: '1.0.0',
      description: 'This is the API documentation for the Enterprise Document Management System.',
    },
    servers: [
      { url: 'http://localhost:3000', description: 'Local server' },
      { url: 'https://api.example.com', description: 'Production server' }
    ],
  },
  apis: ['./src/routes/*.ts'],
};

const swaggerSpec = swaggerJsdoc(options);

export default function(app) {
  app.use('/api-docs', SwaggerUI.serve, SwaggerUI.setup(swaggerSpec));
}
