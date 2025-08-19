import { prisma } from '../src/prisma';
import bcrypt from 'bcrypt';

export const userFixture = async () => {
  const passwordHash = await bcrypt.hash('securePassword123', 10);
  return prisma.user.create({
    data: {
      email: 'fixture@example.com',
      password: passwordHash,
      name: 'Fixture User',
    },
  });
};

export const documentFixture = async (userId: number) => {
  return prisma.document.create({
    data: {
      title: 'Fixture Document',
      userId,
    },
  });
};