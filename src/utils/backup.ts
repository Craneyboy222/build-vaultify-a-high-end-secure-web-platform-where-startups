import { exec } from 'child_process';

// Utility to back up database
export const backupDatabase = (backupPath: string) => {
  const command = `pg_dump -U postgres -F c -b -v -f ${backupPath}`;
  exec(command, (error, stdout, stderr) => {
    if (error) {
      console.error('Backup error:', error);
      throw new Error('Failed to backup database');
    }
    console.log('Backup output:', stdout);
    if (stderr) console.error('Backup stderr:', stderr);
  });
};

// Utility to restore database
export const restoreDatabase = (backupPath: string) => {
  const command = `pg_restore -U postgres -d mydatabase -v ${backupPath}`;
  exec(command, (error, stdout, stderr) => {
    if (error) {
      console.error('Restore error:', error);
      throw new Error('Failed to restore database');
    }
    console.log('Restore output:', stdout);
    if (stderr) console.error('Restore stderr:', stderr);
  });
};