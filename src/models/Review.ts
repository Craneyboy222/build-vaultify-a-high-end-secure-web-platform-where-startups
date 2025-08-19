import { Prisma } from '@prisma/client';

const Review = Prisma.define('Review', {
  id: { type: 'string', id: true, default: { uuid: true } },
  userId: { type: 'string', nullable: false },
  productId: { type: 'string', nullable: false },
  rating: { type: 'integer', nullable: false },
  comment: { type: 'string', nullable: true },
  createdAt: { type: 'Date', default: { now: true } },
  updatedAt: { type: 'Date', default: { now: true }, onUpdate: 'now' },
  // Relationships
  user: { relation: 'one', model: 'User' },
  product: { relation: 'one', model: 'Product' }
});

export default Review;