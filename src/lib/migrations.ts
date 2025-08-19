import { exec } from 'child_process';

export const runMigrations = () => {
  exec('npx prisma migrate deploy', (error, stdout, stderr) => {
    if (error) {
      console.error('Migration error:', error);
      throw new Error('Migration failed');
    }
    console.log('Migration output:', stdout);
    console.error('Migration stderr:', stderr);
  });
};