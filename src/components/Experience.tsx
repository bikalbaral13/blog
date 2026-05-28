import type { ExperienceItem, EducationItem, Achievement } from '../types';
import { Section } from './Section';
import { Timeline, type TimelineEntry } from './Timeline';

export function Experience({
  experience,
  education,
  achievements,
}: {
  experience: ExperienceItem[];
  education: EducationItem[];
  achievements?: Achievement[];
}) {
  const expEntries: TimelineEntry[] = experience.map(e => ({
    period: e.period,
    title: e.role,
    org: e.org,
    body: (
      <ul className="mt-2 pl-5 text-muted">
        {e.details.map((d, i) => (
          <li key={i} className="text-[.9rem] my-[.15rem]">{d}</li>
        ))}
      </ul>
    ),
  }));

  const eduEntries: TimelineEntry[] = education.map(e => ({
    period: e.period,
    title: e.degree,
    org: e.school,
    body: <p className="text-muted m-0">{e.score}</p>,
  }));

  return (
    <Section id="experience" title="Experience">
      <Timeline entries={expEntries} />
      <h2 className="text-[1.6rem] mt-12 mb-6 tracking-tight font-semibold">Education</h2>
      <Timeline entries={eduEntries} />
      {achievements && achievements.length > 0 && (
        <>
          <h2 className="text-[1.6rem] mt-12 mb-2 tracking-tight font-semibold">
            School Achievements
          </h2>
          <p className="text-muted mb-6 max-w-[60ch]">
            Highlights from school-era competitions in chess, quiz, spelling, writing, and sports.
          </p>
          <ul className="grid gap-3 sm:grid-cols-2 list-none m-0 p-0">
            {achievements.map((a, i) => (
              <li
                key={i}
                className="bg-surface border border-border rounded-xl p-4 hover:border-accent/50 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <span className="text-accent-2 text-lg leading-none mt-[.15rem]" aria-hidden>
                    ★
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="m-0 font-semibold text-[.95rem] leading-snug">{a.title}</p>
                    <p className="m-0 mt-1 text-muted text-[.85rem]">{a.context}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </Section>
  );
}
