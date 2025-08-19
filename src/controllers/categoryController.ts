import { Request, Response } from 'express';

export const listCategories = (req: Request, res: Response) => {
  res.json({ message: 'List of categories' });
};

export const createCategory = (req: Request, res: Response) => {
  res.json({ message: 'Category created' });
};

export const getCategory = (req: Request, res: Response) => {
  const categoryId = req.params.id;
  res.json({ message: `Details of category ${categoryId}` });
};

export const updateCategory = (req: Request, res: Response) => {
  const categoryId = req.params.id;
  res.json({ message: `Category ${categoryId} updated` });
};

export const deleteCategory = (req: Request, res: Response) => {
  const categoryId = req.params.id;
  res.json({ message: `Category ${categoryId} deleted` });
};