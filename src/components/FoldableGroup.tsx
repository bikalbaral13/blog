import { useState, type ReactNode } from 'react';

export function FoldableGroup({
  title,
  count,
  blurb,
  defaultOpen = false,
  children,
}: {
  title: string;
  count: number;
  blurb?: string;
  defaultOpen?: boolean;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <section
      className={`bg-surface border rounded-xl overflow-hidden transition-colors ${
        open ? 'border-accent/60' : 'border-border hover:border-accent/40'
      }`}
    >
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
        className="w-full flex items-center gap-3 px-[1.1rem] py-[.9rem] bg-transparent border-0 cursor-pointer text-text text-left font-inherit"
      >
        <span className="text-md font-semibold flex-1">{title}</span>
        <span className="text-xs text-muted font-mono tabular-nums">
          {count}
        </span>
        <span
          className={`text-muted transition-transform ${open ? 'rotate-180 text-accent' : ''}`}
          aria-hidden
        >
          ▾
        </span>
      </button>
      {blurb && (
        <p
          className={`m-0 px-[1.1rem] text-muted text-[.88rem] overflow-hidden transition-all ${
            open ? 'max-h-[200px] pb-2' : 'max-h-0'
          }`}
        >
          {blurb}
        </p>
      )}
      <div
        className={`overflow-hidden transition-all ${
          open ? 'max-h-[6000px] px-[1.1rem] pt-1 pb-[1.1rem]' : 'max-h-0 px-[1.1rem]'
        }`}
      >
        {children}
      </div>
    </section>
  );
}
