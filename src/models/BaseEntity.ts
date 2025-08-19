import { Prisma } from '@prisma/client';

const BaseEntity = Prisma.define('BaseEntity', {
  id: { type: 'string', id: true, default: { uuid: true } },
  createdAt: { type: 'Date', default: { now: true } },
  updatedAt: { type: 'Date', default: { now: true }, onUpdate: 'now' }
});

export default BaseEntity;