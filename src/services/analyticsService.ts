import { PrismaClient } from '@prisma/client';
import { openTelemetry } from 'opentelemetry';

const prisma = new PrismaClient();
const tracer = openTelemetry.trace.getTracer('analytics');

export const analyticsService = {
  async logDocumentView(documentId: string, userId: string) {
    const span = tracer.startSpan('logDocumentView');
    try {
      const log = await prisma.auditLog.create({
        data: { documentId, userId, action: 'VIEW' }
      });
      span.end();
      return log;
    } catch (error) {
      span.recordException(error);
      span.end();
      console.error('Error logging document view:', error);
      throw new Error('Failed to log document view');
    }
  },

  async getUserActivity(userId: string) {
    try {
      const activity = await prisma.auditLog.findMany({
        where: { userId }
      });
      return activity;
    } catch (error) {
      console.error('Error fetching user activity:', error);
      throw new Error('Failed to fetch user activity');
    }
  }
};
