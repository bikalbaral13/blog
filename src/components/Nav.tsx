import { useEffect, useState } from 'react';

const linkClass = 'text-muted hover:text-text text-sm font-medium no-underline transition-colors';

export function Nav() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    return (localStorage.getItem('theme') as 'dark' | 'light') || 'dark';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <header className="sticky top-0 z-10 flex items-center justify-between px-8 py-[.9rem] bg-[color-mix(in_srgb,var(--color-bg)_85%,transparent)] backdrop-blur-md border-b border-border">
      <a href="#home" className="font-bold text-md tracking-[.15em] text-text no-underline" style={{ fontFamily: 'var(--font-display)' }}>BB</a>
      <nav className="flex gap-5">
        <a href="#about" className={linkClass}>About</a>
        <a href="#projects" className={linkClass}>Projects</a>
        <a href="#skills" className={linkClass}>Skills</a>
        <a href="#experience" className={linkClass}>Experience</a>
        <a href="#blog" className={linkClass}>Blog</a>
        <a href="#contact" className={linkClass}>Contact</a>
      </nav>
      <button
        onClick={() => setTheme(t => (t === 'dark' ? 'light' : 'dark'))}
        className="bg-surface border border-border text-text rounded-full w-9 h-9 cursor-pointer hover:bg-surface-2 transition-colors"
        aria-label="Toggle theme"
      >
        ◐
      </button>
    </header>
  );
}
