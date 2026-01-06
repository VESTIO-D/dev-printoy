/* 
 * Node modules
 */
import { ReactLenis } from 'lenis/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

/* 
 * Register GSAP plugins
 */
gsap.registerPlugin(useGSAP, ScrollTrigger);

/* 
 * Components
 */
import Header from './components/header/Header';
import Hero from './components/hero/Hero';
import About from './components/about/About';
import Skills from './components/skills/Skills';
import Work from './components/work/Work';
import Footer from './components/footer/Footer';
import Contact from './components/contact/Contact';

function App() {
  useGSAP(() => {
    const elements = gsap.utils.toArray<HTMLElement>('.reveal-up');

    elements.forEach((element) => {
      gsap.to(element, {
        scrollTrigger: {
          trigger: element,
          start: 'top 80%',
          end: 'top 20%',
          scrub: true,
        },
        y: 0,
        opacity: 1,
        duration: 1,
        ease: 'power2.out',
      });
    });
  });

  return (
    <ReactLenis root>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Work />
        <Contact />
        <Footer />
      </main>
    </ReactLenis>
  );
}

export default App;