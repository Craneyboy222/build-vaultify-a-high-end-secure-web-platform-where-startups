import { schedule } from 'node-cron';
import { exec } from 'child_process';

export const backupService = {
  scheduleBackup(cronTime: string, command: string) {
    try {
      schedule(cronTime, () => {
        exec(command, (error, stdout, stderr) => {
          if (error) {
            console.error('Backup error:', error);
            return;
          }
          console.log('Backup stdout:', stdout);
          console.error('Backup stderr:', stderr);
        });
      });
    } catch (error) {
      console.error('Error scheduling backup:', error);
      throw new Error('Failed to schedule backup');
    }
  }
};
