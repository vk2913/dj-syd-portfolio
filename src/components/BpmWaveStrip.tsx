import { useEffect, useRef } from 'react';

const BPM = 124;
const BEAT_HZ = BPM / 60;

/**
 * Minimal musical wave ridges locked to a steady 124 BPM club groove at the base of the portfolio.
 * Pauses off-screen and renders statically when prefers-reduced-motion is enabled.
 */
export function BpmWaveStrip() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    let raf = 0;
    let visible = true;
    let width = 1;
    let height = 1;

    const layers = [
      { color: 'rgba(255, 89, 0, 0.34)', fill: 'rgba(255, 89, 0, 0.08)', freq: 2.1, phase: 0, amp: 0.22 },
      { color: 'rgba(255, 138, 61, 0.28)', fill: 'rgba(255, 102, 24, 0.07)', freq: 3.1, phase: 1.4, amp: 0.17 },
      { color: 'rgba(255, 200, 158, 0.18)', fill: 'rgba(179, 61, 0, 0.06)', freq: 4.3, phase: 2.7, amp: 0.12 },
    ];

    const drawFrame = (timeSec: number) => {
      ctx.clearRect(0, 0, width, height);
      // Constant 124 BPM pulse envelope (smooth half-sine beat kick + decay)
      const beatPhase = (timeSec * BEAT_HZ) % 1;
      const pulse = Math.pow(Math.sin(beatPhase * Math.PI), 2);
      const beatGain = 0.78 + 0.34 * pulse;

      layers.forEach((layer, idx) => {
        const baseY = height * (0.44 + idx * 0.12);
        ctx.beginPath();
        ctx.moveTo(0, height);

        const step = Math.max(8, Math.round(width / 72));
        for (let x = 0; x <= width + step; x += step) {
          const nx = x / Math.max(width, 1);
          const wave =
            Math.sin(nx * Math.PI * layer.freq + timeSec * 1.45 + layer.phase) * 0.65 +
            Math.sin(nx * Math.PI * (layer.freq * 1.8) - timeSec * 2.1 + layer.phase) * 0.35;
          const y = baseY + wave * height * layer.amp * beatGain;
          ctx.lineTo(x, y);
        }

        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fillStyle = layer.fill;
        ctx.fill();

        ctx.beginPath();
        for (let x = 0; x <= width + step; x += step) {
          const nx = x / Math.max(width, 1);
          const wave =
            Math.sin(nx * Math.PI * layer.freq + timeSec * 1.45 + layer.phase) * 0.65 +
            Math.sin(nx * Math.PI * (layer.freq * 1.8) - timeSec * 2.1 + layer.phase) * 0.35;
          const y = baseY + wave * height * layer.amp * beatGain;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = layer.color;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      });
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = Math.max(1, parent.clientWidth);
      height = Math.max(1, parent.clientHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reducedMotion) drawFrame(0.25);
    };

    const loop = (now: number) => {
      raf = 0;
      if (!visible || reducedMotion) return;
      drawFrame(now * 0.001);
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (reducedMotion) {
        drawFrame(0.25);
        return;
      }
      if (!raf && visible) raf = requestAnimationFrame(loop);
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

  return (
    <div className="bpm-wave-band" aria-hidden="true">
      <canvas ref={canvasRef} className="bpm-wave-canvas" />
      <span className="bpm-wave-label">124 BPM</span>
    </div>
  );
}
