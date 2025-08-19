export interface User {
  id: string;
  email: string;
  password: string;
  roles: Role[];
}

export interface Role {
  id: string;
  name: string;
}

export interface Document {
  id: string;
  name: string;
  content: string;
  ownerId: string;
}

export interface Folder {
  id: string;
  name: string;
  ownerId: string;
}

export interface ShareLink {
  id: string;
  documentId: string;
  expiresAt: Date;
}

export interface AuditLog {
  id: string;
  documentId: string;
  action: string;
  performedBy: string;
  timestamp: Date;
}

export interface Comment {
  id: string;
  documentId: string;
  content: string;
  authorId: string;
}

export interface Tag {
  id: string;
  name: string;
}

export interface Metadata {
  id: string;
  documentId: string;
  data: Record<string, any>;
}