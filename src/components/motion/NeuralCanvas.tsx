import { useEffect, useRef } from "react";

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  phase: number;
}

interface Pulse {
  from: number;
  to: number;
  t: number;
  speed: number;
}

interface NeuralCanvasProps {
  className?: string;
  nodeCount?: number;
  interactive?: boolean;
}

/**
 * Lightweight, DPR-aware neural network canvas for calm scientific motion.
 * Uses subtle ocean-teal and ice-slate filaments with gentle travelling impulses.
 * Respects prefers-reduced-motion by rendering a single static calm frame.
 */
export function NeuralCanvas({
  className = "",
  nodeCount = 34,
  interactive = true,
}: NeuralCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;
    let pointer = { x: -9999, y: -9999, active: false };

    const nodes: NodePoint[] = [];
    const pulses: Pulse[] = [];

    const seed = () => {
      nodes.length = 0;
      pulses.length = 0;
      const effectiveCount = width < 640 ? Math.min(nodeCount, 22) : nodeCount;
      for (let i = 0; i < effectiveCount; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.24,
          radius: 1.3 + Math.random() * 1.9,
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    resize();

    const maxDist = () => (width < 640 ? 115 : 155);

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const linkDist = maxDist();

      // Update positions (skip drift when reduced motion is enabled)
      if (!prefersReduced) {
        for (const n of nodes) {
          n.x += n.vx;
          n.y += n.vy;

          if (n.x < -16) n.x = width + 16;
          if (n.x > width + 16) n.x = -16;
          if (n.y < -16) n.y = height + 16;
          if (n.y > height + 16) n.y = -16;

          if (interactive && pointer.active) {
            const dx = pointer.x - n.x;
            const dy = pointer.y - n.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < 28000 && d2 > 400) {
              const force = 0.012;
              n.x += (dx / Math.sqrt(d2)) * force;
              n.y += (dy / Math.sqrt(d2)) * force;
            }
          }
        }
      }

      // Synaptic hairline links
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const d = Math.hypot(dx, dy);
          if (d < linkDist) {
            const alpha = (1 - d / linkDist) * 0.24;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(94, 234, 212, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();

            if (
              !prefersReduced &&
              pulses.length < 10 &&
              Math.random() < 0.00055
            ) {
              pulses.push({
                from: i,
                to: j,
                t: 0,
                speed: 0.008 + Math.random() * 0.01,
              });
            }
          }
        }
      }

      // Subtle pointer filaments
      if (interactive && pointer.active && !prefersReduced) {
        for (const n of nodes) {
          const d = Math.hypot(pointer.x - n.x, pointer.y - n.y);
          if (d < linkDist * 1.15) {
            const alpha = (1 - d / (linkDist * 1.15)) * 0.34;
            ctx.beginPath();
            ctx.moveTo(pointer.x, pointer.y);
            ctx.lineTo(n.x, n.y);
            ctx.strokeStyle = `rgba(45, 212, 191, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }

      // Travelling neural impulses
      if (!prefersReduced) {
        for (let p = pulses.length - 1; p >= 0; p--) {
          const pulse = pulses[p];
          pulse.t += pulse.speed;
          if (pulse.t >= 1) {
            pulses.splice(p, 1);
            continue;
          }
          const a = nodes[pulse.from];
          const b = nodes[pulse.to];
          if (!a || !b) {
            pulses.splice(p, 1);
            continue;
          }
          const px = a.x + (b.x - a.x) * pulse.t;
          const py = a.y + (b.y - a.y) * pulse.t;
          const fade = Math.sin(pulse.t * Math.PI);
          ctx.beginPath();
          ctx.arc(px, py, 1.9, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(153, 246, 228, ${(fade * 0.85).toFixed(3)})`;
          ctx.fill();
        }
      }

      // Nodes
      const sec = time * 0.001;
      for (const n of nodes) {
        const breathe = prefersReduced
          ? 0.65
          : 0.45 + 0.3 * Math.sin(sec * 1.4 + n.phase);
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(186, 230, 253, ${breathe.toFixed(3)})`;
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    rafId = window.requestAnimationFrame(drawFrame);

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active:
          e.clientX >= rect.left &&
          e.clientX <= rect.right &&
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom,
      };
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    if (interactive) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerleave", onPointerLeave);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      if (interactive) {
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerleave", onPointerLeave);
      }
    };
  }, [nodeCount, interactive]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  );
}
