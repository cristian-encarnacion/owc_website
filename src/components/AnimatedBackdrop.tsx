import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
}

export function AnimatedBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const pointer = {
      x: width * 0.5,
      y: height * 0.28,
      targetX: width * 0.5,
      targetY: height * 0.28,
    };

    const particles: Particle[] = [];
    const particleCount = width < 768 ? 26 : 52;

    const initParticles = () => {
      particles.length = 0;
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.26,
          vy: (Math.random() - 0.5) * 0.26,
          size: Math.random() * 1.6 + 0.8,
          alpha: Math.random() * 0.45 + 0.15,
        });
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    let time = 0;

    const drawFrame = () => {
      time += 0.008;
      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;

      ctx.clearRect(0, 0, width, height);

      // Subtle drifting cobalt aurora waves
      const beam1X = width * 0.5 + Math.cos(time * 0.7) * (width * 0.18);
      const beam1Y = height * 0.22 + Math.sin(time * 0.5) * 60;
      const grad1 = ctx.createRadialGradient(
        beam1X,
        beam1Y,
        0,
        beam1X,
        beam1Y,
        Math.max(width, height) * 0.52
      );
      grad1.addColorStop(0, 'rgba(53, 116, 240, 0.18)');
      grad1.addColorStop(0.45, 'rgba(53, 116, 240, 0.06)');
      grad1.addColorStop(1, 'rgba(13, 15, 20, 0)');
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, width, height);

      const beam2X = width * 0.78 + Math.sin(time * 0.45) * (width * 0.12);
      const beam2Y = height * 0.65 + Math.cos(time * 0.6) * 70;
      const grad2 = ctx.createRadialGradient(
        beam2X,
        beam2Y,
        0,
        beam2X,
        beam2Y,
        Math.max(width, height) * 0.42
      );
      grad2.addColorStop(0, 'rgba(91, 150, 255, 0.11)');
      grad2.addColorStop(0.5, 'rgba(37, 99, 235, 0.03)');
      grad2.addColorStop(1, 'rgba(13, 15, 20, 0)');
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, width, height);

      // Cursor-reactive ambient spotlight
      const pointerGrad = ctx.createRadialGradient(
        pointer.x,
        pointer.y,
        0,
        pointer.x,
        pointer.y,
        360
      );
      pointerGrad.addColorStop(0, 'rgba(91, 150, 255, 0.11)');
      pointerGrad.addColorStop(1, 'rgba(13, 15, 20, 0)');
      ctx.fillStyle = pointerGrad;
      ctx.fillRect(0, 0, width, height);

      // Subtle kinetic coordinate grid
      const gridSize = 64;
      const offsetX = (time * 12) % gridSize;
      const offsetY = (time * 8) % gridSize;
      ctx.strokeStyle = 'rgba(223, 225, 229, 0.035)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = offsetX - gridSize; x < width + gridSize; x += gridSize) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = offsetY - gridSize; y < height + gridSize; y += gridSize) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // Connected subtle developer constellation nodes
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;
        }

        ctx.fillStyle = `rgba(147, 197, 253, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const other = particles[j];
          const dx = p.x - other.x;
          const dy = p.y - other.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 18000) {
            const lineAlpha = (1 - distSq / 18000) * 0.12;
            ctx.strokeStyle = `rgba(91, 150, 255, ${lineAlpha})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();
          }
        }
      }

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <canvas ref={canvasRef} className="h-full w-full block" />
      {/* Subtle radial vignette for crisp contrast */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent_20%,#0d0f14_88%)]" />
    </div>
  );
}
