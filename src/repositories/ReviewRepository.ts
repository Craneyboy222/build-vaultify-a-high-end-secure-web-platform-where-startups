import { PrismaClient, Review } from '@prisma/client';

class ReviewRepository {
  private prisma: PrismaClient;

  constructor(prisma: PrismaClient) {
    this.prisma = prisma;
  }

  async findById(reviewId: string): Promise<Review | null> {
    try {
      return await this.prisma.review.findUnique({
        where: { id: reviewId }
      });
    } catch (error) {
      console.error('Error finding review by ID:', error);
      throw new Error('Could not fetch review');
    }
  }

  async createReview(data: { userId: string; productId: string; content: string; rating: number; }): Promise<Review> {
    try {
      return await this.prisma.review.create({
        data
      });
    } catch (error) {
      console.error('Error creating review:', error);
      throw new Error('Could not create review');
    }
  }

  async updateReview(reviewId: string, data: Partial<Review>): Promise<Review> {
    try {
      return await this.prisma.review.update({
        where: { id: reviewId },
        data
      });
    } catch (error) {
      console.error('Error updating review:', error);
      throw new Error('Could not update review');
    }
  }
}

export default ReviewRepository;