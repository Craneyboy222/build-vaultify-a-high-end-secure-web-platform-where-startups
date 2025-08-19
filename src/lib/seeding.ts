import { seedDatabase } from '../utils/seeding';

// Run seeding script
seedDatabase().catch((error) => {
  console.error('Error during seeding:', error);
  process.exit(1);
});