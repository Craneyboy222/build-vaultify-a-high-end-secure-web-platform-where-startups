import { Request, Response } from 'express';

export const getAdminDashboard = (req: Request, res: Response) => {
  res.json({ message: 'Admin dashboard' });
};

export const getAdminSettings = (req: Request, res: Response) => {
  res.json({ message: 'Admin settings' });
};

export const updateAdminSettings = (req: Request, res: Response) => {
  res.json({ message: 'Admin settings updated' });
};