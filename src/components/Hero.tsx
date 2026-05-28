import type { Profile } from '../types';

export function Hero({ profile }: { profile: Profile }) {
  return (
    <section id="home" className="grid md:grid-cols-[220px_1fr] gap-12 items-center py-24 max-md:text-center max-md:grid-cols-1 max-md:py-16">
      <img
        src={profile.photo}
        alt={profile.name}
        className="w-[220px] h-[220px] rounded-full object-cover bg-surface-2 border-[3px] border-border shadow-[0_8px_24px_rgba(0,0,0,.4)] max-md:w-40 max-md:h-40 max-md:mx-auto"
      />
      <div>
        <h1 className="m-0 text-[clamp(2.5rem,6vw,4rem)] gradient-text font-semibold">
          {profile.name}
        </h1>
        <p className="text-lg my-3 text-text/90 max-w-[42ch] max-md:mx-auto">{profile.tagline}</p>
        <p className="text-muted text-sm tracking-wide uppercase">{profile.location}</p>
        <div className="mt-8 flex gap-3 flex-wrap max-md:justify-center">
          <a href={profile.resume} download className="inline-block px-6 py-3 rounded-lg border border-accent bg-accent text-white font-medium no-underline hover:brightness-110 transition">
            Download CV
          </a>
          <a href="#contact" className="inline-block px-6 py-3 rounded-lg border border-border bg-surface text-text font-medium no-underline hover:bg-surface-2 hover:-translate-y-px transition">
            Contact
          </a>
        </div>
      </div>
    </section>
  );
}
