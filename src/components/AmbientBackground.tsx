import { useEffect, useRef } from 'react';

type P = { x: number; y: number; vx: number; vy: number };

/**
 * Light theme: a few very soft, slowly drifting light spots (pure CSS).
 * Dark theme: a small restrained constellation (points + thin lines) drawn on one lightweight canvas.
 * Both are fixed behind the content, non-interactive and static under prefers-reduced-motion.
 */
export default function AmbientBackground({ theme }: { theme: 'light' | 'dark' }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || theme !== 'dark') return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce), (max-width: 899px), (pointer: coarse)').matches;
    let w = 0, h = 0, raf = 0, pts: P[] = [];
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = w < 700 ? 16 : 28;
      pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.06, vy: (Math.random() - 0.5) * 0.06 }));
      draw();
    };
    const link = Math.min(190, w * 0.25);
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
          if (d < link) { ctx.strokeStyle = `rgba(183,183,183,${0.11 * (1 - d / link)})`; ctx.lineWidth = 0.6; ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke(); }
        }
      }
      ctx.fillStyle = 'rgba(224,224,224,.4)';
      pts.forEach((p) => { ctx.beginPath(); ctx.arc(p.x, p.y, 1.1, 0, 6.283); ctx.fill(); });
    };
    const tick = () => {
      pts.forEach((p) => { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > w) p.vx *= -1; if (p.y < 0 || p.y > h) p.vy *= -1; });
      draw();
      raf = requestAnimationFrame(tick);
    };
    resize();
    window.addEventListener('resize', resize);
    if (!reduce) raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, [theme]);

  return (
    <div className="ambient" aria-hidden="true">
      <div className="ambient__light"><i /><i /><i /><i /><i /></div>
      <canvas ref={canvasRef} className="ambient__constellation" />
    </div>
  );
}
