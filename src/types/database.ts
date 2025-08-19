/* Database types */

/**
 * Document data structure
 */
export interface Document {
  id: string;
  title: string;
  contentUrl: string;
  folderId: string;
  metadataId: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Folder data structure
 */
export interface Folder {
  id: string;
  name: string;
  parentId?: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Comment data structure
 */
export interface Comment {
  id: string;
  documentId: string;
  userId: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}
