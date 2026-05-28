'use client';

import { useEffect, useRef } from 'react';

export default function ParticleGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let mouseX = canvas.width / 2;
    let mouseY = canvas.height / 2;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener('resize', resize);

    // Grid particles
    const spacing = 50;
    const particles: { x: number; y: number; baseX: number; baseY: number; size: number }[] = [];

    const initParticles = () => {
      particles.length = 0;
      const cols = Math.ceil(canvas.width / spacing) + 1;
      const rows = Math.ceil(canvas.height / spacing) + 1;

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          particles.push({
            x: i * spacing,
            y: j * spacing,
            baseX: i * spacing,
            baseY: j * spacing,
            size: Math.random() * 1.5 + 0.5,
          });
        }
      }
    };

    initParticles();

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw connections and particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Mouse interaction — subtle repulsion
        const dx = mouseX - p.baseX;
        const dy = mouseY - p.baseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const maxDist = 150;

        if (dist < maxDist) {
          const force = (maxDist - dist) / maxDist;
          p.x = p.baseX - dx * force * 0.15;
          p.y = p.baseY - dy * force * 0.15;
        } else {
          p.x += (p.baseX - p.x) * 0.08;
          p.y += (p.baseY - p.y) * 0.08;
        }

        // Draw connections to nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const connDist = Math.sqrt((p.x - p2.x) ** 2 + (p.y - p2.y) ** 2);

          if (connDist < spacing * 1.5) {
            const alpha = (1 - connDist / (spacing * 1.5)) * 0.08;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(51, 119, 214, ${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }

        // Draw particle
        const distToMouse = Math.sqrt((mouseX - p.x) ** 2 + (mouseY - p.y) ** 2);
        const glow = distToMouse < maxDist ? (1 - distToMouse / maxDist) * 0.6 : 0;
        const alpha = 0.15 + glow;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size + glow * 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(51, 119, 214, ${alpha})`;
        ctx.fill();
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: 0.6 }}
    />
  );
}
