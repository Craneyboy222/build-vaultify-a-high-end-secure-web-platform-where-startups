import { exec } from 'child_process';

// Utility to run database migrations
export const runMigrations = () => {
  exec('npx prisma migrate deploy', (error, stdout, stderr) => {
    if (error) {
      console.error('Migration error:', error);
      throw new Error('Failed to run migrations');
    }
    console.log('Migration output:', stdout);
    if (stderr) console.error('Migration stderr:', stderr);
  });
};

// Utility to reset database
export const resetDatabase = () => {
  exec('npx prisma migrate reset --force', (error, stdout, stderr) => {
    if (error) {
      console.error('Reset error:', error);
      throw new Error('Failed to reset database');
    }
    console.log('Reset output:', stdout);
    if (stderr) console.error('Reset stderr:', stderr);
  });
};