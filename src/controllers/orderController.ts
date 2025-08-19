import { Request, Response } from 'express';

export const listOrders = (req: Request, res: Response) => {
  res.json({ message: 'List of orders' });
};

export const createOrder = (req: Request, res: Response) => {
  res.json({ message: 'Order created' });
};

export const getOrder = (req: Request, res: Response) => {
  const orderId = req.params.id;
  res.json({ message: `Details of order ${orderId}` });
};

export const updateOrder = (req: Request, res: Response) => {
  const orderId = req.params.id;
  res.json({ message: `Order ${orderId} updated` });
};

export const deleteOrder = (req: Request, res: Response) => {
  const orderId = req.params.id;
  res.json({ message: `Order ${orderId} deleted` });
};