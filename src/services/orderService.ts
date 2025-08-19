import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import { verifyToken, hasRole } from '../middleware/authMiddleware';
import { Order, UserRoles } from '../types';
import Joi from 'joi';
import { logger } from '../utils/logger';

const prisma = new PrismaClient();

// Validation schemas
const orderSchema = Joi.object({
  productId: Joi.string().required(),
  quantity: Joi.number().integer().min(1).required(),
  totalPrice: Joi.number().precision(2).required()
});

// Order service class
class OrderService {
  // Create a new order
  public async createOrder(req: Request, res: Response, next: NextFunction) {
    try {
      const { error } = orderSchema.validate(req.body);
      if (error) return res.status(400).json({ error: error.details[0].message });

      const userId = req.user.id;
      const { productId, quantity, totalPrice } = req.body;

      const newOrder = await prisma.order.create({
        data: {
          userId,
          productId,
          quantity,
          totalPrice
        }
      });

      logger.info(`Order created: ${newOrder.id}`);
      res.status(201).json(newOrder);
    } catch (err) {
      logger.error('Error creating order', err);
      next(err);
    }
  }

  // Get orders for the authenticated user
  public async getOrders(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = req.user.id;

      const orders = await prisma.order.findMany({
        where: {
          userId
        }
      });

      res.status(200).json(orders);
    } catch (err) {
      logger.error('Error fetching orders', err);
      next(err);
    }
  }

  // Get order by ID
  public async getOrderById(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const userId = req.user.id;

      const order = await prisma.order.findFirst({
        where: {
          id: parseInt(id, 10),
          userId
        }
      });

      if (!order) return res.status(404).json({ error: 'Order not found' });

      res.status(200).json(order);
    } catch (err) {
      logger.error('Error fetching order by ID', err);
      next(err);
    }
  }

  // Update order
  public async updateOrder(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const { error } = orderSchema.validate(req.body, { allowUnknown: true });
      if (error) return res.status(400).json({ error: error.details[0].message });

      const userId = req.user.id;

      const updatedOrder = await prisma.order.updateMany({
        where: {
          id: parseInt(id, 10),
          userId
        },
        data: req.body
      });

      if (updatedOrder.count === 0) return res.status(404).json({ error: 'Order not found or not authorized' });

      logger.info(`Order updated: ${id}`);
      res.status(200).json({ message: 'Order updated successfully' });
    } catch (err) {
      logger.error('Error updating order', err);
      next(err);
    }
  }

  // Delete order
  public async deleteOrder(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const userId = req.user.id;

      const deletedOrder = await prisma.order.deleteMany({
        where: {
          id: parseInt(id, 10),
          userId
        }
      });

      if (deletedOrder.count === 0) return res.status(404).json({ error: 'Order not found or not authorized' });

      logger.info(`Order deleted: ${id}`);
      res.status(200).json({ message: 'Order deleted successfully' });
    } catch (err) {
      logger.error('Error deleting order', err);
      next(err);
    }
  }
}

export default new OrderService();