import type { AlgorithmGroup } from '../types';
import { Section } from './Section';
import { FoldableGroup } from './FoldableGroup';

export function Algorithms({ groups }: { groups: AlgorithmGroup[] }) {
  return (
    <Section
      id="algorithms"
      title="Algorithms I've Built & Shipped"
      subtitle="Computational-geometry, layout, partitioning, and regulation-driven algorithms I've designed and implemented — grouped by the area of the pipeline they serve."
    >
      <div className="grid gap-4">
        {groups.map((g, i) => (
          <FoldableGroup
            key={g.group}
            title={g.group}
            count={g.items.length}
            blurb={g.blurb}
            defaultOpen={i === 0}
          >
            <ul className="list-none m-0 p-0 grid gap-[.55rem]">
              {g.items.map(it => (
                <li
                  key={it.name}
                  className="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-1 sm:gap-4 px-3 py-[.55rem] bg-surface-2 border border-border rounded-lg text-[.9rem] items-baseline"
                >
                  <span className="font-semibold text-accent-2 font-mono text-[.85rem]">{it.name}</span>
                  <span className="text-muted">{it.summary}</span>
                </li>
              ))}
            </ul>
          </FoldableGroup>
        ))}
      </div>
    </Section>
  );
}
