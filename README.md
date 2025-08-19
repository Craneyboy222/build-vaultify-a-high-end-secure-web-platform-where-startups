# Enterprise Document Management System

This project is a secure and compliant document management system designed for enterprises. It provides features such as secure document upload, RBAC, audit logs, OAuth authentication, and more.

## Features

- Secure document upload and organization
- Encrypted access controls with RBAC
- Detailed audit logs and viewer analytics
- Email and OAuth (Google/Microsoft) sign-up
- Role assignment (Owner, Editor, Viewer, Auditor)
- Folder management with expiring share links
- Watermarking and password protection for files
- Real-time logging and alerts
- Commenting, tagging, and metadata editing
- Dashboard with file view metrics and user activity
- Secure file links with JWT
- Compliance with GDPR and privacy policies
- Data deletion capabilities
- Monitoring with OpenTelemetry
- CI/CD with GitHub Actions

## Tech Stack

- **Frontend**: Next.js, Tailwind CSS
- **Backend**: Node.js, Express, Prisma, PostgreSQL
- **Storage**: AWS S3 or GCP Cloud Storage
- **Authentication**: OAuth (Google/Microsoft), JWT
- **CI/CD**: GitHub Actions
- **Monitoring**: OpenTelemetry
- **Infrastructure**: Terraform

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Set up environment variables (see `.env.example`)
4. Run the development server: `npm run dev`

## License

This project is licensed under the MIT License.