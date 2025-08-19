import { PrismaClient, Product } from '@prisma/client';

class ProductRepository {
  private prisma: PrismaClient;

  constructor(prisma: PrismaClient) {
    this.prisma = prisma;
  }

  async findById(productId: string): Promise<Product | null> {
    try {
      return await this.prisma.product.findUnique({
        where: { id: productId }
      });
    } catch (error) {
      console.error('Error finding product by ID:', error);
      throw new Error('Could not fetch product');
    }
  }

  async createProduct(data: { name: string; price: number; }): Promise<Product> {
    try {
      return await this.prisma.product.create({
        data
      });
    } catch (error) {
      console.error('Error creating product:', error);
      throw new Error('Could not create product');
    }
  }

  async updateProduct(productId: string, data: Partial<Product>): Promise<Product> {
    try {
      return await this.prisma.product.update({
        where: { id: productId },
        data
      });
    } catch (error) {
      console.error('Error updating product:', error);
      throw new Error('Could not update product');
    }
  }
}

export default ProductRepository;