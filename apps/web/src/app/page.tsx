import { Faq } from '@/components/Faq';
import { Finale } from '@/components/Finale';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Intro } from '@/components/Intro';
import { Modes } from '@/components/Modes';
import { Safety } from '@/components/Safety';
import { Vision } from '@/components/Vision';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Vision />
        <Intro />
        <Modes />
        <Safety />
        <Faq />
        <Finale />
      </main>
    </>
  );
}
