CREATE INDEX idx_users_email ON Users(email);
CREATE INDEX idx_documents_user_id ON Documents(user_id);
CREATE INDEX idx_sharelinks_document_id ON ShareLinks(document_id);
CREATE INDEX idx_auditlogs_document_id ON AuditLogs(document_id);
CREATE INDEX idx_comments_document_id ON Comments(document_id);
CREATE INDEX idx_userr_roles_user_id ON UserRoles(user_id);
CREATE INDEX idx_documenttags_document_id ON DocumentTags(document_id);