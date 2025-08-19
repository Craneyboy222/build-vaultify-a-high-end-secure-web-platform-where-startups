/* Common types */

/**
 * Metadata structure for documents
 */
export interface Metadata {
  id: string;
  documentId: string;
  tags: string[];
  description?: string;
}

/**
 * JWT payload structure
 */
export interface JwtPayload {
  userId: string;
  roles: string[];
  iat: number;
  exp: number;
}
