import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient({
  log: ['query', 'info', 'warn', 'error'],
  datasources: {
    db: {
      url: process.env.DATABASE_URL
    }
  },
  pool: {
    min: 5,
    max: 20
  }
});

export const optimizeQueries = async () => {
  await prisma.$executeRaw`CREATE INDEX IF NOT EXISTS idx_users_roles ON Users_Roles(userId, roleId);`;
  await prisma.$executeRaw`CREATE INDEX IF NOT EXISTS idx_documents_folders ON Documents(folderId);`;
  await prisma.$executeRaw`CREATE INDEX IF NOT EXISTS idx_auditlogs_documents ON AuditLogs(documentId);`;
};

export default prisma;