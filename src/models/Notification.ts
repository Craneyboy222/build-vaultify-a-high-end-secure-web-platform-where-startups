import { Prisma } from '@prisma/client';

const Notification = Prisma.define('Notification', {
  id: { type: 'string', id: true, default: { uuid: true } },
  userId: { type: 'string', nullable: false },
  message: { type: 'string', nullable: false },
  read: { type: 'boolean', default: false },
  createdAt: { type: 'Date', default: { now: true } },
  // Relationships
  user: { relation: 'one', model: 'User' }
});

export default Notification;