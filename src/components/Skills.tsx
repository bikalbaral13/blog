import type { SkillGroup } from '../types';
import { Section } from './Section';

export function Skills({ skills }: { skills: SkillGroup[] }) {
  return (
    <Section id="skills" title="Skills">
      <div className="grid gap-5">
        {skills.map(g => (
          <div key={g.group}>
            <h3 className="m-0 mb-2 text-[.95rem] text-muted uppercase tracking-wider">{g.group}</h3>
            <div className="flex flex-wrap gap-[.4rem]">
              {g.items.map(item => (
                <span
                  key={item}
                  className="px-3 py-[.35rem] rounded-md bg-surface border border-border text-[.85rem]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
