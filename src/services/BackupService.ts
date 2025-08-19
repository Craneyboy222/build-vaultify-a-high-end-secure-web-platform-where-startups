import { exec } from 'child_process';

class BackupService {
  public async backupDatabase() {
    try {
      const command = 'pg_dump -U myuser -h localhost mydatabase > backup.sql';
      exec(command, (error, stdout, stderr) => {
        if (error) {
          console.error('Backup error:', error);
          throw new Error('Backup failed');
        }
        console.log('Backup output:', stdout);
        console.error('Backup stderr:', stderr);
      });
    } catch (error) {
      console.error('Backup execution error:', error);
      throw new Error('Backup execution failed');
    }
  }
}

export default new BackupService();