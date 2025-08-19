# API Endpoints Documentation

## Authentication

### POST /auth/signup
- **Description**: Register a new user.
- **Request Body**: 
  - `email` (string): User's email address.
  - `password` (string): User's password.
- **Responses**:
  - `201`: User created successfully.
  - `400`: Invalid input parameters.

### POST /auth/login
- **Description**: Authenticate an existing user.
- **Request Body**:
  - `email` (string): User's email address.
  - `password` (string): User's password.
- **Responses**:
  - `200`: Login successful.
  - `401`: Invalid credentials.

## Document Management

### GET /documents
- **Description**: Retrieve all documents accessible by the user.
- **Responses**:
  - `200`: A list of documents.
  - `401`: Unauthorized access.

### POST /documents
- **Description**: Upload a new document.
- **Request Body**:
  - `file` (binary): File to be uploaded.
- **Responses**:
  - `201`: Document uploaded successfully.
  - `400`: Invalid file format.

### GET /documents/:id
- **Description**: Retrieve a specific document by ID.
- **Responses**:
  - `200`: Document details.
  - `404`: Document not found.

### PUT /documents/:id
- **Description**: Update details of a specific document.
- **Responses**:
  - `200`: Document updated successfully.
  - `404`: Document not found.

### DELETE /documents/:id
- **Description**: Delete a specific document.
- **Responses**:
  - `204`: Document deleted successfully.
  - `404`: Document not found.

## Folder Management

### GET /folders
- **Description**: Retrieve all folders accessible by the user.
- **Responses**:
  - `200`: A list of folders.
  - `401`: Unauthorized access.

### POST /folders
- **Description**: Create a new folder.
- **Request Body**:
  - `name` (string): Name of the folder.
- **Responses**:
  - `201`: Folder created successfully.
  - `400`: Invalid input parameters.

### GET /folders/:id
- **Description**: Retrieve a specific folder by ID.
- **Responses**:
  - `200`: Folder details.
  - `404`: Folder not found.

### PUT /folders/:id
- **Description**: Update details of a specific folder.
- **Responses**:
  - `200`: Folder updated successfully.
  - `404`: Folder not found.

### DELETE /folders/:id
- **Description**: Delete a specific folder.
- **Responses**:
  - `204`: Folder deleted successfully.
  - `404`: Folder not found.
