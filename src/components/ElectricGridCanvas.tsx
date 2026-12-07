import { useEffect, useRef } from 'react';

interface ElectricGridCanvasProps {
  upRatio: number;
  theme: 'dark' | 'light';
}

interface PulseParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  speed: number;
  isUpBranch: boolean;
  life: number;
  maxLife: number;
}

export function ElectricGridCanvas({ upRatio, theme }: ElectricGridCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const ratioRef = useRef(upRatio);
  const themeRef = useRef(theme);
  const mouseRef = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    ratioRef.current = Math.min(Math.max(upRatio, 0.05), 0.95);
  }, [upRatio]);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const gridSize = 64;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const spawnPulse = (): PulseParticle => {
      const horizontal = Math.random() > 0.45;
      const cols = Math.max(1, Math.floor(width / gridSize));
      const rows = Math.max(1, Math.floor(height / gridSize));
      const speed = 1.4 + Math.random() * 1.9;
      const dir = Math.random() > 0.5 ? 1 : -1;

      return {
        x: horizontal
          ? Math.random() * width
          : Math.floor(Math.random() * (cols + 1)) * gridSize,
        y: horizontal
          ? Math.floor(Math.random() * (rows + 1)) * gridSize
          : Math.random() * height,
        vx: horizontal ? speed * dir : 0,
        vy: horizontal ? 0 : speed * dir,
        length: 34 + Math.random() * 52,
        speed,
        isUpBranch: Math.random() < ratioRef.current,
        life: 0,
        maxLife: 110 + Math.random() * 140,
      };
    };

    const particles: PulseParticle[] = Array.from({ length: 24 }, spawnPulse);

    const onPointerMove = (e: PointerEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };

    const onPointerLeave = () => {
      mouseRef.current.x = -1000;
      mouseRef.current.y = -1000;
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });

    let frameId = 0;

    const drawGrid = (isDark: boolean) => {
      ctx.clearRect(0, 0, width, height);

      // Soft ambient gradient orbs
      const amberGrad = ctx.createRadialGradient(
        width * 0.18,
        height * 0.16,
        0,
        width * 0.18,
        height * 0.16,
        Math.max(width, height) * 0.48
      );
      amberGrad.addColorStop(
        0,
        isDark ? 'rgba(245, 158, 11, 0.11)' : 'rgba(245, 158, 11, 0.08)'
      );
      amberGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = amberGrad;
      ctx.fillRect(0, 0, width, height);

      const cyanGrad = ctx.createRadialGradient(
        width * 0.84,
        height * 0.24,
        0,
        width * 0.84,
        height * 0.24,
        Math.max(width, height) * 0.5
      );
      cyanGrad.addColorStop(
        0,
        isDark ? 'rgba(56, 189, 248, 0.11)' : 'rgba(14, 165, 233, 0.08)'
      );
      cyanGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = cyanGrad;
      ctx.fillRect(0, 0, width, height);

      // Architectural orthogonal circuit grid
      ctx.strokeStyle = isDark
        ? 'rgba(148, 163, 184, 0.06)'
        : 'rgba(15, 23, 42, 0.045)';
      ctx.lineWidth = 1;

      ctx.beginPath();
      for (let x = 0; x <= width; x += gridSize) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, height);
      }
      for (let y = 0; y <= height; y += gridSize) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(width, y + 0.5);
      }
      ctx.stroke();

      // Subtle junction nodes near mouse pointer
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      if (mx > -500 && my > -500) {
        const startX = Math.max(0, Math.floor((mx - 192) / gridSize) * gridSize);
        const endX = Math.min(width, Math.ceil((mx + 192) / gridSize) * gridSize);
        const startY = Math.max(0, Math.floor((my - 192) / gridSize) * gridSize);
        const endY = Math.min(height, Math.ceil((my + 192) / gridSize) * gridSize);

        for (let gx = startX; gx <= endX; gx += gridSize) {
          for (let gy = startY; gy <= endY; gy += gridSize) {
            const dist = Math.hypot(gx - mx, gy - my);
            if (dist < 180) {
              const alpha = (1 - dist / 180) * (isDark ? 0.5 : 0.35);
              ctx.fillStyle = `rgba(245, 158, 11, ${alpha})`;
              ctx.beginPath();
              ctx.arc(gx, gy, 2, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }
    };

    const render = () => {
      const isDark = themeRef.current === 'dark';
      drawGrid(isDark);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life += 1;

        // Randomly turn at grid intersections for organic PCB trace effect
        if (
          Math.random() < 0.025 &&
          (Math.abs(p.x % gridSize) < 2 || Math.abs(p.y % gridSize) < 2)
        ) {
          if (p.vx !== 0) {
            p.x = Math.round(p.x / gridSize) * gridSize;
            p.vy = (Math.random() > 0.5 ? 1 : -1) * p.speed;
            p.vx = 0;
          } else {
            p.y = Math.round(p.y / gridSize) * gridSize;
            p.vx = (Math.random() > 0.5 ? 1 : -1) * p.speed;
            p.vy = 0;
          }
        }

        const progress = p.life / p.maxLife;
        const fade = Math.sin(progress * Math.PI);
        const opacity = Math.max(0, fade) * (isDark ? 0.72 : 0.48);

        const tailX = p.x - (p.vx === 0 ? 0 : Math.sign(p.vx) * p.length);
        const tailY = p.y - (p.vy === 0 ? 0 : Math.sign(p.vy) * p.length);

        const grad = ctx.createLinearGradient(tailX, tailY, p.x, p.y);
        const rgb = p.isUpBranch ? '245, 158, 11' : '56, 189, 248';
        grad.addColorStop(0, `rgba(${rgb}, 0)`);
        grad.addColorStop(0.7, `rgba(${rgb}, ${opacity * 0.5})`);
        grad.addColorStop(1, `rgba(${rgb}, ${opacity})`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.75;
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();

        // Glowing leading spark
        ctx.fillStyle = `rgba(${rgb}, ${Math.min(1, opacity * 1.3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2);
        ctx.fill();

        if (
          p.life >= p.maxLife ||
          p.x < -80 ||
          p.x > width + 80 ||
          p.y < -80 ||
          p.y > height + 80
        ) {
          particles[i] = spawnPulse();
        }
      }

      frameId = requestAnimationFrame(render);
    };

    if (reducedMotion) {
      drawGrid(themeRef.current === 'dark');
    } else {
      frameId = requestAnimationFrame(render);
    }

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-0"
    />
  );
}
