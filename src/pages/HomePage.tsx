import { Navbar } from '@/domains/navigation/components/Navbar'
import { HeroSection } from '@/domains/profile/components/HeroSection'
import { TechStackSection } from '@/domains/tech-stack/components/TechStackSection'
import { Footer } from '@/shared/components/Footer'

export const HomePage = () => {
  return (
    <main className="bg-background dark:bg-slate-950 transition-colors duration-300">
      <Navbar />
      <HeroSection id="hero" />
      <TechStackSection id="skills" />
      <Footer id="footer" />
    </main>
  );
};
