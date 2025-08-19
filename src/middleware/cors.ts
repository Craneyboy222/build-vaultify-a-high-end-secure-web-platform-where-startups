import { Request, Response, NextFunction } from 'express';
import cors from 'cors';

const corsOptions = {
  origin: ['https://example.com', 'https://anotherdomain.com'],
  methods: 'GET,POST,PUT,DELETE,OPTIONS',
  allowedHeaders: 'Origin, X-Requested-With, Content-Type, Accept, Authorization'
};

const corsMiddleware = cors(corsOptions);

export default corsMiddleware;