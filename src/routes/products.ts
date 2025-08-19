import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { verifyJWT, checkRole } from '../middleware/auth';
import { createProduct, getProduct, updateProduct, deleteProduct } from '../controllers/products';
import { ProductRole } from '../types';

const router = express.Router();

// Middleware for validating request and handling errors
const validate = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Route: Create a new product
router.post(
  '/',
  verifyJWT,
  checkRole([ProductRole.Owner, ProductRole.Editor]),
  [
    body('name').isString().withMessage('Product name must be a string'),
    body('price').isFloat({ gt: 0 }).withMessage('Price must be a positive number'),
    body('description').isString().optional(),
  ],
  validate,
  async (req: Request, res: Response) => {
    try {
      const product = await createProduct(req.body);
      res.status(201).json(product);
    } catch (error) {
      console.error('Error creating product:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

// Route: Get a product by ID
router.get(
  '/:id',
  verifyJWT,
  checkRole([ProductRole.Owner, ProductRole.Editor, ProductRole.Viewer]),
  [param('id').isUUID().withMessage('Invalid product ID')],
  validate,
  async (req: Request, res: Response) => {
    try {
      const product = await getProduct(req.params.id);
      if (!product) {
        return res.status(404).json({ error: 'Product not found' });
      }
      res.status(200).json(product);
    } catch (error) {
      console.error('Error fetching product:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

// Route: Update a product by ID
router.put(
  '/:id',
  verifyJWT,
  checkRole([ProductRole.Owner, ProductRole.Editor]),
  [
    param('id').isUUID().withMessage('Invalid product ID'),
    body('name').isString().optional(),
    body('price').isFloat({ gt: 0 }).optional(),
    body('description').isString().optional(),
  ],
  validate,
  async (req: Request, res: Response) => {
    try {
      const updatedProduct = await updateProduct(req.params.id, req.body);
      if (!updatedProduct) {
        return res.status(404).json({ error: 'Product not found' });
      }
      res.status(200).json(updatedProduct);
    } catch (error) {
      console.error('Error updating product:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

// Route: Delete a product by ID
router.delete(
  '/:id',
  verifyJWT,
  checkRole([ProductRole.Owner]),
  [param('id').isUUID().withMessage('Invalid product ID')],
  validate,
  async (req: Request, res: Response) => {
    try {
      const deleted = await deleteProduct(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: 'Product not found' });
      }
      res.status(204).send();
    } catch (error) {
      console.error('Error deleting product:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

export default router;
