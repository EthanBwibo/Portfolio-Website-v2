import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import SkillsBento from '@/components/SkillsBento';
import LifeOutside from '@/components/LifeOutside';
import DataViz from '@/components/DataViz';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import HireMeBadge from '@/components/HireMeBadge';
import ClientExtras from '@/components/ClientExtras';
import MotionProvider from '@/components/MotionProvider';

// Re-render daily so the footer year stays current without a redeploy.
export const revalidate = 86400;

export default function Home() {
  return (
    <MotionProvider>
      <main className="min-h-screen bg-background">
        <ClientExtras />
        <HireMeBadge />
        <Navbar />
        <Hero />
        <About />
        <Experience />
        <Projects />
        <SkillsBento />
        <LifeOutside />
        <DataViz />
        <Contact />
        <Footer />
      </main>
    </MotionProvider>
  );
}
