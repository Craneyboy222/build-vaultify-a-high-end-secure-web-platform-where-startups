import { prisma } from './database';

export const seedDatabase = async () => {
  try {
    await prisma.role.createMany({
      data: [
        { name: 'Owner' },
        { name: 'Editor' },
        { name: 'Viewer' },
        { name: 'Auditor' }
      ],
      skipDuplicates: true,
    });
    console.log('Database seeded successfully');
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await prisma.$disconnect();
  }
};