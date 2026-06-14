// src/components/sections/Blog.tsx
export default function Blog() {
  return (
    <section id="blog" className="max-w-3xl mx-auto py-16 text-center">
      <h2 className="text-3xl font-bold mb-8">Blog</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1,2,3].map((i) => (
          <div key={i} className="bg-[var(--bg-card)] rounded-xl p-6 border border-[var(--border)] shadow-lg">
            <h3 className="font-semibold mb-2">Blog Post {i}</h3>
            <p className="text-[var(--text-2)]">CMS-ready. Connect Hashnode or Dev.to later.</p>
          </div>
        ))}
      </div>
    </section>
  );
}
