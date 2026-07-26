import { lazy, Suspense } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Lazy load sections for performance
const Hero = lazy(() => import('../components/Hero'));
const About = lazy(() => import('../components/About'));
const Experience = lazy(() => import('../components/Experience'));
const Projects = lazy(() => import('../components/Projects'));
const Achievements = lazy(() => import('../components/Achievements'));
const Skills = lazy(() => import('../components/Skills'));
const Contact = lazy(() => import('../components/Contact'));

const LoadingFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="w-12 h-12 border-4 border-accent-indigo border-t-transparent rounded-full animate-spin" />
  </div>
);

function Home() {
  return (
    <div className="noise-overlay min-h-screen bg-background">
      <Navbar />
      <main>
        <Suspense fallback={<LoadingFallback />}>
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Achievements />
          <Skills />
          <Contact />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

export default Home;
