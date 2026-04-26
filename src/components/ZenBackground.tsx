/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import { Ripple } from '../types';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
}

interface ZenBackgroundProps {
  mode: 'giardino' | 'onda' | 'presenza';
  ripples: Ripple[];
  lastClick: { x: number, y: number, time: number } | null;
}

export default function ZenBackground({ mode, ripples, lastClick }: ZenBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<Particle[]>([]);
  const mouseRef = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  useEffect(() => {
    // Initialize pulviscolo particles - denser and more ethereal
    // We keep these here as they are specific to the Zen foreground experience
    const pCount = 900;
    particles.current = Array.from({ length: pCount }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.1,
      vy: (Math.random() - 0.5) * 0.1,
      size: Math.random() * 0.9 + 0.4,
      opacity: Math.random() * 0.2 + 0.05
    }));
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let animationId: number;

    const draw = () => {
      // CLEAR TRANSPARENT
      ctx.clearRect(0, 0, width, height);
      const time = Date.now() * 0.00015;

      // ZEN LINES LAYER: Raked sand effect
      ctx.strokeStyle = 'rgba(255, 235, 180, 0.08)'; 
      ctx.lineWidth = 0.5;
      const spacing = mode === 'giardino' ? 20 : 35;

      for (let i = -100; i < height + 100; i += spacing) {
        ctx.beginPath();
        for (let j = 0; j < width; j += 15) {
          const wave = Math.sin(j * 0.005 + time) * 4;
          if (j === 0) ctx.moveTo(j, i + wave);
          else ctx.lineTo(j, i + wave);
        }
        ctx.stroke();
      }

      // RIPPLES LAYER
      ripples.forEach(r => {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(255, 249, 240, ${r.opacity * (r.isAura ? 0.08 : 0.15)})`;
        ctx.lineWidth = r.isAura ? 0.5 : 1;
        ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
        ctx.stroke();
        
        if (r.r > 50 && !r.isAura) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(255, 249, 240, ${r.opacity * 0.06})`;
          ctx.arc(r.x, r.y, r.r - 40, 0, Math.PI * 2);
          ctx.stroke();
        }
      });

      // PARTICLES LAYER: High-quality Pulviscolo
      particles.current.forEach(p => {
        // Soft repulsion
        const dx = p.x - mouseRef.current.x;
        const dy = p.y - mouseRef.current.y;
        const distSq = dx * dx + dy * dy;
        const range = 250;
        const rangeSq = range * range;

        if (distSq < rangeSq) {
          const dist = Math.sqrt(distSq);
          const force = (range - dist) * 0.00015;
          p.vx += (dx / dist) * force;
          p.vy += (dy / dist) * force;
        }

        p.vx *= 0.98;
        p.vy *= 0.98;

        p.x += p.vx + Math.sin(time * 10 + p.x) * 0.05;
        p.y += p.vy + Math.cos(time * 10 + p.y) * 0.05;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        const twinkle = 0.5 + Math.sin(time * 40 + p.x * 0.01) * 0.5;
        ctx.fillStyle = `rgba(255, 249, 240, ${p.opacity * twinkle})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // SOFT BLOOM MOUSE (Subtle)
      const lightGrad = ctx.createRadialGradient(
        mouseRef.current.x, mouseRef.current.y, 0,
        mouseRef.current.x, mouseRef.current.y, 400
      );
      lightGrad.addColorStop(0, 'rgba(255, 255, 255, 0.05)');
      lightGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = lightGrad;
      ctx.fillRect(0, 0, width, height);

      animationId = requestAnimationFrame(draw);
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
    };
  }, [mode, ripples]);

  return (
    <div className="absolute inset-0 w-full h-full">
      <canvas ref={canvasRef} className="absolute inset-0 w-screen h-screen z-10" />
    </div>
  );
}
