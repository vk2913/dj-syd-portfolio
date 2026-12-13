import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ReelsSection } from './components/ReelsSection';
import { ContactBookingPage } from './components/ContactBookingPage';
import { ReelItem, SYD_PROFILE } from './data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const [selectedReel, setSelectedReel] = useState<ReelItem | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.95,
        stagger: 0.1,
        ease: 'power3.out',
      });

      gsap.to('.hero-portrait', {
        scale: 1.07,
        yPercent: 6,
        ease: 'none',
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.utils.toArray<HTMLElement>('.reveal-up').forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 95%',
            once: true,
          },
        });
      });
    }, rootRef);

    return () => {
      ctx.revert();
      gsap.ticker.remove(raf);
      lenis.destroy();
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
        <Hero
          onWatchReels={() => scrollToSection('instagram-reels')}
          onBookNow={() => scrollToSection('intro-booking')}
        />

        <ReelsSection selectedReel={selectedReel} onSelectReel={setSelectedReel} />

        <ContactBookingPage />
      </main>

      <footer className="site-footer">
        <span>
          DJ SYD® //{' '}
          <a
            href={SYD_PROFILE.instagramUrl}
            target="_blank"
            rel="noreferrer"
            style={{ color: '#ffffff', textDecoration: 'underline' }}
          >
            @{SYD_PROFILE.handle}
          </a>
        </span>
        <span>3-PAGE PORTFOLIO // V2.0</span>
      </footer>
    </div>
  );
}

export default App;
