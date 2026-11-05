import React, { useEffect, useRef, useCallback } from 'react';
import { gsap, prefersReducedMotion } from '@/lib/gsap';

interface CinematicIntroProps {
  onDone: () => void;
}

interface Streak {
  baseXPercent: number; // Final spread position (-0.48 to +0.48 from center)
  currentX: number;
  y: number;
  speed: number;
  length: number;
  width: number;
  color: string;
  glowColor: string;
  depth: number; // 0.3 (back), 0.65 (mid), 1.0 (front)
  alpha: number;
  direction: number; // 1 (down) or -1 (up)
  phaseOffset: number;
}

interface Particle {
  xPercent: number;
  y: number;
  speed: number;
  size: number;
  color: string;
  alpha: number;
}

// Brand-authentic palette: TECHINS core blue, electric cyan, pure luminous white, warm gold, vibrant orange
const BRAND_COLORS = [
  { core: '#00d2ff', glow: 'rgba(0, 210, 255, 0.45)' }, // Electric cyan
  { core: '#0073DC', glow: 'rgba(0, 115, 220, 0.45)' }, // TECHINS primary blue
  { core: '#38bdf8', glow: 'rgba(56, 189, 248, 0.5)' },  // Sky electric blue
  { core: '#FFFFFF', glow: 'rgba(255, 255, 255, 0.65)' }, // Luminous white
  { core: '#FEB202', glow: 'rgba(254, 178, 2, 0.5)' },   // Sector gold / bulb
  { core: '#FA9A02', glow: 'rgba(250, 154, 2, 0.45)' },  // Sector warm orange
  { core: '#00f0ff', glow: 'rgba(0, 240, 255, 0.5)' },   // Bright neon cyan
  { core: '#1d4ed8', glow: 'rgba(29, 78, 216, 0.4)' },   // Deep royal blue
];

