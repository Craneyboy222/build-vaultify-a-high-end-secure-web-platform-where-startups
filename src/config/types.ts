export interface User {
  id: string;
  email: string;
  role: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Document {
  id: string;
  title: string;
  ownerId: string;
  folderId: string;
  sharedLinks: ShareLink[];
  auditLogs: AuditLog[];
  metadata: Metadata;
  createdAt: Date;
  updatedAt: Date;
}

export interface ShareLink {
  id: string;
  documentId: string;
  expiresAt: Date;
  createdAt: Date;
}

// Additional types for Folders, AuditLogs, Comments, Tags, and Metadata can be defined similarly.
