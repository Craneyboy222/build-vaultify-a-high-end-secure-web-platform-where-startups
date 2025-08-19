import { Request, Response } from 'express';

export const listProducts = (req: Request, res: Response) => {
  res.json({ message: 'List of products' });
};

export const createProduct = (req: Request, res: Response) => {
  res.json({ message: 'Product created' });
};

export const getProduct = (req: Request, res: Response) => {
  const productId = req.params.id;
  res.json({ message: `Details of product ${productId}` });
};

export const updateProduct = (req: Request, res: Response) => {
  const productId = req.params.id;
  res.json({ message: `Product ${productId} updated` });
};

export const deleteProduct = (req: Request, res: Response) => {
  const productId = req.params.id;
  res.json({ message: `Product ${productId} deleted` });
};