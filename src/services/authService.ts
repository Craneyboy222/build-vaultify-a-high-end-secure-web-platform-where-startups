import jwt from 'jsonwebtoken';
import { OAuth2Client } from 'google-auth-library';
import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';

const prisma = new PrismaClient();
const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// JWT secret, use environment variables for production
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';

// User input validation with Zod
const signUpSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export class AuthService {
  // Sign-up service
  static async signUp(req: Request, res: Response, next: NextFunction) {
    try {
      const userInput = signUpSchema.parse(req.body);

      // Check if user already exists
      const existingUser = await prisma.user.findUnique({ where: { email: userInput.email } });
      if (existingUser) {
        return res.status(409).json({ error: 'User already exists' });
      }

      // Create new user
      const user = await prisma.user.create({
        data: {
          email: userInput.email,
          password: userInput.password, // Hash this password in real implementation
        },
      });

      // Generate JWT
      const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '1h' });

      res.status(201).json({ token });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      next(error);
    }
  }

  // Login service
  static async login(req: Request, res: Response, next: NextFunction) {
    try {
      const userInput = loginSchema.parse(req.body);

      // Verify user
      const user = await prisma.user.findUnique({ where: { email: userInput.email } });
      if (!user || user.password !== userInput.password) { // Replace with hashed password check
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      // Generate JWT
      const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '1h' });

      res.status(200).json({ token });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      next(error);
    }
  }

  // Middleware to authenticate JWT
  static authenticateJWT(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.headers.authorization;

    if (authHeader) {
      const token = authHeader.split(' ')[1];

      jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
          return res.sendStatus(403);
        }

        // Attach user to request
        req.user = user;
        next();
      });
    } else {
      res.sendStatus(401);
    }
  }

  // Google OAuth login
  static async googleLogin(req: Request, res: Response, next: NextFunction) {
    const { idToken } = req.body;

    try {
      const ticket = await googleClient.verifyIdToken({
        idToken,
        audience: process.env.GOOGLE_CLIENT_ID,
      });

      const payload = ticket.getPayload();
      if (!payload) {
        return res.status(400).json({ error: 'Invalid token payload' });
      }

      const { email, sub: googleId } = payload;

      // Check if user exists
      let user = await prisma.user.findUnique({ where: { email } });

      if (!user) {
        // Create new user
        user = await prisma.user.create({
          data: {
            email,
            googleId,
          },
        });
      }

      // Generate JWT
      const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '1h' });

      res.status(200).json({ token });
    } catch (error) {
      next(error);
    }
  }
}
