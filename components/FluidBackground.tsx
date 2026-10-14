"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

// Silky ribbons of light that drift continuously behind the page.
// Each ribbon is a bundle of thin strands following layered sine waves,
// plus a soft translucent fill between its outer strands.

interface Ribbon {
  color: [number, number, number];
  y: number; // baseline, fraction of viewport height
  amp: number; // amplitude, fraction of viewport height
  spread: number; // ribbon thickness, fraction of viewport height
  freq: number;
  speed: number;
  phase: number;
}

const RIBBONS: Ribbon[] = [
  { color: [233, 168, 103], y: 0.28, amp: 0.10, spread: 0.30, freq: 1.3, speed: 0.10, phase: 0.0 }, // amber
  { color: [192, 100, 90], y: 0.48, amp: 0.13, spread: 0.36, freq: 1.0, speed: 0.07, phase: 1.7 }, // rose
  { color: [124, 61, 46], y: 0.62, amp: 0.11, spread: 0.24, freq: 1.6, speed: 0.09, phase: 3.1 }, // mahogany
  { color: [150, 82, 110], y: 0.40, amp: 0.15, spread: 0.28, freq: 0.8, speed: 0.06, phase: 4.6 }, // plum
];

const STRANDS = 18;
const STEP = 14; // px between sampled points

export default function FluidBackground() {
  const ref = useRef<HTMLCanvasElement>(null);
  // The About page keeps just the gradient, no waves
  const showWaves = usePathname() !== "/about";

  useEffect(() => {
    if (!showWaves) return;
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let w = 0, h = 0, raf = 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    // y-position of strand k (0..1 across the ribbon) at x, time t
    const strandY = (r: Ribbon, x: number, k: number, t: number) => {
      const u = x / w;
      const a = r.amp * h;
      const base =
        r.y * h +
        a * Math.sin(u * Math.PI * 2 * r.freq + t * r.speed * 6 + r.phase) +
        a * 0.5 * Math.sin(u * Math.PI * 2 * r.freq * 1.9 - t * r.speed * 4 + r.phase * 1.3);
      // strands fan out and twist so the ribbon looks like folded silk
      const twist = Math.sin(u * Math.PI * 2 * 0.7 + t * r.speed * 3 + r.phase);
      return base + (k - 0.5) * r.spread * h * (0.35 + 0.65 * twist);
    };

    const draw = (time: number) => {
      const t = time / 1000;
      ctx.clearRect(0, 0, w, h);

      for (const r of RIBBONS) {
        const [cr, cg, cb] = r.color;

        // layered translucent sheets: the full ribbon, then a narrower
        // core, so overlapping folds read as denser silk
        const grad = ctx.createLinearGradient(0, 0, w, 0);
        grad.addColorStop(0, `rgba(${cr},${cg},${cb},0.10)`);
        grad.addColorStop(0.5, `rgba(${cr},${cg},${cb},0.22)`);
        grad.addColorStop(1, `rgba(${cr},${cg},${cb},0.14)`);
        ctx.fillStyle = grad;
        for (const [k0, k1] of [[0, 1], [0.25, 0.75], [0.45, 0.6]]) {
          ctx.beginPath();
          for (let x = -STEP; x <= w + STEP; x += STEP) ctx.lineTo(x, strandY(r, x, k0, t));
          for (let x = w + STEP; x >= -STEP; x -= STEP) ctx.lineTo(x, strandY(r, x, k1, t));
          ctx.closePath();
          ctx.fill();
        }

        // fine strands
        ctx.lineWidth = 1;
        for (let i = 0; i < STRANDS; i++) {
          const k = i / (STRANDS - 1);
          const edge = 1 - Math.abs(k - 0.5) * 2; // brighter in the middle
          ctx.strokeStyle = `rgba(${cr},${cg},${cb},${0.03 + 0.07 * edge})`;
          ctx.beginPath();
          for (let x = -STEP; x <= w + STEP; x += STEP) {
            const y = strandY(r, x, k, t);
            if (x === -STEP) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      }

      if (!reduce) raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [showWaves]);

  return (
    <div className="fluid-bg" aria-hidden="true">
      {showWaves && <canvas ref={ref} className="absolute inset-0 h-full w-full" />}
    </div>
  );
}