export default function CinematicIntro({ onDone }: CinematicIntroProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  const handleFinish = useCallback(() => {
    doneRef.current();
  }, []);

  useEffect(() => {
    document.body.classList.add('techins-intro-active');
    const isReduced = prefersReducedMotion();

    // ----------------------------------------------------
    // REDUCED MOTION MODE: Clean, gentle 1.8s static reveal
    // ----------------------------------------------------
    if (isReduced) {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ onComplete: handleFinish });
        tl.fromTo('.cinematic-intro__logo-wrap', { opacity: 0 }, { opacity: 1, duration: 0.8, ease: 'power1.out' })
          .to('.cinematic-intro__logo-wrap', { opacity: 1, duration: 0.6 })
          .to(rootRef.current, { opacity: 0, duration: 0.45, ease: 'power1.inOut' });
      }, rootRef);

      const timer = window.setTimeout(handleFinish, 2000);
      return () => {
        window.clearTimeout(timer);
        ctx.revert();
        document.body.classList.remove('techins-intro-active');
      };
    }

    // ----------------------------------------------------
    // FULL CINEMATIC SEQUENCE (~4.85 seconds)
    // ----------------------------------------------------
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx2d = canvas.getContext('2d');
    if (!ctx2d) return;

    let animId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    resize();
    window.addEventListener('resize', resize);

    // Initialize 65 vertical light streaks with varied depth, speeds, and brand colors
    const STREAK_COUNT = 65;
    const streaks: Streak[] = Array.from({ length: STREAK_COUNT }, (_, i) => {
      const colorObj = BRAND_COLORS[i % BRAND_COLORS.length];
      const depthTier = i % 3;
      const depth = depthTier === 0 ? 0.4 : depthTier === 1 ? 0.75 : 1.0;
      // Spread evenly across horizontal space with pseudo-random distribution
      const rawFrac = (i / STREAK_COUNT) - 0.5; // -0.5 to +0.5
      const jitter = (((i * 47) % 23) - 11) * 0.015;
      const baseXPercent = Math.max(-0.48, Math.min(0.48, rawFrac + jitter));

      return {
        baseXPercent,
        currentX: width / 2,
        y: Math.random() * height,
        speed: (280 + Math.random() * 520) * depth,
        length: (height * (0.28 + Math.random() * 0.42)) * (0.6 + depth * 0.6),
        width: Math.max(1.2, (1.2 + Math.random() * 3.5) * depth),
        color: colorObj.core,
        glowColor: colorObj.glow,
        depth,
        alpha: 0.4 + Math.random() * 0.6,
        direction: Math.random() > 0.45 ? 1 : -1,
        phaseOffset: Math.random() * 0.4, // Staggered expansion
      };
    });

    // Initialize 35 drifting light particles for volumetric depth
    const PARTICLE_COUNT = 35;
    const particles: Particle[] = Array.from({ length: PARTICLE_COUNT }, (_, i) => {
      const colorObj = BRAND_COLORS[(i * 3) % BRAND_COLORS.length];
      return {
        xPercent: (Math.random() - 0.5) * 0.9,
        y: Math.random() * height,
        speed: 90 + Math.random() * 180,
        size: 1 + Math.random() * 2.5,
        color: colorObj.core,
        alpha: 0.3 + Math.random() * 0.6,
      };
    });

    const startTime = performance.now();

    // Power eases for smooth organic cinematics
    const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);
    const easeInQuad = (x: number) => x * x;
    const easeInCubic = (x: number) => x * x * x;

    const render = (now: number) => {
      const elapsed = (now - startTime) / 1000; // seconds

      ctx2d.save();
      ctx2d.scale(dpr, dpr);
      ctx2d.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;

      // -----------------------------------------------------------------
      // PHASE CALCULATIONS
      // Scene 1: 0.0 - 1.2s -> Logo reveal, streaks dormant / subtle
      // Scene 2: 1.2 - 3.2s -> Light streak expansion across full screen
      // Scene 3: 3.2 - 4.2s -> Convergence toward center, beam ignition
      // Scene 4: 4.2 - 4.85s -> Transition dissolve to homepage
      // -----------------------------------------------------------------
      let streakVisibility = 0;
      let streakSpreadProgress = 0;
      let convergenceProgress = 0;
      let streakLuminanceBoost = 1.0;

      if (elapsed >= 0.8 && elapsed < 1.2) {
        // Pre-ignition glimmer
        streakVisibility = (elapsed - 0.8) / 0.4 * 0.25;
        streakSpreadProgress = 0.03;
      } else if (elapsed >= 1.2 && elapsed < 3.2) {
        // Scene 2: Streak expansion
        streakVisibility = 1.0;
        const p = (elapsed - 1.2) / 2.0; // 0 to 1
        streakSpreadProgress = easeOutCubic(p);
      } else if (elapsed >= 3.2 && elapsed < 4.2) {
        // Scene 3: Convergence toward center
        streakVisibility = 1.0;
        const cp = (elapsed - 3.2) / 1.0; // 0 to 1
        convergenceProgress = easeInCubic(cp);
        streakSpreadProgress = 1.0 - convergenceProgress;
        streakLuminanceBoost = 1.0 + convergenceProgress * 2.2; // Energy intensifies
      } else if (elapsed >= 4.2) {
        // Scene 4: Dissolve out
        const dp = Math.min(1, (elapsed - 4.2) / 0.5);
        streakVisibility = Math.max(0, 1 - dp * 1.5);
        streakLuminanceBoost = 3.0 * (1 - dp);
      }

      if (streakVisibility > 0.01) {
        ctx2d.globalCompositeOperation = 'lighter';

        // Draw vertical light streaks
        for (let i = 0; i < streaks.length; i++) {
          const s = streaks[i];

          // Calculate current horizontal position
          // Initially clustered near center, expands outwards, then converges back
          const spreadFactor = Math.max(0, Math.min(1, streakSpreadProgress + (1 - streakSpreadProgress) * (1 - s.depth) * 0.3));
          const targetX = cx + s.baseXPercent * width * spreadFactor;
          s.currentX = targetX;

          // Vertical motion with velocity proportional to depth and speed
          const speedMultiplier = elapsed > 3.2 ? 1.6 : 1.0;
          s.y += s.direction * s.speed * speedMultiplier * 0.016;
          if (s.direction > 0 && s.y - s.length > height) {
            s.y = -s.length;
          } else if (s.direction < 0 && s.y + s.length < 0) {
            s.y = height + s.length;
          }

          // Streak dimensions stretch dynamically as velocity increases
          const stretch = (elapsed > 1.4 ? 1.4 : 1.0) * (elapsed > 3.2 ? 1.3 : 1.0);
          const currentLen = s.length * stretch;
          const currentW = s.width * (elapsed > 3.5 ? 0.8 : 1.0);

          const finalAlpha = Math.min(1, s.alpha * streakVisibility * streakLuminanceBoost);

          // 1. Soft wide glow pass
          const glowGrad = ctx2d.createLinearGradient(0, s.y - currentLen / 2, 0, s.y + currentLen / 2);
          glowGrad.addColorStop(0, 'rgba(0,0,0,0)');
          glowGrad.addColorStop(0.3, s.glowColor.replace(/[\d.]+\)$/, `${(finalAlpha * 0.35).toFixed(3)})`));
          glowGrad.addColorStop(0.5, s.glowColor.replace(/[\d.]+\)$/, `${(finalAlpha * 0.75).toFixed(3)})`));
          glowGrad.addColorStop(0.7, s.glowColor.replace(/[\d.]+\)$/, `${(finalAlpha * 0.35).toFixed(3)})`));
          glowGrad.addColorStop(1, 'rgba(0,0,0,0)');

          ctx2d.fillStyle = glowGrad;
          ctx2d.fillRect(s.currentX - currentW * 3.5, s.y - currentLen / 2, currentW * 7, currentLen);

          // 2. Bright sharp core pass
          const coreGrad = ctx2d.createLinearGradient(0, s.y - currentLen / 2, 0, s.y + currentLen / 2);
          coreGrad.addColorStop(0, 'rgba(0,0,0,0)');
          coreGrad.addColorStop(0.25, s.color);
          coreGrad.addColorStop(0.5, '#ffffff'); // Intense white-hot core
          coreGrad.addColorStop(0.75, s.color);
          coreGrad.addColorStop(1, 'rgba(0,0,0,0)');

          ctx2d.globalAlpha = finalAlpha;
          ctx2d.fillStyle = coreGrad;
          ctx2d.fillRect(s.currentX - currentW / 2, s.y - currentLen / 2, currentW, currentLen);
          ctx2d.globalAlpha = 1.0;
        }

        // Draw micro energy particles
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const px = cx + p.xPercent * width * (streakSpreadProgress > 0 ? streakSpreadProgress : 0.2);
          p.y -= p.speed * 0.016;
          if (p.y < -10) p.y = height + 10;

          ctx2d.globalAlpha = p.alpha * streakVisibility;
          ctx2d.fillStyle = p.color;
          ctx2d.beginPath();
          ctx2d.arc(px, p.y, p.size, 0, Math.PI * 2);
          ctx2d.fill();
        }

        // Scene 3: Draw central vertical convergence laser column when converging
        if (convergenceProgress > 0.45) {
          const beamPower = easeInQuad((convergenceProgress - 0.45) / 0.55);
          const colGrad = ctx2d.createLinearGradient(0, 0, 0, height);
          colGrad.addColorStop(0, 'rgba(0,210,255,0)');
          colGrad.addColorStop(0.3, 'rgba(0,210,255,0.8)');
          colGrad.addColorStop(0.5, '#ffffff');
          colGrad.addColorStop(0.7, 'rgba(254,178,2,0.8)');
          colGrad.addColorStop(1, 'rgba(250,154,2,0)');

          const beamW = 4 + beamPower * 18;
          ctx2d.globalAlpha = beamPower;
          ctx2d.fillStyle = colGrad;
          ctx2d.fillRect(cx - beamW / 2, 0, beamW, height);

          // Central horizontal flare line
          const horizSpan = width * (0.2 + beamPower * 0.8);
          const hGrad = ctx2d.createLinearGradient(cx - horizSpan / 2, 0, cx + horizSpan / 2, 0);
          hGrad.addColorStop(0, 'rgba(0,210,255,0)');
          hGrad.addColorStop(0.3, 'rgba(0,210,255,0.7)');
          hGrad.addColorStop(0.5, '#ffffff');
          hGrad.addColorStop(0.7, 'rgba(254,178,2,0.7)');
          hGrad.addColorStop(1, 'rgba(0,115,220,0)');

          ctx2d.fillStyle = hGrad;
          const beamH = 3 + beamPower * 24;
          ctx2d.fillRect(cx - horizSpan / 2, cy - beamH / 2, horizSpan, beamH);
        }

        ctx2d.globalAlpha = 1.0;
        ctx2d.globalCompositeOperation = 'source-over';
      }

      ctx2d.restore();

      if (elapsed < 5.0) {
        animId = requestAnimationFrame(render);
      }
    };

    animId = requestAnimationFrame(render);

    // ----------------------------------------------------
    // GSAP MASTER TIMELINE: Coordinates DOM layers precisely
    // ----------------------------------------------------
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' }, onComplete: handleFinish });

      // 0.0s – 1.2s: Scene 1 Logo Reveal
      tl.set('.cinematic-intro__ambient-glow', { opacity: 0, scale: 0.8 })
        .set('.cinematic-intro__logo-wrap', { opacity: 0, scale: 0.92 })
        .set('.cinematic-intro__glint', { xPercent: -150, opacity: 0 })
        .set('.cinematic-intro__beam', { scaleX: 0, scaleY: 0, opacity: 0 })
        .set('.cinematic-intro__flash', { opacity: 0 })

        // Ambient blue glow expands behind logo
        .to('.cinematic-intro__ambient-glow', { opacity: 0.95, scale: 1.15, duration: 1.1, ease: 'power1.out' }, 0.1)

        // Official TECHINS logo appears sharp, centered and proportional
        .to('.cinematic-intro__logo-wrap', { opacity: 1, scale: 1.0, duration: 0.85, ease: 'power2.out' }, 0.2)

        // Specular cinematic light sheen sweeps smoothly across logo
        .fromTo('.cinematic-intro__glint', { xPercent: -160, opacity: 0 }, { xPercent: 160, opacity: 0.8, duration: 0.9, ease: 'power2.inOut' }, 0.6)

        // Lightbulb warm pulsing glow
        .to('.cinematic-intro__bulb-glow', { opacity: 0.9, scale: 1.2, duration: 0.7, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 0.5)

        // 1.2s – 3.2s: Scene 2 Light streak expansion (logo gently floats forward into energy)
        .to('.cinematic-intro__logo-wrap', { scale: 1.06, duration: 2.0, ease: 'power1.inOut' }, 1.2)
        .to('.cinematic-intro__ambient-glow', { scale: 1.5, opacity: 0.7, duration: 1.8, ease: 'power2.inOut' }, 1.4)
        .to('.cinematic-intro__logo-wrap', { opacity: 0.45, duration: 0.8, ease: 'power2.in' }, 2.4)

        // 3.2s – 4.2s: Scene 3 Convergence & Horizontal Beam Flash
        .to('.cinematic-intro__logo-wrap', { opacity: 0, scale: 1.25, duration: 0.55, ease: 'power3.in' }, 3.2)
        .to('.cinematic-intro__ambient-glow', { opacity: 0, duration: 0.4 }, 3.3)

        // Horizontal beam flares across the screen
        .fromTo(
          '.cinematic-intro__beam',
          { scaleX: 0.05, scaleY: 0.2, opacity: 0 },
          { scaleX: 1.2, scaleY: 1.0, opacity: 1, duration: 0.45, ease: 'power4.out' },
          3.6
        )
        .to('.cinematic-intro__beam', { scaleY: 2.8, opacity: 0.95, duration: 0.25, ease: 'power2.in' }, 3.95)

        // Controlled radiant bloom flash (smooth, volumetric, no blinding flat white)
        .fromTo(
          '.cinematic-intro__flash',
          { opacity: 0 },
          { opacity: 0.88, duration: 0.35, ease: 'power3.in' },
          3.9
        )

        // 4.2s – 5.0s: Scene 4 Homepage reveal (dissolve flash to reveal homepage cleanly)
        .to('.cinematic-intro__beam', { opacity: 0, duration: 0.3, ease: 'power2.out' }, 4.2)
        .to('.cinematic-intro__flash', { opacity: 0, duration: 0.65, ease: 'power2.out' }, 4.2)
        .to(rootRef.current, { opacity: 0, duration: 0.65, ease: 'power2.inOut' }, 4.2);
    }, rootRef);

    // Failsafe timer: intro automatically hands over stage at 5.2s max
    const failsafe = window.setTimeout(handleFinish, 5200);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.clearTimeout(failsafe);
      ctx.revert();
      document.body.classList.remove('techins-intro-active');
    };
  }, [handleFinish]);

  return (
    <div className="intro-screen cinematic-intro" role="presentation" ref={rootRef}>
      {/* Background dark void */}
      <div className="cinematic-intro__bg" aria-hidden="true" />

      {/* Ambient blue-white backlight glow behind logo */}
      <div className="cinematic-intro__ambient-glow" aria-hidden="true" />

      {/* High-performance additive light streak canvas */}
      <canvas className="cinematic-intro__canvas" ref={canvasRef} aria-hidden="true" />

      {/* Official TECHINS logo presentation */}
      <div className="cinematic-intro__logo-wrap" aria-label="TECHINS - Where Learning Becomes Ideas">
        <div className="cinematic-intro__bulb-glow" aria-hidden="true" />
        <img
          className="cinematic-intro__logo-img"
          src="/techins-official-transparent.png"
          alt="TECHINS - Where Learning Becomes Ideas"
          width="420"
          height="420"
          decoding="async"
        />
        <div className="cinematic-intro__glint" aria-hidden="true" />
      </div>

      {/* Scene 3: Central horizontal beam / anamorphic flare */}
      <div className="cinematic-intro__beam" aria-hidden="true">
        <span className="cinematic-intro__beam-core" />
        <span className="cinematic-intro__beam-flare" />
      </div>

      {/* Scene 3-4: Controlled radiant bloom transition */}
      <div className="cinematic-intro__flash" aria-hidden="true" />

      {/* Accessible skip button */}
      <button
        type="button"
        className="cinematic-intro__skip"
        onClick={handleFinish}
        aria-label="Skip website intro"
      >
        Skip intro
      </button>
    </div>
  );
}
