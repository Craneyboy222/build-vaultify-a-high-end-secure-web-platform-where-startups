export const BACKUP_CONFIG = {
  schedule: '0 3 * * *', // Daily backups at 3 AM
  retentionPeriod: 30, // Retain backups for 30 days
  storageBucket: process.env.BACKUP_STORAGE_BUCKET || 'enterprise-app-backups',
  encryptionKey: process.env.BACKUP_ENCRYPTION_KEY,
  notificationEmail: 'admin@enterpriseapp.com'
};

export function getBackupConfig() {
  if (!BACKUP_CONFIG.encryptionKey) {
    throw new Error('Backup encryption key is not set.');
  }
  return BACKUP_CONFIG;
}
