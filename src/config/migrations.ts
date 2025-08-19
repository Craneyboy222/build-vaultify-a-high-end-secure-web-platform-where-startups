import { exec } from 'child_process';

export const runMigrations = () => {
  exec('npx prisma migrate deploy', (error, stdout, stderr) => {
    if (error) {
      console.error(`Migration error: ${error.message}`);
      return;
    }
    if (stderr) {
      console.error(`Migration error: ${stderr}`);
      return;
    }
    console.log(`Migration result: ${stdout}`);
  });
};