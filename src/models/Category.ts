import { Prisma } from '@prisma/client';

const Category = Prisma.define('Category', {
  id: { type: 'string', id: true, default: { uuid: true } },
  name: { type: 'string', nullable: false },
  createdAt: { type: 'Date', default: { now: true } },
  updatedAt: { type: 'Date', default: { now: true }, onUpdate: 'now' },
  // Relationships
  products: { relation: 'many', model: 'Product' }
});

export default Category;