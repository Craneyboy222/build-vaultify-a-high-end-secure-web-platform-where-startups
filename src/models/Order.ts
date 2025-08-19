import { Prisma } from '@prisma/client';

const Order = Prisma.define('Order', {
  id: { type: 'string', id: true, default: { uuid: true } },
  userId: { type: 'string', nullable: false },
  status: { type: 'string', enum: ['Pending', 'Completed', 'Cancelled'], nullable: false },
  totalAmount: { type: 'decimal', nullable: false },
  createdAt: { type: 'Date', default: { now: true } },
  updatedAt: { type: 'Date', default: { now: true }, onUpdate: 'now' },
  // Relationships
  user: { relation: 'one', model: 'User' },
  products: { relation: 'many', model: 'Product', through: 'OrderProduct' }
});

export default Order;