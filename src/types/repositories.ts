import { PrismaClient } from '@prisma/client';

export type UserRepository = {
  findUserByEmail: (email: string) => Promise<User | null>;
  createUser: (data: Partial<User>) => Promise<User>;
};

export const createUserRepository = (prisma: PrismaClient): UserRepository => ({
  findUserByEmail: async (email) => prisma.user.findUnique({ where: { email } }),
  createUser: async (data) => prisma.user.create({ data })
});