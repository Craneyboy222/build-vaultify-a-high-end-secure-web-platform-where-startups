/* Order management routes */

import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticateJWT, authorizeRoles } from '../middleware/authMiddleware';
import { createOrder, getOrder, updateOrder, deleteOrder, listOrders } from '../controllers/orderController';
import { Role } from '../types';

const router = express.Router();

// Middleware for validating request inputs
const validateRequest = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Create a new order
router.post(
  '/',
  authenticateJWT,
  authorizeRoles(Role.Owner, Role.Editor),
  [
    body('productId').notEmpty().withMessage('Product ID is required').isUUID().withMessage('Invalid Product ID'),
    body('quantity').isInt({ gt: 0 }).withMessage('Quantity must be greater than 0'),
    body('price').isFloat({ gt: 0 }).withMessage('Price must be greater than 0')
  ],
  validateRequest,
  async (req: Request, res: Response) => {
    try {
      const order = await createOrder(req.body);
      res.status(201).json(order);
    } catch (error) {
      console.error('Error creating order:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

// Get a single order by ID
router.get(
  '/:id',
  authenticateJWT,
  [param('id').isUUID().withMessage('Invalid Order ID')],
  validateRequest,
  async (req: Request, res: Response) => {
    try {
      const order = await getOrder(req.params.id);
      if (!order) {
        return res.status(404).json({ message: 'Order not found' });
      }
      res.json(order);
    } catch (error) {
      console.error('Error retrieving order:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

// Update an existing order
router.put(
  '/:id',
  authenticateJWT,
  authorizeRoles(Role.Owner, Role.Editor),
  [
    param('id').isUUID().withMessage('Invalid Order ID'),
    body('quantity').optional().isInt({ gt: 0 }).withMessage('Quantity must be greater than 0'),
    body('price').optional().isFloat({ gt: 0 }).withMessage('Price must be greater than 0')
  ],
  validateRequest,
  async (req: Request, res: Response) => {
    try {
      const updatedOrder = await updateOrder(req.params.id, req.body);
      if (!updatedOrder) {
        return res.status(404).json({ message: 'Order not found or not updated' });
      }
      res.json(updatedOrder);
    } catch (error) {
      console.error('Error updating order:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

// Delete an order
router.delete(
  '/:id',
  authenticateJWT,
  authorizeRoles(Role.Owner),
  [param('id').isUUID().withMessage('Invalid Order ID')],
  validateRequest,
  async (req: Request, res: Response) => {
    try {
      const success = await deleteOrder(req.params.id);
      if (!success) {
        return res.status(404).json({ message: 'Order not found or not deleted' });
      }
      res.status(204).send();
    } catch (error) {
      console.error('Error deleting order:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

// List all orders
router.get(
  '/',
  authenticateJWT,
  authorizeRoles(Role.Owner, Role.Editor, Role.Auditor),
  async (req: Request, res: Response) => {
    try {
      const orders = await listOrders();
      res.json(orders);
    } catch (error) {
      console.error('Error listing orders:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

export default router;
