'use client';

import { useEffect, useRef } from 'react';
import { LevelUpArrow } from './LevelUpArrow';

interface ArrowSpec {
  id: number;
  /** Base normalized horizontal position (0..1) */
  nx: number;
  /** Base normalized vertical position (0..1) */
  ny: number;
  tier: 'large' | 'medium' | 'small';
  width: number;
  height: number;
  speed: number;
  baseOpacity: number;
  phase: number;
}

const COLS = 9;
const ROWS = 6;

const ARROWS: ArrowSpec[] = (() => {
  const items: ArrowSpec[] = [];
  let id = 0;

  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      // Stagger alternating rows to echo the diamond rhythm from devlevelupper_banner_2.png
      const offsetX = row % 2 === 1 ? 0.5 : 0;
      const nx = (col + 0.5 + offsetX) / COLS;
      const ny = (row + 0.5) / ROWS;

      // Alternate large, bright medium, and subtle small arrows
      const pattern = (row * 3 + col) % 4;
      const tier: ArrowSpec['tier'] = pattern === 0 ? 'large' : pattern === 2 ? 'medium' : 'small';

      const width = tier === 'large' ? 40 : tier === 'medium' ? 24 : 18;
      const height = Math.round(width * 1.75);
      const speed = tier === 'large' ? 11 : tier === 'medium' ? 19 : 14;
      const baseOpacity = tier === 'large' ? 0.3 : tier === 'medium' ? 0.36 : 0.2;
      const phase = ((row * 7 + col * 13) % 10) * 0.62;

      items.push({ id: id++, nx, ny, tier, width, height, speed, baseOpacity, phase });
    }
  }

  return items;
})();

function shortestAngleDelta(current: number, target: number): number {
  let diff = ((target - current + 180) % 360) - 180;
  if (diff < -180) diff += 360;
  return diff;
}

