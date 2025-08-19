import express, { Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';
import { PrismaClient } from '@prisma/client';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { authenticateToken, authorizeRoles } from '../middleware/auth';

const router = express.Router();
const prisma = new PrismaClient();

// Helper function to handle errors
const handleError = (res: Response, error: any) => {
  console.error(error);
  res.status(500).json({ message: 'Internal server error' });
};

// Sign-up route
router.post('/auth/signup',
  body('email').isEmail(),
  body('password').isLength({ min: 8 }),
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;
    try {
      const hashedPassword = await bcrypt.hash(password, 10);
      const user = await prisma.user.create({
        data: {
          email,
          password: hashedPassword
        }
      });
      res.status(201).json({ message: 'User created successfully', user });
    } catch (error) {
      handleError(res, error);
    }
  }
);

// Login route
router.post('/auth/login',
  body('email').isEmail(),
  body('password').exists(),
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;
    try {
      const user = await prisma.user.findUnique({ where: { email } });
      if (!user || !await bcrypt.compare(password, user.password)) {
        return res.status(401).json({ message: 'Invalid email or password' });
      }

      const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET!, { expiresIn: '1h' });
      res.json({ token });
    } catch (error) {
      handleError(res, error);
    }
  }
);

// Get users (requires authentication and admin role)
router.get('/users', authenticateToken, authorizeRoles(['Owner']), async (req: Request, res: Response) => {
  try {
    const users = await prisma.user.findMany();
    res.json(users);
  } catch (error) {
    handleError(res, error);
  }
});

// Update user role (requires authentication and admin role)
router.put('/users/:id/role',
  authenticateToken,
  authorizeRoles(['Owner']),
  body('role').isIn(['Owner', 'Editor', 'Viewer', 'Auditor']),
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { id } = req.params;
    const { role } = req.body;
    try {
      const user = await prisma.user.update({
        where: { id: Number(id) },
        data: { role }
      });
      res.json(user);
    } catch (error) {
      handleError(res, error);
    }
  }
);

// Middleware for authentication
async function authenticateToken(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.sendStatus(401);

  jwt.verify(token, process.env.JWT_SECRET!, (err: any, user: any) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
}

// Middleware for role-based authorization
function authorizeRoles(roles: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Access denied: insufficient role' });
    }
    next();
  };
}

export default router;
