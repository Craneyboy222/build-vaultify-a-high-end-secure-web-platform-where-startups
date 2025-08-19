import { PrismaClient, Category } from '@prisma/client';

class CategoryRepository {
  private prisma: PrismaClient;

  constructor(prisma: PrismaClient) {
    this.prisma = prisma;
  }

  async findById(categoryId: string): Promise<Category | null> {
    try {
      return await this.prisma.category.findUnique({
        where: { id: categoryId }
      });
    } catch (error) {
      console.error('Error finding category by ID:', error);
      throw new Error('Could not fetch category');
    }
  }

  async createCategory(data: { name: string; }): Promise<Category> {
    try {
      return await this.prisma.category.create({
        data
      });
    } catch (error) {
      console.error('Error creating category:', error);
      throw new Error('Could not create category');
    }
  }

  async updateCategory(categoryId: string, data: Partial<Category>): Promise<Category> {
    try {
      return await this.prisma.category.update({
        where: { id: categoryId },
        data
      });
    } catch (error) {
      console.error('Error updating category:', error);
      throw new Error('Could not update category');
    }
  }
}

export default CategoryRepository;