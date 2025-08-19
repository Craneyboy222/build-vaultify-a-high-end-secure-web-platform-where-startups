import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const adminService = {
  async assignRole(userId: string, roleId: string) {
    try {
      const userRoles = await prisma.user.update({
        where: { id: userId },
        data: { roles: { connect: { id: roleId } } }
      });
      return userRoles;
    } catch (error) {
      console.error('Error assigning role:', error);
      throw new Error('Failed to assign role');
    }
  },

  async removeRole(userId: string, roleId: string) {
    try {
      const userRoles = await prisma.user.update({
        where: { id: userId },
        data: { roles: { disconnect: { id: roleId } } }
      });
      return userRoles;
    } catch (error) {
      console.error('Error removing role:', error);
      throw new Error('Failed to remove role');
    }
  }
};
