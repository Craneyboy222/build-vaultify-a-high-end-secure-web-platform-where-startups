import express from 'express';
import { body, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import { OAuth2Client } from 'google-auth-library';
import { prisma } from '../config/prisma';
import { logger } from '../utils/logger';
import { env } from '../config/env';

const router = express.Router();
const googleClient = new OAuth2Client(env.GOOGLE_CLIENT_ID);

type User = {
  id: string;
  email: string;
  passwordHash: string;
  roles: string[];
};

type AuthRequest = express.Request & { user?: User };

// Middleware for validating JWT
const validateJWT = (req: AuthRequest, res: express.Response, next: express.NextFunction) => {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) {
    return res.status(401).json({ error: 'Authorization token missing' });
  }
  jwt.verify(token, env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid token' });
    }
    req.user = user as User;
    next();
  });
};

// Signup route
router.post(
  '/signup',
  body('email').isEmail(),
  body('password').isLength({ min: 8 }),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { email, password } = req.body;
      const existingUser = await prisma.user.findUnique({ where: { email } });
      if (existingUser) {
        return res.status(409).json({ error: 'User already exists' });
      }

      const passwordHash = await bcrypt.hash(password, 10);
      const newUser = await prisma.user.create({
        data: {
          email,
          passwordHash,
          roles: { create: { role: 'Viewer' } },
        },
      });

      const token = jwt.sign({ id: newUser.id, roles: ['Viewer'] }, env.JWT_SECRET, {
        expiresIn: '1h',
      });

      res.status(201).json({ token });
    } catch (error) {
      logger.error('Error during signup: ', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

// Login route
router.post(
  '/login',
  body('email').isEmail(),
  body('password').isLength({ min: 8 }),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { email, password } = req.body;
      const user = await prisma.user.findUnique({ where: { email }, include: { roles: true } });
      if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
        return res.status(401).json({ error: 'Invalid email or password' });
      }

      const roles = user.roles.map((role) => role.role);
      const token = jwt.sign({ id: user.id, roles }, env.JWT_SECRET, {
        expiresIn: '1h',
      });

      res.status(200).json({ token });
    } catch (error) {
      logger.error('Error during login: ', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

// OAuth login route
router.post('/oauth/google', async (req, res) => {
  const { token } = req.body;
  if (!token) {
    return res.status(400).json({ error: 'Token is required' });
  }

  try {
    const ticket = await googleClient.verifyIdToken({
      idToken: token,
      audience: env.GOOGLE_CLIENT_ID,
    });
    const payload = ticket.getPayload();
    if (!payload) {
      return res.status(401).json({ error: 'Invalid token' });
    }

    const { email } = payload;
    let user = await prisma.user.findUnique({ where: { email }, include: { roles: true } });

    if (!user) {
      user = await prisma.user.create({
        data: {
          email,
          roles: { create: { role: 'Viewer' } },
        },
      });
    }

    const roles = user.roles.map((role) => role.role);
    const jwtToken = jwt.sign({ id: user.id, roles }, env.JWT_SECRET, {
      expiresIn: '1h',
    });

    res.status(200).json({ token: jwtToken });
  } catch (error) {
    logger.error('Error during OAuth login: ', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
