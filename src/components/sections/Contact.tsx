// src/components/sections/Contact.tsx
export default function Contact() {
  return (
    <section id="contact" className="max-w-xl mx-auto py-16 text-center">
      <h2 className="text-3xl font-bold mb-8">Contact</h2>
      <form className="glass p-8 rounded-xl flex flex-col gap-4 items-center">
        <input aria-label="Name" type="text" placeholder="Name" className="w-full p-2 rounded border border-[var(--border)] bg-[var(--bg-surface)]" />
        <input aria-label="Email" type="email" placeholder="Email" className="w-full p-2 rounded border border-[var(--border)] bg-[var(--bg-surface)]" />
        <textarea aria-label="Message" placeholder="Message" className="w-full p-2 rounded border border-[var(--border)] bg-[var(--bg-surface)]" />
        <button type="submit" className="bg-[var(--accent)] text-black px-6 py-2 rounded font-semibold">Send</button>
      </form>
      <div className="flex gap-4 justify-center mt-6">
        <a href="mailto:manish74404@gmail.com" aria-label="Email">Email</a>
        <a href="https://linkedin.com/in/manish74404" aria-label="LinkedIn">LinkedIn</a>
        <a href="https://github.com/manish74404" aria-label="GitHub">GitHub</a>
      </div>
    </section>
  );
}
