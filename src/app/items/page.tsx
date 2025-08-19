import Link from "next/link";
async function fetchItems() {
  const res = await fetch("/api/items", { cache: "no-store" });
  return res.ok ? res.json() : [];
}
export default async function ItemsPage() {
  const items = await fetchItems();
  return (
    <main className="max-w-3xl mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-bold">Build “Vaultify,” a high-end, secure web platform where startups and creators can upload, organize, and share sensitive documents (pitch decks, legal files, cap tables) with encrypted access controls, detailed audit logs, and viewer analytics. Users should be able to sign up with email or OAuth (Google&#x2F;Microsoft), assign roles (Owner, Editor, Viewer, Auditor), and securely manage files in folders with support for expiring share links, watermarking, password protection, and real-time logging. The app must include commenting, tagging, and metadata editing, plus a dashboard showing file view metrics, user activity, and alerts. Architect with Next.js + Tailwind (frontend), Node&#x2F;Express + Prisma + PostgreSQL (backend), and AWS&#x2F;GCP for storage; implement full RBAC, CSP, JWT, secure file links, OpenTelemetry monitoring, and GitHub Actions CI&#x2F;CD. Include unit, integration, and E2E tests; infrastructure via Terraform; and compliance scaffolds (GDPR, privacy policy, data deletion). The codebase must be enterprise-grade, secure, scalable, and demo-ready.: Items</h1>
      <Link className="text-blue-600 underline" href="/items/new">Create New</Link>
      <ul className="divide-y">
        {Array.isArray(items) && items.map((it: any) => (
          <li key={it.id} className="py-3">
            <div className="font-medium">{it.title}</div>
            {it.description && (<p className="text-sm text-gray-600">{it.description}</p>)}
          </li>
        ))}
      </ul>
    </main>
  );
}
