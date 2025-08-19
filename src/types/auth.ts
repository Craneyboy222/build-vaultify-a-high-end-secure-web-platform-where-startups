/* Authentication types */

/**
 * OAuth provider types
 */
export enum OAuthProvider {
  GOOGLE = 'google',
  MICROSOFT = 'microsoft'
}

/**
 * Authentication data structure
 */
export interface AuthData {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

/**
 * User credentials for email signup/login
 */
export interface EmailCredentials {
  email: string;
  password: string;
}
