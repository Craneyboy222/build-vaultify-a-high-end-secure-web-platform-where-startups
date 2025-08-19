import { prisma } from '../src/prisma';
import { User, Document, Folder } from '../src/models';
describe('Database Unit Tests', () => {
  beforeAll(async () => {
    await prisma.$connect();
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  test('User creation', async () => {
    const user = await prisma.user.create({
      data: { email: 'test@example.com', name: 'Test User' }
    });
    expect(user).toHaveProperty('id');
    expect(user.email).toBe('test@example.com');
  });

  test('Document association with folder', async () => {
    const folder = await prisma.folder.create({
      data: { name: 'Test Folder' }
    });
    const document = await prisma.document.create({
      data: { title: 'Test Document', folderId: folder.id }
    });
    expect(document.folderId).toBe(folder.id);
  });

  test('Role assignment to user', async () => {
    const role = await prisma.role.create({
      data: { name: 'Editor' }
    });
    const user = await prisma.user.findFirst({ where: { email: 'test@example.com' } });
    await prisma.user.update({
      where: { id: user.id },
      data: { roles: { connect: { id: role.id } } }
    });
    const updatedUser = await prisma.user.findFirst({ where: { id: user.id }, include: { roles: true } });
    expect(updatedUser.roles[0].name).toBe('Editor');
  });
});