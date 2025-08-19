import { PrismaClient, Order } from '@prisma/client';

class OrderRepository {
  private prisma: PrismaClient;

  constructor(prisma: PrismaClient) {
    this.prisma = prisma;
  }

  async findById(orderId: string): Promise<Order | null> {
    try {
      return await this.prisma.order.findUnique({
        where: { id: orderId }
      });
    } catch (error) {
      console.error('Error finding order by ID:', error);
      throw new Error('Could not fetch order');
    }
  }

  async createOrder(data: { userId: string; totalAmount: number; }): Promise<Order> {
    try {
      return await this.prisma.order.create({
        data
      });
    } catch (error) {
      console.error('Error creating order:', error);
      throw new Error('Could not create order');
    }
  }

  async updateOrder(orderId: string, data: Partial<Order>): Promise<Order> {
    try {
      return await this.prisma.order.update({
        where: { id: orderId },
        data
      });
    } catch (error) {
      console.error('Error updating order:', error);
      throw new Error('Could not update order');
    }
  }
}

export default OrderRepository;