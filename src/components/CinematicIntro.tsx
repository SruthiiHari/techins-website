import React, { useCallback, useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '@/lib/gsap';

interface CinematicIntroProps {
  onDone: () => void;
}

interface Streak {
  baseXPercent: number;
  currentX: number;
  y: number;
  speed: number;
  length: number;
  width: number;
  color: string;
  glowColor: string;
  depth: number;
  alpha: number;
  direction: number;
  phaseOffset: number;
}

const BRAND_COLORS = [
  { core: '#00d2ff', glow: 'rgba(0, 210, 255, 0.45)' },
  { core: '#0073DC', glow: 'rgba(0, 115, 220, 0.45)' },
  { core: '#38bdf8', glow: 'rgba(56, 189, 248, 0.5)' },
  { core: '#FFFFFF', glow: 'rgba(255, 255, 255, 0.65)' },
  { core: '#FEB202', glow: 'rgba(254, 178, 2, 0.5)' },
  { core: '#FA9A02', glow: 'rgba(250, 154, 2, 0.45)' },
  { core: '#00f0ff', glow: 'rgba(0, 240, 255, 0.5)' },
  { core: '#1d4ed8', glow: 'rgba(29, 78, 216, 0.4)' },
];

const LOGO_SRC = '/techins-logo-without-transparent.png';
const WORDMARK = 'TECHINS';

export default function CinematicIntro({ onDone }: CinematicIntroProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const doneRef = useRef(onDone);
  const finishedRef = useRef(false);
  doneRef.current = onDone;

  const handleFinish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    doneRef.current();
  }, []);

  useEffect(() => {
    document.body.classList.add('techins-intro-active');
    const isReduced = prefersReducedMotion();

    if (isReduced) {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ onComplete: handleFinish });
        tl.fromTo('.cinematic-intro__logo-wrap', { opacity: 0 }, { opacity: 1, duration: 0.7, ease: 'power1.out' })
          .fromTo('.cinematic-intro__wordmark-wrap', { opacity: 0 }, { opacity: 1, duration: 0.55, ease: 'power1.out' }, '-=0.2')
          .to(rootRef.current, { opacity: 0, duration: 0.4, ease: 'power1.inOut' }, '+=0.35');
      }, rootRef);

      const timer = window.setTimeout(handleFinish, 2200);
      return () => {
        window.clearTimeout(timer);
        ctx.revert();
        document.body.classList.remove('techins-intro-active');
      };
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx2d = canvas.getContext('2d', { alpha: true });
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

    const STREAK_COUNT = 65;
    const streaks: Streak[] = Array.from({ length: STREAK_COUNT }, (_, i) => {
      const colorObj = BRAND_COLORS[i % BRAND_COLORS.length];
      const depthTier = i % 3;
      const depth = depthTier === 0 ? 0.4 : depthTier === 1 ? 0.75 : 1.0;
      const rawFrac = i / STREAK_COUNT - 0.5;
      const jitter = (((i * 47) % 23) - 11) * 0.015;
      const baseXPercent = Math.max(-0.48, Math.min(0.48, rawFrac + jitter));

      return {
        baseXPercent,
        currentX: width / 2,
        y: Math.random() * height,
        speed: (280 + Math.random() * 520) * depth,
        length: height * (0.28 + Math.random() * 0.42) * (0.6 + depth * 0.6),
        width: Math.max(1.2, (1.2 + Math.random() * 3.5) * depth),
        color: colorObj.core,
        glowColor: colorObj.glow,
        depth,
        alpha: 0.4 + Math.random() * 0.6,
        direction: Math.random() > 0.45 ? 1 : -1,
        phaseOffset: Math.random() * 0.4,
      };
    });

    const startTime = performance.now();
    let prevTime = startTime;
    const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);
    const easeInQuad = (x: number) => x * x;
    const easeInCubic = (x: number) => x * x * x;

    const STREAK_AT = 5.15;

    const render = (now: number) => {
      const elapsed = (now - startTime) / 1000;
      const dt = Math.min((now - prevTime) / 1000, 0.05);
      prevTime = now;

      ctx2d.save();
      ctx2d.scale(dpr, dpr);
      ctx2d.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;

      const streakClock = elapsed - STREAK_AT + 0.8;
      let streakVisibility = 0;
      let streakSpreadProgress = 0;
      let convergenceProgress = 0;
      let streakLuminanceBoost = 1.0;

      if (elapsed >= STREAK_AT) {
        if (streakClock >= 0.8 && streakClock < 1.2) {
          streakVisibility = ((streakClock - 0.8) / 0.4) * 0.25;
          streakSpreadProgress = 0.03;
        } else if (streakClock >= 1.2 && streakClock < 2.35) {
          streakVisibility = 1.0;
          streakSpreadProgress = easeOutCubic((streakClock - 1.2) / 1.15);
        } else if (streakClock >= 2.35 && streakClock < 3.15) {
          streakVisibility = 1.0;
          const cp = (streakClock - 2.35) / 0.8;
          convergenceProgress = easeInCubic(cp);
          streakSpreadProgress = 1.0 - convergenceProgress;
          streakLuminanceBoost = 1.0 + convergenceProgress * 2.2;
        } else if (streakClock >= 3.15) {
          const dp = Math.min(1, (streakClock - 3.15) / 0.5);
          streakVisibility = Math.max(0, 1 - dp * 1.5);
          streakLuminanceBoost = 3.0 * (1 - dp);
        }
      }

      if (streakVisibility > 0.01) {
        ctx2d.save();
        ctx2d.globalCompositeOperation = 'lighter';

        for (let i = 0; i < streaks.length; i++) {
          const s = streaks[i];
          const spreadFactor = Math.max(
            0,
            Math.min(1, streakSpreadProgress + (1 - streakSpreadProgress) * (1 - s.depth) * 0.3)
          );
          s.currentX = cx + s.baseXPercent * width * spreadFactor;

          const speedMultiplier = streakClock > 2.35 ? 1.6 : 1.0;
          s.y += s.direction * s.speed * speedMultiplier * dt;
          if (s.direction > 0 && s.y - s.length > height) s.y = -s.length;
          else if (s.direction < 0 && s.y + s.length < 0) s.y = height + s.length;

          const stretch = (streakClock > 1.4 ? 1.4 : 1.0) * (streakClock > 2.35 ? 1.3 : 1.0);
          const currentLen = s.length * stretch;
          const currentW = s.width * (streakClock > 2.6 ? 0.8 : 1.0);
          const finalAlpha = Math.min(1, s.alpha * streakVisibility * streakLuminanceBoost);

          const glowGrad = ctx2d.createLinearGradient(0, s.y - currentLen / 2, 0, s.y + currentLen / 2);
          glowGrad.addColorStop(0, 'rgba(0,0,0,0)');
          glowGrad.addColorStop(0.3, s.glowColor.replace(/[\d.]+\)$/, `${(finalAlpha * 0.35).toFixed(3)})`));
          glowGrad.addColorStop(0.5, s.glowColor.replace(/[\d.]+\)$/, `${(finalAlpha * 0.75).toFixed(3)})`));
          glowGrad.addColorStop(0.7, s.glowColor.replace(/[\d.]+\)$/, `${(finalAlpha * 0.35).toFixed(3)})`));
          glowGrad.addColorStop(1, 'rgba(0,0,0,0)');
          ctx2d.fillStyle = glowGrad;
          ctx2d.fillRect(s.currentX - currentW * 3.5, s.y - currentLen / 2, currentW * 7, currentLen);

          const coreGrad = ctx2d.createLinearGradient(0, s.y - currentLen / 2, 0, s.y + currentLen / 2);
          coreGrad.addColorStop(0, 'rgba(0,0,0,0)');
          coreGrad.addColorStop(0.25, s.color);
          coreGrad.addColorStop(0.5, '#ffffff');
          coreGrad.addColorStop(0.75, s.color);
          coreGrad.addColorStop(1, 'rgba(0,0,0,0)');
          ctx2d.globalAlpha = finalAlpha;
          ctx2d.fillStyle = coreGrad;
          ctx2d.fillRect(s.currentX - currentW / 2, s.y - currentLen / 2, currentW, currentLen);
          ctx2d.globalAlpha = 1.0;
        }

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
        ctx2d.restore();
      }

      ctx2d.restore();
      if (elapsed < 8.2) animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' }, onComplete: handleFinish });

      tl.set('.cinematic-intro__content', { opacity: 1, scale: 1 })
        .set('.cinematic-intro__logo-wrap', { opacity: 0, scale: 0.96 })
        .set('.cinematic-intro__wordmark', { letterSpacing: '0.42em', opacity: 1 })
        .set('.cinematic-intro__letter', { opacity: 0, y: 22, filter: 'blur(10px)' })
        .set('.cinematic-intro__bulb-glow', { opacity: 0, scale: 0.6 })
        .set('.cinematic-intro__bulb-halo', { opacity: 0, scale: 0.6 })
        .set('.cinematic-intro__beam', { scaleX: 0, scaleY: 0, opacity: 0 })
        .set('.cinematic-intro__flash', { opacity: 0 })

        // Logo reveals in the center on pure black background
        .to('.cinematic-intro__logo-wrap', { opacity: 1, scale: 1, duration: 0.82, ease: 'power2.out' }, 0.16)

        // TECHINS letters animate into place
        .to(
          '.cinematic-intro__letter',
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.55,
            stagger: 0.08,
            ease: 'power3.out',
          },
          2.28
        )
        .to(
          '.cinematic-intro__wordmark',
          { letterSpacing: '0.16em', duration: 0.9, ease: 'power2.out' },
          2.28
        )

        // Logo bulb illuminates and pulses
        .to(['.cinematic-intro__bulb-glow', '.cinematic-intro__bulb-halo'], { opacity: 0.92, scale: 1.18, duration: 0.38, ease: 'power2.out' }, 3.85)
        .to(['.cinematic-intro__bulb-glow', '.cinematic-intro__bulb-halo'], { opacity: 0, scale: 0.82, duration: 0.48, ease: 'power2.in' }, 4.32)

        // Content scales subtly and dissolves as light streaks build
        .to('.cinematic-intro__content', { scale: 1.12, duration: 0.68, ease: 'power2.inOut' }, 4.72)
        .to('.cinematic-intro__content', { opacity: 0, scale: 1.2, duration: 0.42, ease: 'power3.in' }, 5.55)

        // Original final closing animation: horizontal beam flares and radiant bloom flash
        .fromTo(
          '.cinematic-intro__beam',
          { scaleX: 0.05, scaleY: 0.2, opacity: 0 },
          { scaleX: 1.2, scaleY: 1, opacity: 1, duration: 0.28, ease: 'power4.out' },
          6.05
        )
        .to('.cinematic-intro__beam', { scaleY: 2.6, opacity: 0.95, duration: 0.18, ease: 'power2.in' }, 6.28)
        .fromTo('.cinematic-intro__flash', { opacity: 0 }, { opacity: 0.86, duration: 0.28, ease: 'power3.in' }, 6.18)
        .to('.cinematic-intro__beam', { opacity: 0, duration: 0.28, ease: 'power2.out' }, 6.42)
        .to('.cinematic-intro__flash', { opacity: 0, duration: 0.58, ease: 'power2.out' }, 6.42)
        .to(rootRef.current, { opacity: 0, duration: 0.58, ease: 'power2.inOut' }, 6.42);
    }, rootRef);

    const failsafe = window.setTimeout(handleFinish, 7600);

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
      <div className="cinematic-intro__bg" aria-hidden="true" />
      <canvas className="cinematic-intro__canvas" ref={canvasRef} aria-hidden="true" />

      <div className="cinematic-intro__content">
        <div className="cinematic-intro__logo-wrap" aria-label="TECHINS logo">
          <div className="cinematic-intro__bulb-glow" aria-hidden="true" />
          <div className="cinematic-intro__bulb-halo" aria-hidden="true" />
          <img
            className="cinematic-intro__logo-img"
            src={LOGO_SRC}
            alt="TECHINS"
            width="545"
            height="443"
            decoding="async"
          />
        </div>
        <div className="cinematic-intro__wordmark-wrap">
          <span className="cinematic-intro__wordmark" aria-label="TECHINS">
            {WORDMARK.split('').map((letter, index) => (
              <span className="cinematic-intro__letter" key={`${letter}-${index}`}>
                {letter}
              </span>
            ))}
          </span>
        </div>
      </div>

      <div className="cinematic-intro__beam" aria-hidden="true">
        <span className="cinematic-intro__beam-core" />
        <span className="cinematic-intro__beam-flare" />
      </div>
      <div className="cinematic-intro__flash" aria-hidden="true" />
    </div>
  );
}
