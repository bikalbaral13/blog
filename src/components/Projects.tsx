import type { ProjectGroup, AlgorithmGroup } from '../types';
import { Section } from './Section';
import { FoldableGroup } from './FoldableGroup';

const ALGO_HOST_GROUP = 'Computational Geometry & Engineering Algorithms';

export function Projects({
  groups,
  algorithms,
}: {
  groups: ProjectGroup[];
  algorithms?: AlgorithmGroup[];
}) {
  return (
    <Section id="projects" title="Projects">
      <div className="grid gap-4">
        {groups.map((g, i) => {
          const algoCount =
            g.group === ALGO_HOST_GROUP && algorithms
              ? algorithms.reduce((n, a) => n + a.items.length, 0)
              : 0;
          const count = g.projects.length + algoCount;

          return (
            <FoldableGroup
              key={g.group}
              title={g.group}
              count={count}
              blurb={g.blurb}
              defaultOpen={i === 0}
            >
              <div
                className={
                  g.projects.length === 1
                    ? ''
                    : 'grid gap-5 sm:grid-cols-2 lg:grid-cols-3'
                }
              >
                {g.projects.map(p => (
                  <article
                    key={p.title}
                    className={
                      g.projects.length === 1
                        ? 'p-0'
                        : 'bg-surface border border-border rounded-xl p-5 hover:-translate-y-[3px] hover:border-accent transition-all'
                    }
                  >
                    {g.projects.length > 1 && (
                      <h3 className="m-0 mb-2 text-[1.1rem] font-semibold">{p.title}</h3>
                    )}
                    {p.bullets && p.bullets.length > 0 ? (
                      <ul className="m-0 mb-[.9rem] pl-4 text-muted text-[.92rem] list-disc grid gap-[.25rem]">
                        {p.bullets.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="m-0 mb-[.9rem] text-muted text-[.92rem]">{p.summary}</p>
                    )}
                    <div className="flex flex-wrap gap-[.35rem]">
                      {p.tags.map(t => (
                        <span
                          key={t}
                          className="text-[.72rem] px-[.55rem] py-[.2rem] rounded-full bg-surface-2 text-accent border border-border"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    {p.links && p.links.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-3">
                        {p.links.map(l => (
                          <a
                            key={l.url}
                            href={l.url}
                            target="_blank"
                            rel="noopener"
                            className="text-[.78rem] px-[.6rem] py-[.2rem] rounded-md border border-accent text-accent hover:bg-accent hover:text-white transition-colors no-underline"
                          >
                            {l.label} ↗
                          </a>
                        ))}
                      </div>
                    )}
                    {p.media && p.media.length > 0 && (
                      <div className="mt-4 grid gap-4">
                        {p.media.map(m =>
                          m.type === 'video' ? (
                            <figure key={m.src} className="m-0">
                              <video
                                src={m.src}
                                poster={m.poster}
                                controls
                                playsInline
                                preload="metadata"
                                className="w-full rounded-lg border border-border bg-black"
                              />
                              {m.caption && (
                                <figcaption className="text-muted text-[.82rem] mt-2">
                                  {m.caption}
                                </figcaption>
                              )}
                            </figure>
                          ) : (
                            <figure key={m.src} className="m-0">
                              <img
                                src={m.src}
                                alt={m.caption || ''}
                                loading="lazy"
                                className="w-full rounded-lg border border-border"
                              />
                              {m.caption && (
                                <figcaption className="text-muted text-[.82rem] mt-2">
                                  {m.caption}
                                </figcaption>
                              )}
                            </figure>
                          )
                        )}
                      </div>
                    )}
                  </article>
                ))}
              </div>

              {g.group === ALGO_HOST_GROUP && algorithms && (
                <div className="mt-6">
                  <h4 className="text-[.85rem] font-semibold text-muted uppercase tracking-wider mb-3">
                    Algorithm Catalogue
                  </h4>
                  <div className="grid gap-3">
                    {algorithms.map(ag => (
                      <FoldableGroup
                        key={ag.group}
                        title={ag.group}
                        count={ag.items.length}
                        blurb={ag.blurb}
                      >
                        <ul className="list-none m-0 p-0 grid gap-[.55rem]">
                          {ag.items.map(it => (
                            <li
                              key={it.name}
                              className="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-1 sm:gap-4 px-3 py-[.55rem] bg-surface-2 border border-border rounded-lg text-[.9rem] items-baseline"
                            >
                              <span className="font-semibold text-accent-2 font-mono text-[.85rem]">
                                {it.name}
                              </span>
                              <span className="text-muted">{it.summary}</span>
                            </li>
                          ))}
                        </ul>
                      </FoldableGroup>
                    ))}
                  </div>
                </div>
              )}
            </FoldableGroup>
          );
        })}
      </div>
    </Section>
  );
}
