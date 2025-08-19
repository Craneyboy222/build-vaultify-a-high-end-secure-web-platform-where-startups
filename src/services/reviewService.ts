import { PrismaClient } from '@prisma/client';
import { Review } from '../models/review';
import { ErrorHandler } from '../utils/errorHandler';

const prisma = new PrismaClient();

export class ReviewService {
  static async getReviewsByProductId(productId: string): Promise<Review[]> {
    try {
      return await prisma.review.findMany({ where: { productId } });
    } catch (error) {
      ErrorHandler.handle(error);
      throw new Error('Could not retrieve reviews');
    }
  }

  static async createReview(reviewData: Partial<Review>): Promise<Review> {
    try {
      return await prisma.review.create({ data: reviewData });
    } catch (error) {
      ErrorHandler.handle(error);
      throw new Error('Could not create review');
    }
  }

  static async updateReview(reviewId: string, reviewData: Partial<Review>): Promise<Review> {
    try {
      return await prisma.review.update({ where: { id: reviewId }, data: reviewData });
    } catch (error) {
      ErrorHandler.handle(error);
      throw new Error('Could not update review');
    }
  }

  static async deleteReview(reviewId: string): Promise<void> {
    try {
      await prisma.review.delete({ where: { id: reviewId } });
    } catch (error) {
      ErrorHandler.handle(error);
      throw new Error('Could not delete review');
    }
  }
}