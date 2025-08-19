/* User model */

import prisma from '../lib/database';

export const getUserById = async (id: string) => {
  return prisma.user.findUnique({
    where: { id },
    include: { roles: true },
  });
};

export const createUser = async (email: string, password: string) => {
  return prisma.user.create({
    data: {
      email,
      password,
    },
  });
};

export const deleteUser = async (id: string) => {
  return prisma.user.delete({
    where: { id },
  });
};
