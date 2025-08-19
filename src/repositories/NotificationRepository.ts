import { PrismaClient, Notification } from '@prisma/client';

class NotificationRepository {
  private prisma: PrismaClient;

  constructor(prisma: PrismaClient) {
    this.prisma = prisma;
  }

  async findById(notificationId: string): Promise<Notification | null> {
    try {
      return await this.prisma.notification.findUnique({
        where: { id: notificationId }
      });
    } catch (error) {
      console.error('Error finding notification by ID:', error);
      throw new Error('Could not fetch notification');
    }
  }

  async createNotification(data: { userId: string; message: string; }): Promise<Notification> {
    try {
      return await this.prisma.notification.create({
        data
      });
    } catch (error) {
      console.error('Error creating notification:', error);
      throw new Error('Could not create notification');
    }
  }

  async updateNotification(notificationId: string, data: Partial<Notification>): Promise<Notification> {
    try {
      return await this.prisma.notification.update({
        where: { id: notificationId },
        data
      });
    } catch (error) {
      console.error('Error updating notification:', error);
      throw new Error('Could not update notification');
    }
  }
}

export default NotificationRepository;