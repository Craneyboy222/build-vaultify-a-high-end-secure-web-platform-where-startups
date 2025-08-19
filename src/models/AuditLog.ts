import { Prisma } from '@prisma/client';

const AuditLog = Prisma.define('AuditLog', {
  id: { type: 'string', id: true, default: { uuid: true } },
  userId: { type: 'string', nullable: true },
  documentId: { type: 'string', nullable: true },
  action: { type: 'string', nullable: false },
  timestamp: { type: 'Date', default: { now: true } },
  // Relationships
  user: { relation: 'one', model: 'User' },
  document: { relation: 'one', model: 'Document' }
});

export default AuditLog;