import { useEffect } from 'react';
import data from './data.json';
import type { Data } from './types';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Blog } from './components/Blog';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

const d = data as Data;

export default function App() {
  useEffect(() => {
    document.title = `${d.profile.name} — ${d.profile.tagline}`;
  }, []);

  return (
    <>
      <Nav />
      <main className="max-w-[1080px] mx-auto px-6">
        <Hero profile={d.profile} />
        <About bio={d.profile.bio} />
        <Projects groups={d.projectGroups} algorithms={d.algorithms} />
        <Skills skills={d.skills} />
        <Experience experience={d.experience} education={d.education} achievements={d.achievements} />
        <Blog />
        <Contact contact={d.contact} />
      </main>
      <Footer name={d.profile.name} />
    </>
  );
}
