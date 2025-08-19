import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Utility to seed initial data
export const seedDatabase = async () => {
  try {
    await prisma.user.createMany({
      data: [
        { name: 'Admin', email: 'admin@example.com', role: 'OWNER' },
        { name: 'User', email: 'user@example.com', role: 'VIEWER' }
      ]
    });
    console.log('Database seeded successfully');
  } catch (error) {
    console.error('Seeding error:', error);
    throw new Error('Failed to seed database');
  }
};