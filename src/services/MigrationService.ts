import { exec } from 'child_process';

class MigrationService {
  public async migrate() {
    try {
      exec('npx prisma migrate deploy', (error, stdout, stderr) => {
        if (error) {
          console.error('Migration error:', error);
          throw new Error('Migration failed');
        }
        console.log('Migration output:', stdout);
        console.error('Migration stderr:', stderr);
      });
    } catch (error) {
      console.error('Migration execution error:', error);
      throw new Error('Migration execution failed');
    }
  }
}

export default new MigrationService();