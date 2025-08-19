import { PrismaClient } from '@prisma/client';
import { Category } from '../models/category';
import { ErrorHandler } from '../utils/errorHandler';

const prisma = new PrismaClient();

export class CategoryService {
  static async getAllCategories(): Promise<Category[]> {
    try {
      return await prisma.category.findMany();
    } catch (error) {
      ErrorHandler.handle(error);
      throw new Error('Could not retrieve categories');
    }
  }

  static async getCategoryById(categoryId: string): Promise<Category | null> {
    try {
      return await prisma.category.findUnique({ where: { id: categoryId } });
    } catch (error) {
      ErrorHandler.handle(error);
      throw new Error('Could not retrieve category');
    }
  }

  static async createCategory(categoryData: Partial<Category>): Promise<Category> {
    try {
      return await prisma.category.create({ data: categoryData });
    } catch (error) {
      ErrorHandler.handle(error);
      throw new Error('Could not create category');
    }
  }

  static async updateCategory(categoryId: string, categoryData: Partial<Category>): Promise<Category> {
    try {
      return await prisma.category.update({ where: { id: categoryId }, data: categoryData });
    } catch (error) {
      ErrorHandler.handle(error);
      throw new Error('Could not update category');
    }
  }

  static async deleteCategory(categoryId: string): Promise<void> {
    try {
      await prisma.category.delete({ where: { id: categoryId } });
    } catch (error) {
      ErrorHandler.handle(error);
      throw new Error('Could not delete category');
    }
  }
}