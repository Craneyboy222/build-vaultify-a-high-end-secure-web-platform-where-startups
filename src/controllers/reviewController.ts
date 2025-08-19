import { Request, Response } from 'express';

export const listReviews = (req: Request, res: Response) => {
  res.json({ message: 'List of reviews' });
};

export const createReview = (req: Request, res: Response) => {
  res.json({ message: 'Review created' });
};

export const getReview = (req: Request, res: Response) => {
  const reviewId = req.params.id;
  res.json({ message: `Details of review ${reviewId}` });
};

export const updateReview = (req: Request, res: Response) => {
  const reviewId = req.params.id;
  res.json({ message: `Review ${reviewId} updated` });
};

export const deleteReview = (req: Request, res: Response) => {
  const reviewId = req.params.id;
  res.json({ message: `Review ${reviewId} deleted` });
};