import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function seedUsers() {
  await prisma.users.createMany({
    data: [
      { email: 'owner@example.com', password_hash: 'hashedpassword1' },
      { email: 'editor@example.com', password_hash: 'hashedpassword2' },
      { email: 'viewer@example.com', password_hash: 'hashedpassword3' }
    ]
  });
}

seedUsers()
  .catch(e => console.error(e))
  .finally(async () => {
    await prisma.$disconnect();
  });