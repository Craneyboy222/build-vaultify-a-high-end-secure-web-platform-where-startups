import { PrismaClient, User } from '@prisma/client';

class UserRepository {
  private prisma: PrismaClient;

  constructor(prisma: PrismaClient) {
    this.prisma = prisma;
  }

  async findById(userId: string): Promise<User | null> {
    try {
      return await this.prisma.user.findUnique({
        where: { id: userId }
      });
    } catch (error) {
      console.error('Error finding user by ID:', error);
      throw new Error('Could not fetch user');
    }
  }

  async createUser(data: { email: string; passwordHash: string; }): Promise<User> {
    try {
      return await this.prisma.user.create({
        data
      });
    } catch (error) {
      console.error('Error creating user:', error);
      throw new Error('Could not create user');
    }
  }

  async updateUser(userId: string, data: Partial<User>): Promise<User> {
    try {
      return await this.prisma.user.update({
        where: { id: userId },
        data
      });
    } catch (error) {
      console.error('Error updating user:', error);
      throw new Error('Could not update user');
    }
  }
}

export default UserRepository;