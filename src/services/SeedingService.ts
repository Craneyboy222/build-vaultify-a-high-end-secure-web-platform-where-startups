import { PrismaClient } from '@prisma/client';

class SeedingService {
  private prisma: PrismaClient;

  constructor() {
    this.prisma = new PrismaClient();
  }

  public async seedRoles() {
    try {
      const roles = [{ name: 'Owner' }, { name: 'Editor' }, { name: 'Viewer' }, { name: 'Auditor' }];
      for (const role of roles) {
        await this.prisma.roles.upsert({
          where: { name: role.name },
          update: {},
          create: role
        });
      }
      console.log('Roles seeded successfully');
    } catch (error) {
      console.error('Error seeding roles:', error);
      throw new Error('Could not seed roles');
    }
  }
}

export default new SeedingService();