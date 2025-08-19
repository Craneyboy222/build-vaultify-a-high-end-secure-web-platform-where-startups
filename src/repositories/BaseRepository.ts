import { PrismaClient } from '@prisma/client';

class BaseRepository {
  protected prisma: PrismaClient;

  constructor(prisma: PrismaClient) {
    this.prisma = prisma;
  }

  async transaction<T>(action: (prisma: PrismaClient) => Promise<T>): Promise<T> {
    return this.prisma.$transaction(action);
  }

  async connect(): Promise<void> {
    try {
      await this.prisma.$connect();
    } catch (error) {
      console.error('Error connecting to the database:', error);
      throw new Error('Could not connect to the database');
    }
  }

  async disconnect(): Promise<void> {
    try {
      await this.prisma.$disconnect();
    } catch (error) {
      console.error('Error disconnecting from the database:', error);
      throw new Error('Could not disconnect from the database');
    }
  }
}

export default BaseRepository;