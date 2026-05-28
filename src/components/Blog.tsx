import { useMemo, useState } from 'react';
import postsRaw from '../posts.json';
import litRaw from '../literature.json';
import { Section } from './Section';

type Source = 'wordpress' | 'writings';

interface Entry {
  id: string;
  source: Source;
  date: string;
  title: string;
  excerpt: string;
  contentHtml?: string;
  contentText?: string;
  link?: string;
}

interface WPPost {
  id: number;
  date: string;
  title: string;
  excerpt: string;
  content: string;
  link: string;
  slug: string;
}

interface LitDoc {
  id: string;
  title: string;
  filename: string;
  date: string;
  content: string;
}

const wpEntries: Entry[] = (postsRaw as WPPost[]).map(p => ({
  id: `wp-${p.id}`,
  source: 'wordpress',
  date: p.date,
  title: p.title,
  excerpt: p.excerpt,
  contentHtml: p.content,
  link: p.link,
}));

const litEntries: Entry[] = (litRaw as LitDoc[]).map(d => {
  const lines = d.content.split('\n').map(l => l.trim()).filter(Boolean);
  let body = d.content;
  if (lines.length > 0 && lines[0].toLowerCase().replace(/[^a-z0-9]/g, '') === d.title.toLowerCase().replace(/[^a-z0-9]/g, '')) {
    body = d.content.replace(lines[0], '').trim();
  }
  const excerpt = lines.slice(0, 3).join(' ').slice(0, 220);
  return {
    id: d.id,
    source: 'writings',
    date: d.date,
    title: d.title,
    excerpt,
    contentText: body,
  };
});

const allEntries: Entry[] = [...wpEntries, ...litEntries].sort((a, b) =>
  a.date < b.date ? 1 : -1
);

function decode(html: string) {
  return html
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#8230;/g, '…')
    .replace(/&#8216;/g, '‘')
    .replace(/&#8217;/g, '’')
    .replace(/&#8220;/g, '“')
    .replace(/&#8221;/g, '”')
    .replace(/&hellip;/g, '…')
    .replace(/<[^>]+>/g, '')
    .trim();
}

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

const DEVANAGARI_RE = /[ऀ-ॿ]/;
function isDevanagari(s: string) {
  return DEVANAGARI_RE.test(s);
}

function PostCard({ entry }: { entry: Entry }) {
  const [open, setOpen] = useState(false);
  const title = decode(entry.title);
  const excerpt = decode(entry.excerpt).slice(0, 200);
  const titleLang = isDevanagari(title) ? 'ne' : undefined;
  const bodyText = entry.contentText || decode(entry.contentHtml || '');
  const bodyLang = isDevanagari(bodyText) ? 'ne' : undefined;

  return (
    <article
      className={`bg-surface border rounded-xl overflow-hidden transition-colors ${
        open ? 'border-accent/60' : 'border-border hover:border-accent/40'
      }`}
    >
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
        className="w-full flex items-start gap-3 px-[1.1rem] py-[.9rem] bg-transparent border-0 cursor-pointer text-text text-left font-inherit"
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 lang={titleLang} className="m-0 text-md font-semibold leading-snug">{title}</h3>
            <span className="text-xs uppercase tracking-[.12em] text-muted font-medium">
              {entry.source === 'wordpress' ? 'Blog' : 'Essay'}
            </span>
          </div>
          {!open && excerpt && (
            <p className="m-0 mt-1 text-muted text-[.88rem] truncate">{excerpt}</p>
          )}
        </div>
        <span className="text-xs text-muted font-mono whitespace-nowrap">
          {formatDate(entry.date)}
        </span>
        <span
          className={`text-muted transition-transform ${open ? 'rotate-180 text-accent' : ''}`}
          aria-hidden
        >
          ▾
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all ${
          open ? 'max-h-[12000px] px-[1.1rem] pb-[1.1rem]' : 'max-h-0 px-[1.1rem]'
        }`}
      >
        {entry.contentHtml ? (
          <div
            lang={bodyLang}
            className="blog-content text-base leading-relaxed text-text/90"
            dangerouslySetInnerHTML={{ __html: entry.contentHtml }}
          />
        ) : (
          <div lang={bodyLang} className="blog-content text-base leading-relaxed text-text/90 whitespace-pre-wrap">
            {entry.contentText}
          </div>
        )}
        {entry.link && (
          <a
            href={entry.link}
            target="_blank"
            rel="noopener"
            className="inline-block mt-4 text-[.82rem] px-[.6rem] py-[.25rem] rounded-md border border-accent text-accent hover:bg-accent hover:text-white transition-colors no-underline"
          >
            Read on WordPress ↗
          </a>
        )}
      </div>
    </article>
  );
}

type Filter = 'all' | 'wordpress' | 'writings';

export function Blog() {
  const [filter, setFilter] = useState<Filter>('all');

  const filtered = useMemo(
    () => (filter === 'all' ? allEntries : allEntries.filter(e => e.source === filter)),
    [filter]
  );

  const counts = {
    all: allEntries.length,
    wordpress: wpEntries.length,
    writings: litEntries.length,
  };

  const tabs: { key: Filter; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'wordpress', label: 'Blog' },
    { key: 'writings', label: 'Writings' },
  ];

  return (
    <Section
      id="blog"
      title="Writing"
      subtitle={`${counts.wordpress} WordPress posts and ${counts.writings} older essays & poems (English and Nepali) — reflections, school-era writing, and notes from teaching, reading, and life.`}
    >
      <figure className="mb-10 -mx-2 sm:mx-0 overflow-hidden rounded-2xl border border-border bg-surface relative">
        <img
          src="/assets/photos/bikal_photo.png"
          alt="Bikal Baral"
          className="w-full h-[260px] sm:h-[340px] object-cover object-center"
          loading="lazy"
        />
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent px-5 py-4 text-white">
          <p className="m-0 text-sm tracking-[.12em] uppercase opacity-80">From the notebook</p>
          <p className="m-0 mt-1 text-md font-medium" style={{ fontFamily: 'var(--font-display)' }}>
            Fifteen years of writing, in two languages.
          </p>
        </figcaption>
      </figure>

      <div className="flex gap-2 mb-5 flex-wrap">
        {tabs.map(t => (
          <button
            key={t.key}
            type="button"
            onClick={() => setFilter(t.key)}
            className={`text-[.85rem] px-3 py-[.3rem] rounded-full border transition-colors cursor-pointer ${
              filter === t.key
                ? 'bg-accent text-white border-accent'
                : 'bg-surface text-muted border-border hover:border-accent/50 hover:text-text'
            }`}
          >
            {t.label}{' '}
            <span className="opacity-70 font-mono text-[.78rem]">{counts[t.key]}</span>
          </button>
        ))}
      </div>
      <div className="grid gap-3">
        {filtered.map(e => (
          <PostCard key={e.id} entry={e} />
        ))}
      </div>
    </Section>
  );
}