export function LevelUpArrowField() {
  const containerRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const arrowRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    const padY = 90;

    // Per-arrow dynamic state (kept outside React for 60fps zero-re-render animation)
    const state = ARROWS.map((spec) => ({
      y: spec.ny * (vh + padY * 2) - padY,
      angle: 0,
      scale: 1,
      opacity: spec.baseOpacity,
      boost: 0,
    }));

    const pointer = { x: -9999, y: -9999, active: false };
    const pulses: { x: number; y: number; born: number }[] = [];

    const positionStatic = () => {
      ARROWS.forEach((spec, idx) => {
        const el = arrowRefs.current[idx];
        if (!el) return;
        const x = spec.nx * vw - spec.width / 2;
        const y = spec.ny * vh - spec.height / 2;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
        el.style.opacity = String(spec.baseOpacity);
      });
    };

    if (prefersReducedMotion) {
      positionStatic();
      const onResizeStatic = () => {
        vw = window.innerWidth;
        vh = window.innerHeight;
        positionStatic();
      };
      window.addEventListener('resize', onResizeStatic);
      return () => window.removeEventListener('resize', onResizeStatic);
    }

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      if (spotlightRef.current) {
        spotlightRef.current.style.opacity = '1';
        spotlightRef.current.style.transform = `translate3d(${(e.clientX - 240).toFixed(1)}px, ${(e.clientY - 240).toFixed(1)}px, 0)`;
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
      if (spotlightRef.current) {
        spotlightRef.current.style.opacity = '0';
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      pulses.push({ x: e.clientX, y: e.clientY, born: performance.now() });
      if (pulses.length > 4) pulses.shift();
    };

    const onResize = () => {
      const prevH = vh || 1;
      vw = window.innerWidth;
      vh = window.innerHeight;
      const ratio = vh / prevH;
      state.forEach((s) => {
        s.y *= ratio;
      });
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('resize', onResize);

    let rafId = 0;
    let lastTime = performance.now();
    const influenceRadius = 260;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      // Prune completed click ripples
      for (let i = pulses.length - 1; i >= 0; i--) {
        if (now - pulses[i].born > 900) pulses.splice(i, 1);
      }

      for (let i = 0; i < ARROWS.length; i++) {
        const spec = ARROWS[i];
        const s = state[i];
        const el = arrowRefs.current[i];
        if (!el) continue;

        // Gentle upward level-up drift + horizontal breathing sway
        const swayX = Math.sin(now * 0.0007 + spec.phase) * (spec.tier === 'large' ? 5 : 3);
        const cx = spec.nx * vw + swayX;

        s.y -= (spec.speed + s.boost) * dt;
        s.boost *= Math.pow(0.08, dt);

        if (s.y < -padY) {
          s.y = vh + padY;
        }

        const cy = s.y;

        // Magnetic pointer reaction (inspired by React Bits Magnet Lines)
        let targetAngle = 0;
        let targetScale = 1;
        let targetOpacity = spec.baseOpacity;

        if (pointer.active) {
          const dx = pointer.x - cx;
          const dy = pointer.y - cy;
          const dist = Math.hypot(dx, dy);

          if (dist < influenceRadius) {
            const strength = 1 - dist / influenceRadius;
            const eased = strength * strength;
            // Point the upward-facing arrow toward the cursor (0deg = up)
            const angleToCursor = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
            // Blend rotation smoothly by proximity so distant arrows stay upright
            targetAngle = shortestAngleDelta(0, angleToCursor) * Math.min(1, strength * 1.15);
            targetScale = 1 + eased * 0.36;
            targetOpacity = Math.min(0.92, spec.baseOpacity + eased * 0.62);
            s.boost = Math.max(s.boost, eased * 26);
          }
        }

        // Click ripple wave ("level-up" pulse)
        for (let p = 0; p < pulses.length; p++) {
          const pulse = pulses[p];
          const age = (now - pulse.born) / 900;
          const ringRadius = age * 460;
          const distToPulse = Math.hypot(cx - pulse.x, cy - pulse.y);
          const band = Math.abs(distToPulse - ringRadius);
          if (band < 70) {
            const wave = (1 - band / 70) * (1 - age);
            targetScale = Math.max(targetScale, 1 + wave * 0.45);
            targetOpacity = Math.min(0.95, targetOpacity + wave * 0.55);
            s.boost = Math.max(s.boost, wave * 90);
          }
        }

        // Smooth springy interpolation
        const lerp = 1 - Math.pow(0.001, dt);
        s.angle += shortestAngleDelta(s.angle, targetAngle) * lerp;
        s.scale += (targetScale - s.scale) * lerp;
        s.opacity += (targetOpacity - s.opacity) * lerp;

        const tx = cx - spec.width / 2;
        const ty = cy - spec.height / 2;
        el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${s.angle.toFixed(1)}deg) scale(${s.scale.toFixed(3)})`;
        el.style.opacity = s.opacity.toFixed(3);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Soft cursor-following ambient spotlight */}
      <div
        ref={spotlightRef}
        className="pointer-events-none absolute top-0 left-0 h-[480px] w-[480px] rounded-full opacity-0 transition-opacity duration-300 will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(250, 204, 21, 0.14) 0%, rgba(56, 189, 248, 0.06) 42%, transparent 70%)',
        }}
      />

      {/* Interactive rising yellow level-up arrows */}
      {ARROWS.map((spec, idx) => (
        <div
          key={spec.id}
          ref={(el) => {
            arrowRefs.current[idx] = el;
          }}
          style={{
            width: spec.width,
            height: spec.height,
            opacity: spec.baseOpacity,
          }}
          className={
            spec.tier === 'medium'
              ? 'absolute top-0 left-0 text-amber-500 will-change-transform dark:text-yellow-300'
              : spec.tier === 'large'
                ? 'absolute top-0 left-0 text-amber-600/90 will-change-transform dark:text-yellow-400/90'
                : 'absolute top-0 left-0 text-amber-500/80 will-change-transform dark:text-yellow-500/80'
          }
        >
          <LevelUpArrow variant={spec.tier === 'large' ? 'bold' : 'fine'} className="h-full w-full" />
        </div>
      ))}

      {/* Subtle vignette to keep focus anchored on the bento grid */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_55%,hsl(var(--background)/0.45)_100%)]" />
    </div>
  );
}
