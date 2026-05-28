export function Footer({ name }: { name: string }) {
  return (
    <footer className="text-center px-4 py-8 text-muted text-[.85rem] border-t border-border mt-8">
      <p>
        © {new Date().getFullYear()} {name} — built with React, Vite, and Tailwind.
      </p>
    </footer>
  );
}
