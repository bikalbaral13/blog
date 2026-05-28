import { Section } from './Section';

export function About({ bio }: { bio: string }) {
  return (
    <Section id="about" title="About">
      <p>{bio}</p>
    </Section>
  );
}
