/* User types */

/**
 * User role types
 */
export enum UserRole {
  OWNER = 'Owner',
  EDITOR = 'Editor',
  VIEWER = 'Viewer',
  AUDITOR = 'Auditor'
}

/**
 * User information
 */
export interface User {
  id: string;
  email: string;
  name: string;
  roles: UserRole[];
  createdAt: Date;
  updatedAt: Date;
}
