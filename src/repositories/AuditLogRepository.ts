import { PrismaClient, AuditLog } from '@prisma/client';

class AuditLogRepository {
  private prisma: PrismaClient;

  constructor(prisma: PrismaClient) {
    this.prisma = prisma;
  }

  async findById(auditLogId: string): Promise<AuditLog | null> {
    try {
      return await this.prisma.auditLog.findUnique({
        where: { id: auditLogId }
      });
    } catch (error) {
      console.error('Error finding audit log by ID:', error);
      throw new Error('Could not fetch audit log');
    }
  }

  async createAuditLog(data: { userId: string; action: string; details: string; }): Promise<AuditLog> {
    try {
      return await this.prisma.auditLog.create({
        data
      });
    } catch (error) {
      console.error('Error creating audit log:', error);
      throw new Error('Could not create audit log');
    }
  }

  async listAuditLogs(limit: number, offset: number): Promise<AuditLog[]> {
    try {
      return await this.prisma.auditLog.findMany({
        take: limit,
        skip: offset,
        orderBy: {
          createdAt: 'desc'
        }
      });
    } catch (error) {
      console.error('Error listing audit logs:', error);
      throw new Error('Could not list audit logs');
    }
  }
}

export default AuditLogRepository;