/* Constants */

export const ROLE_OWNER = 'Owner';
export const ROLE_EDITOR = 'Editor';
export const ROLE_VIEWER = 'Viewer';
export const ROLE_AUDITOR = 'Auditor';

export const JWT_SECRET = process.env.JWT_SECRET || 'default_secret';
export const JWT_EXPIRATION = '1h';

export const GOOGLE_OAUTH_CLIENT_ID = process.env.GOOGLE_OAUTH_CLIENT_ID || '';
export const MICROSOFT_OAUTH_CLIENT_ID = process.env.MICROSOFT_OAUTH_CLIENT_ID || '';