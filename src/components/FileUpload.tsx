import React, { useRef } from 'react';

type FileUploadProps = {
  onUpload: (files: FileList) => void;
  accept?: string;
  multiple?: boolean;
  className?: string;
};

const FileUploadComponent: React.FC<FileUploadProps> = ({ onUpload, accept, multiple = false, className }) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      onUpload(event.target.files);
    }
  };

  return (
    <div className={className} aria-label="file upload">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept={accept}
        multiple={multiple}
        hidden
      />
      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        className="btn"
        aria-label="upload files"
      >
        Upload Files
      </button>
    </div>
  );
};

export default FileUploadComponent;
