import { NextFunction, Request, Response } from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import cors from 'cors';
import bcrypt from 'bcrypt';
import crypto from 'crypto';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Rate limiting
export const rateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // Limit each IP to 100 requests per windowMs
});

// Security headers
export const securityHeaders = helmet();

// CORS configuration
export const corsOptions = cors({
  origin: ['https://yourapp.com'],
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  credentials: true
});

// Password hashing
export const hashPassword = async (password: string) => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
};

// Input validation and sanitization
export const validateInput = (schema: any) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const { error } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }
    next();
  };
};

// Audit logging
export const auditLog = async (userId: string, action: string, details: string) => {
  await prisma.auditLogs.create({
    data: {
      userId,
      action,
      details,
      timestamp: new Date()
    }
  });
};

// DDoS protection
export const ddosProtection = (req: Request, res: Response, next: NextFunction) => {
  // Implement advanced DDoS protection logic here
  next();
};

// Session management
export const sessionTimeout = (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (token) {
    const decoded: any = jwt.decode(token);
    const currentTime = Math.floor(Date.now() / 1000);
    if (decoded.exp < currentTime) {
      return res.status(401).json({ message: 'Session expired' });
    }
  }
  next();
};