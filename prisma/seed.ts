import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
(async () => {
  try {
    await prisma.item.create({ data: { title: "Getting started with Build “Vaultify,” a high-end, secure web platform where startups and creators can upload, organize, and share sensitive documents (pitch decks, legal files, cap tables) with encrypted access controls, detailed audit logs, and viewer analytics. Users should be able to sign up with email or OAuth (Google&#x2F;Microsoft), assign roles (Owner, Editor, Viewer, Auditor), and securely manage files in folders with support for expiring share links, watermarking, password protection, and real-time logging. The app must include commenting, tagging, and metadata editing, plus a dashboard showing file view metrics, user activity, and alerts. Architect with Next.js + Tailwind (frontend), Node&#x2F;Express + Prisma + PostgreSQL (backend), and AWS&#x2F;GCP for storage; implement full RBAC, CSP, JWT, secure file links, OpenTelemetry monitoring, and GitHub Actions CI&#x2F;CD. Include unit, integration, and E2E tests; infrastructure via Terraform; and compliance scaffolds (GDPR, privacy policy, data deletion). The codebase must be enterprise-grade, secure, scalable, and demo-ready.", description: "Your first record in the system." } });
  } finally {
    await prisma.$disconnect();
  }
})();
