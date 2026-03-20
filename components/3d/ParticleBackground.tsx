"use client";

import { useEffect, useRef } from "react";

/**
 * 3D Layer — Full immersive background:
 *  · Perspective vanishing-point grid (true 3D feel)
 *  · Multi-layer depth particles (far / mid / near) with parallax
 *  · Aurora nebula color wash (purple + teal + blue blobs)
 *  · Shooting stars with gradient tails
 *  · Expanding pulse rings
 *  · Horizon glow line
 *  · Mouse parallax shifts all layers independently
 */
export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    let raf: number;
    let w = 0, h = 0;
    const mouse = { x: 0, y: 0 };
    let t = 0;

    // ── Resize ───────────────────────────────────────────────────────────
    function resize() {
      w = canvas!.width  = canvas!.offsetWidth;
      h = canvas!.height = canvas!.offsetHeight;
    }

    // ── Types ────────────────────────────────────────────────────────────
    interface Particle {
      x: number; y: number;
      vx: number; vy: number;
      r: number;
      baseAlpha: number;
      layer: 0 | 1 | 2;
      hue: number;
      pulse: number;
    }

    interface ShootingStar {
      x: number; y: number;
      len: number; speed: number;
      alpha: number; active: boolean;
      angle: number;
    }

    interface Ring {
      x: number; y: number;
      r: number; maxR: number;
      alpha: number; speed: number;
      hue: number;
    }

    const particles: Particle[] = [];
    const stars: ShootingStar[] = [];
    const rings: Ring[] = [];
    let nextStarTime = 0;
    let nextRingTime = 0;

    // ── Init particles ───────────────────────────────────────────────────
    function initParticles() {
      particles.length = 0;
      const counts = [30, 50, 40]; // far, mid, near
      counts.forEach((count, layer) => {
        for (let i = 0; i < count; i++) {
          particles.push({
            x: Math.random() * w,
            y: Math.random() * h,
            vx: (Math.random() - 0.5) * (0.08 + layer * 0.13),
            vy: (Math.random() - 0.5) * (0.08 + layer * 0.13),
            r: 0.4 + layer * 0.8 + Math.random() * 0.8,
            baseAlpha: 0.12 + layer * 0.18 + Math.random() * 0.12,
            layer: layer as 0 | 1 | 2,
            hue: [160, 175, 270][Math.floor(Math.random() * 3)],
            pulse: Math.random() * Math.PI * 2,
          });
        }
      });
    }

    // ── Init shooting stars ──────────────────────────────────────────────
    function initStars() {
      stars.length = 0;
      for (let i = 0; i < 8; i++) {
        stars.push({
          x: 0, y: 0, len: 100, speed: 6,
          alpha: 0, active: false,
          angle: Math.PI / 5,
        });
      }
    }

    function activateStar(s: ShootingStar) {
      s.x     = Math.random() * w;
      s.y     = Math.random() * h * 0.55;
      s.len   = 80 + Math.random() * 130;
      s.speed = 4 + Math.random() * 7;
      s.alpha = 0;
      s.angle = Math.PI / 5 + (Math.random() - 0.5) * 0.35;
      s.active = true;
    }

    // ── Perspective grid ─────────────────────────────────────────────────
    function drawGrid() {
      const vx = w / 2 + mouse.x * 35;
      const vy = h * 0.52 + mouse.y * 22;
      const spread = 1.9;
      const hLines = 14;
      const vLines = 24;

      ctx.save();

      // Horizontal receding bars
      for (let i = 0; i <= hLines; i++) {
        const progress = i / hLines;
        const y = vy + (h - vy) * Math.pow(progress, 1.55);
        const xw = (w * spread) * progress;
        const alpha = 0.025 + progress * 0.1;

        ctx.beginPath();
        ctx.moveTo(vx - xw / 2, y);
        ctx.lineTo(vx + xw / 2, y);
        ctx.strokeStyle = `rgba(0,255,163,${alpha})`;
        ctx.lineWidth = progress * 0.9;
        ctx.stroke();
      }

      // Vertical lines converging to vanishing point
      for (let i = 0; i <= vLines; i++) {
        const tl = i / vLines;
        const bx = vx - (w * spread / 2) + tl * (w * spread);
        const distFromCenter = Math.abs(tl - 0.5) * 2;
        const alpha = 0.015 + (1 - distFromCenter) * 0.04;

        ctx.beginPath();
        ctx.moveTo(vx, vy);
        ctx.lineTo(bx, h);
        ctx.strokeStyle = `rgba(0,255,163,${alpha})`;
        ctx.lineWidth = 0.4;
        ctx.stroke();
      }

      ctx.restore();
    }

    // ── Horizon glow ─────────────────────────────────────────────────────
    function drawHorizon() {
      const vy = h * 0.52 + mouse.y * 22;
      const grad = ctx.createLinearGradient(0, vy - 80, 0, vy + 80);
      grad.addColorStop(0,   "rgba(0,255,163,0)");
      grad.addColorStop(0.45,"rgba(0,255,163,0.055)");
      grad.addColorStop(0.5, "rgba(0,255,163,0.09)");
      grad.addColorStop(0.55,"rgba(0,255,163,0.055)");
      grad.addColorStop(1,   "rgba(0,255,163,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, vy - 80, w, 160);
    }

    // ── Aurora nebula ────────────────────────────────────────────────────
    function drawAurora() {
      const cx1 = w * 0.5  + Math.sin(t * 0.0004) * w * 0.14;
      const cy1 = h * 0.33 + Math.cos(t * 0.0003) * h * 0.07;
      const g1  = ctx.createRadialGradient(cx1, cy1, 0, cx1, cy1, w * 0.55);
      g1.addColorStop(0,   "rgba(139,92,246,0.06)");
      g1.addColorStop(0.5, "rgba(99,102,241,0.03)");
      g1.addColorStop(1,   "rgba(0,0,0,0)");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, w, h);

      const cx2 = w * 0.68 + Math.cos(t * 0.0005) * w * 0.1;
      const cy2 = h * 0.22 + Math.sin(t * 0.0004) * h * 0.06;
      const g2  = ctx.createRadialGradient(cx2, cy2, 0, cx2, cy2, w * 0.38);
      g2.addColorStop(0,   "rgba(0,255,163,0.05)");
      g2.addColorStop(0.6, "rgba(0,200,130,0.02)");
      g2.addColorStop(1,   "rgba(0,0,0,0)");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, w, h);

      const cx3 = w * 0.22 + Math.sin(t * 0.0006) * w * 0.07;
      const cy3 = h * 0.48;
      const g3  = ctx.createRadialGradient(cx3, cy3, 0, cx3, cy3, w * 0.32);
      g3.addColorStop(0,   "rgba(56,189,248,0.04)");
      g3.addColorStop(1,   "rgba(0,0,0,0)");
      ctx.fillStyle = g3;
      ctx.fillRect(0, 0, w, h);
    }

    // ── Particles ────────────────────────────────────────────────────────
    function drawParticles() {
      const parallax = [0.25, 0.55, 1.0];

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10;
        if (p.y > h + 10) p.y = -10;

        const pl = parallax[p.layer];
        const rx = p.x + mouse.x * pl * 20;
        const ry = p.y + mouse.y * pl * 14;

        const breathing = Math.sin(t * 0.0018 + p.pulse) * 0.3 + 0.7;
        const alpha = p.baseAlpha * breathing;

        // Soft glow halo on near layer
        if (p.layer === 2) {
          const glow = ctx.createRadialGradient(rx, ry, 0, rx, ry, p.r * 7);
          glow.addColorStop(0, `hsla(${p.hue},100%,65%,${alpha * 0.45})`);
          glow.addColorStop(1, `hsla(${p.hue},100%,65%,0)`);
          ctx.beginPath();
          ctx.arc(rx, ry, p.r * 7, 0, Math.PI * 2);
          ctx.fillStyle = glow;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(rx, ry, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue},100%,${p.layer === 2 ? 72 : 62}%,${alpha})`;
        ctx.fill();
      });

      // Connections (mid + near only)
      const connectable = particles.filter(p => p.layer >= 1);
      const maxDist = 130;
      for (let i = 0; i < connectable.length; i++) {
        const a  = connectable[i];
        const pl = parallax[a.layer];
        const ax = a.x + mouse.x * pl * 20;
        const ay = a.y + mouse.y * pl * 14;

        for (let j = i + 1; j < connectable.length; j++) {
          const b  = connectable[j];
          const plb = parallax[b.layer];
          const bx = b.x + mouse.x * plb * 20;
          const by = b.y + mouse.y * plb * 14;

          const d = Math.hypot(ax - bx, ay - by);
          if (d < maxDist) {
            const alpha = 0.2 * (1 - d / maxDist);
            const hue   = (a.hue + b.hue) / 2;
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
            ctx.strokeStyle = `hsla(${hue},100%,65%,${alpha})`;
            ctx.lineWidth   = 0.3 + (1 - d / maxDist) * 0.5;
            ctx.stroke();
          }
        }
      }
    }

    // ── Shooting stars ───────────────────────────────────────────────────
    function drawStars() {
      if (t > nextStarTime) {
        const idle = stars.find(s => !s.active);
        if (idle) activateStar(idle);
        nextStarTime = t + 1000 + Math.random() * 2200;
      }

      stars.forEach(s => {
        if (!s.active) return;
        s.x += Math.cos(s.angle) * s.speed;
        s.y += Math.sin(s.angle) * s.speed;

        if (s.alpha < 1)  s.alpha += 0.07;
        else              s.alpha  = Math.max(0, s.alpha - 0.025);

        if (s.x > w + 60 || s.y > h + 60 || (s.alpha <= 0 && s.x > 0)) {
          s.active = false;
          return;
        }

        const tx = s.x - Math.cos(s.angle) * s.len;
        const ty = s.y - Math.sin(s.angle) * s.len;

        const grad = ctx.createLinearGradient(tx, ty, s.x, s.y);
        grad.addColorStop(0,   "rgba(0,255,163,0)");
        grad.addColorStop(0.6, `rgba(0,255,163,${s.alpha * 0.28})`);
        grad.addColorStop(1,   `rgba(255,255,255,${s.alpha * 0.85})`);

        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(s.x, s.y);
        ctx.strokeStyle = grad;
        ctx.lineWidth   = 1.8;
        ctx.stroke();

        // Bright tip dot
        ctx.beginPath();
        ctx.arc(s.x, s.y, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${s.alpha * 0.95})`;
        ctx.fill();
      });
    }

    // ── Pulse rings ──────────────────────────────────────────────────────
    function drawRings() {
      if (t > nextRingTime) {
        rings.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0,
          maxR: 70 + Math.random() * 110,
          alpha: 0.55,
          speed: 0.7 + Math.random() * 0.7,
          hue: Math.random() > 0.5 ? 155 : 270,
        });
        nextRingTime = t + 2200 + Math.random() * 3200;
      }

      for (let i = rings.length - 1; i >= 0; i--) {
        const ring = rings[i];
        ring.r    += ring.speed;
        ring.alpha *= 0.972;

        if (ring.alpha < 0.01 || ring.r > ring.maxR) {
          rings.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(ring.x, ring.y, ring.r, 0, Math.PI * 2);
        ctx.strokeStyle = `hsla(${ring.hue},100%,65%,${ring.alpha * 0.35})`;
        ctx.lineWidth   = 1.2;
        ctx.stroke();

        // Inner fainter second ring
        if (ring.r > 15) {
          ctx.beginPath();
          ctx.arc(ring.x, ring.y, ring.r * 0.6, 0, Math.PI * 2);
          ctx.strokeStyle = `hsla(${ring.hue},100%,65%,${ring.alpha * 0.15})`;
          ctx.lineWidth   = 0.5;
          ctx.stroke();
        }
      }
    }

    // ── Main loop ────────────────────────────────────────────────────────
    function draw() {
      t++;
      ctx.clearRect(0, 0, w, h);

      drawAurora();
      drawGrid();
      drawHorizon();
      drawParticles();
      drawStars();
      drawRings();

      raf = requestAnimationFrame(draw);
    }

    // ── Mouse tracking ───────────────────────────────────────────────────
    function onMouseMove(e: MouseEvent) {
      const rect = canvas!.getBoundingClientRect();
      mouse.x = (e.clientX - rect.left) / w - 0.5;
      mouse.y = (e.clientY - rect.top)  / h - 0.5;
    }

    resize();
    initParticles();
    initStars();
    draw();

    const handleResize = () => { resize(); initParticles(); };
    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", onMouseMove);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    />
  );
}
