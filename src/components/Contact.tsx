import type { Contact as ContactT } from '../types';
import { Section } from './Section';

export function Contact({ contact }: { contact: ContactT }) {
  const rows: [string, JSX.Element | null][] = [
    ['Email', <a href={`mailto:${contact.email}`}>{contact.email}</a>],
    ['Phone', <a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a>],
    ['Phone (alt)', <a href={`tel:${contact.phone_alt.replace(/\s/g, '')}`}>{contact.phone_alt}</a>],
    [
      'Blog',
      <a href={contact.blog} target="_blank" rel="noopener">
        {contact.blog.replace(/^https?:\/\//, '')}
      </a>,
    ],
    contact.github ? ['GitHub', <a href={contact.github} target="_blank" rel="noopener">{contact.github}</a>] : ['', null],
    contact.linkedin ? ['LinkedIn', <a href={contact.linkedin} target="_blank" rel="noopener">{contact.linkedin}</a>] : ['', null],
  ];

  return (
    <Section id="contact" title="Contact">
      <ul className="list-none p-0 grid gap-[.6rem]">
        {rows
          .filter(([, v]) => v)
          .map(([k, v]) => (
            <li
              key={k}
              className="bg-surface border border-border px-4 py-3 rounded-lg flex justify-between flex-wrap gap-2"
            >
              <span className="text-muted text-[.85rem] uppercase tracking-wider">{k}</span>
              <span>{v}</span>
            </li>
          ))}
      </ul>
    </Section>
  );
}
