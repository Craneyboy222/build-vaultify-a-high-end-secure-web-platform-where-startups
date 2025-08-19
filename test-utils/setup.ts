import { prisma } from '../src/prisma';
import { execSync } from 'child_process';

beforeAll(async () => {
  execSync('npx prisma migrate reset --force');
});

afterEach(async () => {
  await prisma.$executeRaw('TRUNCATE TABLE Users, Roles, Documents, Folders, ShareLinks, AuditLogs, Comments, Tags, Metadata CASCADE;');
});

afterAll(async () => {
  await prisma.$disconnect();
});