export const EVENT_CONFIG = {
  logging: {
    level: process.env.LOG_LEVEL || 'info',
    maxFileSize: 10485760, // 10 MB
    maxFiles: 5,
  },
  alerts: {
    email: 'alerts@enterpriseapp.com',
    sms: process.env.ALERT_SMS_NUMBER,
  }
};

export function getEventConfig() {
  if (!EVENT_CONFIG.alerts.sms) {
    throw new Error('SMS alert number is not configured.');
  }
  return EVENT_CONFIG;
}
