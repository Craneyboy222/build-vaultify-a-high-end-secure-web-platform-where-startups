ALTER TABLE Users ADD CONSTRAINT chk_email_format CHECK (email ~* '^.+@.+\..+$');
ALTER TABLE Documents ADD CONSTRAINT chk_document_title CHECK (title <> '');
ALTER TABLE Metadata ADD CONSTRAINT chk_metadata_key CHECK (key <> '');