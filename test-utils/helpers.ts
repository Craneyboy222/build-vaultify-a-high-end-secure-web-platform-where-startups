import { prisma } from '../src/prisma';
export async function createTestUser(email: string) {
  return await prisma.user.create({
    data: { email, name: 'Test User' },
  });
}

export async function createTestDocument(title: string, userId: number) {
  return await prisma.document.create({
    data: { title, userId },
  });
}