import express, { Request, Response, NextFunction } from 'express';
import { checkAdmin, validateRequest } from '../middleware/auth';
import { body, param } from 'express-validator';
import { getUsers, createUser, updateUserRole, deleteUser } from '../controllers/adminController';
import { logger } from '../utils/logger';
import { ApiError } from '../utils/ApiError';

const router = express.Router();

// Middleware for error handling
const errorHandler = (err: ApiError, req: Request, res: Response, next: NextFunction) => {
  logger.error(err);
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({ message: err.message });
};

// Admin routes

// Get all users
router.get('/users', checkAdmin, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await getUsers();
    res.json(users);
  } catch (error) {
    next(error);
  }
});

// Create a new user
router.post('/users',
  checkAdmin,
  body('email').isEmail(),
  body('role').isIn(['Owner', 'Editor', 'Viewer', 'Auditor']),
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { email, role } = req.body;
      const newUser = await createUser(email, role);
      res.status(201).json(newUser);
    } catch (error) {
      next(error);
    }
  }
);

// Update user role
router.put('/users/:id/role',
  checkAdmin,
  param('id').isUUID(),
  body('role').isIn(['Owner', 'Editor', 'Viewer', 'Auditor']),
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const { role } = req.body;
      const updatedUser = await updateUserRole(id, role);
      res.json(updatedUser);
    } catch (error) {
      next(error);
    }
  }
);

// Delete a user
router.delete('/users/:id',
  checkAdmin,
  param('id').isUUID(),
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      await deleteUser(id);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
);

// Error handling middleware
router.use(errorHandler);

export default router;
