import { useState, type ReactNode } from 'react';

export interface TimelineEntry {
  period: string;
  title: string;
  org: string;
  body: ReactNode;
}

export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className="list-none m-0 pl-7 relative">
      <span
        className="absolute left-[.55rem] top-2 bottom-2 w-[2px] rounded-sm opacity-60 gradient-spine"
        aria-hidden
      />
      {entries.map((e, i) => (
        <TimelineItem key={i} entry={e} defaultOpen={i === 0} />
      ))}
    </ol>
  );
}

function TimelineItem({ entry, defaultOpen }: { entry: TimelineEntry; defaultOpen: boolean }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <li className="relative mb-3.5">
      <span
        className={`absolute -left-[1.4rem] top-[1.1rem] w-[14px] h-[14px] rounded-full border-[3px] transition-all ${
          open ? 'bg-accent scale-[1.15] border-accent' : 'bg-bg border-accent'
        }`}
        style={{ boxShadow: '0 0 0 3px var(--color-bg)' }}
        aria-hidden
      />
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
        className={`w-full grid grid-cols-[130px_1fr_auto] max-md:grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-3 text-left bg-surface border rounded-xl px-4 py-[.8rem] cursor-pointer text-text transition-all ${
          open ? 'border-accent rounded-b-none' : 'border-border hover:border-accent hover:bg-surface-2'
        }`}
      >
        <span className="text-muted text-[.8rem] font-mono tracking-wide max-md:col-span-1">{entry.period}</span>
        <span className="font-semibold text-[1rem] max-md:col-start-1">{entry.title}</span>
        <span className="text-accent text-[.88rem] col-start-2 max-md:col-start-1">{entry.org}</span>
        <span
          className={`text-muted text-[.9rem] transition-transform row-span-2 col-start-3 max-md:col-start-2 max-md:row-span-3 self-center ${
            open ? 'rotate-180 text-accent' : ''
          }`}
          aria-hidden
        >
          ▾
        </span>
      </button>
      <div
        className={`overflow-hidden bg-surface border border-accent border-t-0 rounded-b-xl transition-all ${
          open ? 'max-h-[600px] px-4 pt-1 pb-[.9rem]' : 'max-h-0 px-4'
        }`}
      >
        {entry.body}
      </div>
    </li>
  );
}
