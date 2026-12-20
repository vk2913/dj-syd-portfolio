import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  warm: boolean;
  phase: number;
}

/**
 * Lightweight ambient silk-grain particle backdrop behind the hero portrait.
 * Pauses off-screen and disables animation for reduced-motion or low-memory devices.
 */
export function HeroGrainAtmosphere() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const nav = navigator as { deviceMemory?: number; connection?: { saveData?: boolean } };
    if (reducedMotion || nav.connection?.saveData || (typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2)) {
      return undefined;
    }

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    let raf = 0;
    let visible = true;
    let width = 1;
    let height = 1;

    const isMobile = window.innerWidth <= 768;
    const count = isMobile ? 28 : 48;
    const particles: Particle[] = Array.from({ length: count }, (_, idx) => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.018,
      vy: -(0.006 + Math.random() * 0.014),
      r: 0.9 + Math.random() * 1.9,
      alpha: 0.14 + Math.random() * 0.34,
      warm: idx % 3 !== 0,
      phase: Math.random() * Math.PI * 2,
    }));

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = Math.max(1, parent.clientWidth);
      height = Math.max(1, parent.clientHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    let last = performance.now();
    const tick = (now: number) => {
      raf = 0;
      if (!visible) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      const t = now * 0.001;

      ctx.clearRect(0, 0, width, height);

      // Soft ambient ember aura behind portrait shoulders
      const grad = ctx.createRadialGradient(width * 0.5, height * 0.46, width * 0.04, width * 0.5, height * 0.46, width * 0.52);
      grad.addColorStop(0, 'rgba(255, 89, 0, 0.16)');
      grad.addColorStop(0.55, 'rgba(130, 32, 0, 0.06)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      for (const p of particles) {
        const sway = Math.sin(t * 0.7 + p.phase) * 0.009;
        p.x = (p.x + (p.vx + sway) * dt + 1) % 1;
        p.y = (p.y + p.vy * dt + 1) % 1;

        const px = p.x * width;
        const py = p.y * height;
        const pulse = 0.7 + 0.3 * Math.sin(t * 1.4 + p.phase);

        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.warm
          ? `rgba(255, 119, 28, ${(p.alpha * pulse).toFixed(3)})`
          : `rgba(255, 220, 195, ${(p.alpha * 0.65 * pulse).toFixed(3)})`;
        ctx.fill();
      }

      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (!raf && visible) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      if (visible) start();
      else if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    observer.observe(canvas);

    window.addEventListener('resize', resize, { passive: true });
    resize();
    start();

    return () => {
      visible = false;
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-atmosphere-canvas" aria-hidden="true" />;
}
