// src/components/sections/SystemDesign.tsx
export default function SystemDesign() {
  return (
    <section id="system-design" className="max-w-3xl mx-auto py-16">
      <h2 className="text-3xl font-bold mb-8 text-center">Engineering Decisions</h2>
      <div className="bg-[var(--bg-card)] rounded-xl p-6 border border-[var(--border)] shadow-lg">
        <div className="flex gap-2 mb-4">
          <span className="px-3 py-1 rounded bg-[var(--bg-surface)]">Vonage</span>
          <span className="px-3 py-1 rounded bg-[var(--bg-surface)]">Panasonic</span>
          <span className="px-3 py-1 rounded bg-[var(--bg-surface)]">Pegasus</span>
          <span className="px-3 py-1 rounded bg-[var(--bg-surface)]">BARC</span>
        </div>
        <div className="font-mono text-sm text-[var(--text-2)]">
          Auth: Firebase FireAuth + JWT refresh rotation<br />
          Queue: BullMQ + Redis for async notification jobs<br />
          CDN: Cloudflare Workers for edge caching<br />
          Observability: Structured logs + health checks<br />
          CI/CD: GitHub Actions → Docker → GCP Cloud Run<br />
          SDK: Modular JS SDK for Boeing 787 IFE units<br />
          Offline-first: Service Worker + IndexedDB
        </div>
      </div>
    </section>
  );
}
