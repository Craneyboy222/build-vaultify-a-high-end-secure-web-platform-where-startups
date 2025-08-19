import { AuditLog } from '../types/security';
import { saveAuditLog } from '../utils/database';

export const logSecurityEvent = async (event: AuditLog) => {
  await saveAuditLog(event);
};