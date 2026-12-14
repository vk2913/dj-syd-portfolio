import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ReelsSection } from './components/ReelsSection';
import { ContactBookingPage } from './components/ContactBookingPage';
import { ReelItem, SYD_PROFILE } from './data/portfolio';

const ControllerSection = lazy(() =>
  import('./components/ControllerSection').then((m) => ({ default: m.ControllerSection }))
);

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const [selectedReel, setSelectedReel] = useState<ReelItem | null>(null);

  useEffect(() => {
    // Keep touch scrolling 100% native on phones/tablets; use Lenis only for mouse wheel
    const isDesktopPointer = window.matchMedia('(pointer: fine)').matches;
    let lenis: Lenis | null = null;
    let raf: ((time: number) => void) | null = null;

    if (isDesktopPointer) {
      lenis = new Lenis({
        duration: 1.05,
        smoothWheel: true,
      });
      lenisRef.current = lenis;
      lenis.on('scroll', ScrollTrigger.update);

      raf = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
      });

      if (isDesktopPointer) {
        gsap.to('.hero-portrait', {
          scale: 1.06,
          yPercent: 5,
          ease: 'none',
          scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, rootRef);

    return () => {
      ctx.revert();
      if (raf) gsap.ticker.remove(raf);
      if (lenis) lenis.destroy();
    };
  }, []);

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: 0 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div ref={rootRef}>
      <div className="noise-overlay" aria-hidden="true" />

      <Navbar onNavigate={scrollToSection} />

      <main>
        <Hero onWatchReels={() => scrollToSection('instagram-reels')} />

        <ReelsSection selectedReel={selectedReel} onSelectReel={setSelectedReel} />

        <Suspense fallback={<section id="setup" className="page-section controller-section" />}>
          <ControllerSection />
        </Suspense>

        <ContactBookingPage />
      </main>

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} DJ SYD</span>
        <a
          href={SYD_PROFILE.instagramUrl}
          target="_blank"
          rel="noreferrer"
          style={{ color: '#ffffff' }}
        >
          @{SYD_PROFILE.handle}
        </a>
      </footer>
    </div>
  );
}

export default App;
