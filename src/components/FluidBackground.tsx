/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useMemo, memo } from 'react';
import { SceneId, NODES } from '../types';

interface FluidBlob {
  x: number;
  y: number;
  r: number;
  color: string;
  vx: number;
  vy: number;
  phase: number;
  speed: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
  z: number; // depth layer: 1 (near), 2 (mid), 3 (far)
}

interface InteractionRipple {
  x: number;
  y: number;
  r: number;
  maxR: number;
  opacity: number;
}

interface ThemeConfig {
  base: string;
  colors: string[];
  particleColor: string;
  particleCount: number;
  speedFactor: number;
  blur: number;
  blend: GlobalCompositeOperation;
}

const THEMES: Record<SceneId, ThemeConfig> = {
  center: {
    base: '#020e0a',
    colors: ['#041d15', '#02120b', '#06291d', '#031a13', '#010e0a', '#02120e'],
    particleColor: 'rgba(150, 255, 200, 0.4)',
    particleCount: 2400,
    speedFactor: 0.2,
    blur: 160,
    blend: 'screen'
  },
  // CIELO
  cosmos: {
    base: '#010810',
    colors: ['#051221', '#030c18', '#0a2342', '#041020', '#01060c', '#020b15'],
    particleColor: 'rgba(160, 210, 255, 0.5)',
    particleCount: 3000,
    speedFactor: 0.35,
    blur: 180,
    blend: 'screen'
  },
  high_air: {
    base: '#010c1a',
    colors: ['#021a36', '#011022', '#042850', '#01152a', '#000c19', '#032142'],
    particleColor: 'rgba(180, 220, 255, 0.6)',
    particleCount: 2800,
    speedFactor: 0.4,
    blur: 170,
    blend: 'screen'
  },
  constellations: {
    base: '#0d011a',
    colors: ['#1a0236', '#100122', '#280450', '#15012a', '#0c0019', '#210342'],
    particleColor: 'rgba(210, 180, 255, 0.7)',
    particleCount: 4000,
    speedFactor: 0.3,
    blur: 190,
    blend: 'screen'
  },
  divine_light: {
    base: '#011a1a',
    colors: ['#023636', '#012222', '#045050', '#012a2a', '#001919', '#034242'],
    particleColor: 'rgba(180, 255, 255, 0.8)',
    particleCount: 3500,
    speedFactor: 0.45,
    blur: 200,
    blend: 'screen'
  },
  // MARE
  abyss: {
    base: '#000508',
    colors: ['#000c14', '#00080c', '#001a2d', '#00060e', '#000406', '#000b12'],
    particleColor: 'rgba(140, 220, 255, 0.45)',
    particleCount: 3000,
    speedFactor: 0.18,
    blur: 170,
    blend: 'screen'
  },
  deep_abyss: {
    base: '#000812',
    colors: ['#001024', '#000612', '#001a3d', '#000a18', '#00040a', '#001328'],
    particleColor: 'rgba(100, 180, 255, 0.4)',
    particleCount: 3500,
    speedFactor: 0.15,
    blur: 180,
    blend: 'screen'
  },
  the_drop: {
    base: '#001212',
    colors: ['#002424', '#001212', '#003d3d', '#001818', '#000a0a', '#002828'],
    particleColor: 'rgba(100, 255, 255, 0.5)',
    particleCount: 2500,
    speedFactor: 0.2,
    blur: 160,
    blend: 'screen'
  },
  microworld: {
    base: '#001208',
    colors: ['#002410', '#001206', '#003d18', '#00180a', '#000a04', '#002812'],
    particleColor: 'rgba(120, 255, 180, 0.4)',
    particleCount: 4000,
    speedFactor: 0.25,
    blur: 140,
    blend: 'screen'
  },
  // NATURA
  nature: {
    base: '#0a0a04',
    colors: ['#12140a', '#0d0f05', '#1a1c0d', '#090b04', '#050602', '#0f1107'],
    particleColor: 'rgba(230, 255, 180, 0.35)',
    particleCount: 2250,
    speedFactor: 0.25,
    blur: 150,
    blend: 'screen'
  },
  sonic_forest: {
    base: '#081200',
    colors: ['#102400', '#061200', '#183d00', '#0a1800', '#040a00', '#122800'],
    particleColor: 'rgba(180, 255, 100, 0.3)',
    particleCount: 2600,
    speedFactor: 0.22,
    blur: 160,
    blend: 'screen'
  },
  instruments_air: {
    base: '#121200',
    colors: ['#242400', '#121200', '#3d3d00', '#181800', '#0a0a00', '#282800'],
    particleColor: 'rgba(255, 255, 120, 0.4)',
    particleCount: 2000,
    speedFactor: 0.28,
    blur: 150,
    blend: 'screen'
  },
  sounding_water: {
    base: '#120800',
    colors: ['#241000', '#120600', '#3d1800', '#180a00', '#0a0400', '#281200'],
    particleColor: 'rgba(255, 180, 100, 0.4)',
    particleCount: 2400,
    speedFactor: 0.26,
    blur: 140,
    blend: 'screen'
  },
  // ZEN
  zen: {
    base: '#0d0702',
    colors: ['#1a0e05', '#140b03', '#2b1b0e', '#130902', '#090401', '#211408'],
    particleColor: 'rgba(255, 210, 160, 0.3)',
    particleCount: 1800,
    speedFactor: 0.15,
    blur: 120,
    blend: 'screen'
  },
  zen_garden: {
    base: '#120a00',
    colors: ['#241400', '#120a00', '#3d2400', '#180f00', '#0a0600', '#281a00'],
    particleColor: 'rgba(255, 230, 200, 0.35)',
    particleCount: 1500,
    speedFactor: 0.12,
    blur: 130,
    blend: 'screen'
  },
  wind_chimes: {
    base: '#120600',
    colors: ['#240c00', '#120600', '#3d1400', '#180800', '#0a0400', '#280f00'],
    particleColor: 'rgba(255, 200, 150, 0.5)',
    particleCount: 2000,
    speedFactor: 0.18,
    blur: 110,
    blend: 'screen'
  },
  presence: {
    base: '#100804',
    colors: ['#201008', '#100804', '#351810', '#150a06', '#080402', '#25120a'],
    particleColor: 'rgba(255, 180, 140, 0.3)',
    particleCount: 3000,
    speedFactor: 0.1,
    blur: 140,
    blend: 'screen'
  }
};

interface GlobalBackgroundProps {
  activeId: SceneId;
  cameraX: number; // in screen units (0, 1, -1)
  cameraY: number;
  lastClick: { x: number, y: number, time: number } | null;
}

const GlobalBackground = ({ activeId, cameraX, cameraY, lastClick }: GlobalBackgroundProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const blobs = useRef<FluidBlob[]>([]);
  const baseParticles = useRef<Particle[]>([]);
  const ripples = useRef<InteractionRipple[]>([]);
  const mouseRef = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  const smoothMouse = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });

  // Use refs to track prop changes without restarting the main animation loop
  const configRef = useRef({ activeId, cameraX, cameraY });
  useEffect(() => {
    configRef.current = { activeId, cameraX, cameraY };
  }, [activeId, cameraX, cameraY]);
  
  // Interpolated values for current frame
  const backgroundColor = useRef<string>(THEMES[activeId].base);
  const particleColor = useRef<string>(THEMES[activeId].particleColor);

  // Track mouse without re-renders
  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  // Handle Click Ripples
  useEffect(() => {
    if (lastClick) {
      ripples.current.push({
        x: lastClick.x,
        y: lastClick.y,
        r: 0,
        maxR: 500,
        opacity: 0.4
      });
    }
  }, [lastClick]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const initEntities = () => {
      // Initialize blobs for ALL nodes in a global grid
      const allBlobs: FluidBlob[] = [];
      
      Object.keys(NODES).forEach((id) => {
        const node = NODES[id as SceneId];
        const theme = THEMES[id as SceneId];
        
        theme.colors.forEach((color, i) => {
          allBlobs.push({
            // Place blobs relative to their node position
            x: node.x * width + Math.random() * width,
            y: node.y * height + Math.random() * height,
            r: Math.random() * (width * 0.6) + width * 0.4,
            color,
            vx: (Math.random() - 0.5) * theme.speedFactor * 0.3,
            vy: (Math.random() - 0.5) * theme.speedFactor * 0.3,
            phase: Math.random() * Math.PI * 2,
            speed: 0.0001 + Math.random() * 0.0003
          });
        });
      });
      
      blobs.current = allBlobs;

      // Particles: Fine global carpet
      baseParticles.current = Array.from({ length: 3000 }, () => {
        const layer = Math.random();
        let z = 2;
        let size = Math.random() * 0.8 + 0.6;
        let alpha = Math.random() * 0.4 + 0.15;

        if (layer > 0.85) {
          z = 1;
          size = Math.random() * 1.2 + 1.2;
          alpha = Math.random() * 0.5 + 0.2;
        } else if (layer < 0.2) {
          z = 3;
          size = Math.random() * 0.5 + 0.4;
          alpha = Math.random() * 0.2 + 0.05;
        }

        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * (0.15 / z),
          vy: (Math.random() - 0.5) * (0.15 / z),
          size,
          alpha,
          phase: Math.random() * Math.PI * 2,
          z
        };
      }).sort((a, b) => b.z - a.z);
    };

    initEntities();

    let animationId: number;
    let time = 0;

    // Smoothed camera for visual stability
    const smoothCam = { x: configRef.current.cameraX, y: configRef.current.cameraY };

    const render = () => {
      time += 0.0008;
      const { cameraX: targetX, cameraY: targetY, activeId: currentId } = configRef.current;

      // Interpolate smooth camera
      smoothCam.x += (targetX - smoothCam.x) * 0.06;
      smoothCam.y += (targetY - smoothCam.y) * 0.06;

      // Smoothly interpolate theme colors
      const targetTheme = THEMES[currentId];
      // Simple base color flash correction: we'll use hex for now but ideally convert to RBG
      // For now, let's just use the ref directly to avoid flash
      ctx.fillStyle = targetTheme.base;
      ctx.fillRect(0, 0, width, height);

      // 2. GLOBAL FLUID CONTINUUM
      ctx.save();
      ctx.globalCompositeOperation = 'screen'; 
      ctx.filter = `blur(160px)`;

      const camPX = smoothCam.x * width;
      const camPY = smoothCam.y * height;

      blobs.current.forEach(b => {
        b.x += b.vx + Math.sin(time * 0.3 + b.phase) * 0.2;
        b.y += b.vy + Math.cos(time * 0.3 + b.phase) * 0.2;

        const drawX = b.x - camPX;
        const drawY = b.y - camPY;

        const margin = b.r * 2;
        if (drawX > -margin && drawX < width + margin && drawY > -margin && drawY < height + margin) {
          ctx.fillStyle = b.color;
          ctx.beginPath();
          const rPulse = b.r * (1 + Math.sin(time * 0.15 + b.phase) * 0.08);
          ctx.arc(drawX, drawY, rPulse, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      ctx.restore();

      // 3. NANOPARTICLES
      ctx.save();
      baseParticles.current.forEach(p => {
        const speedMult = p.z === 1 ? 1.4 : (p.z === 3 ? 0.7 : 1);
        p.x += (p.vx + Math.sin(time * 1.5 + p.phase) * 0.12) * speedMult;
        p.y += (p.vy + Math.cos(time * 1.5 + p.phase) * 0.12) * speedMult;

        // Wrap around viewport
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;
        if (p.y < -20) p.y = height + 20;
        if (p.y > height + 20) p.y = -20;

        const twinkle = 0.4 + Math.sin(time * (12 + p.z * 3) + p.phase) * 0.6;
        const alpha = p.alpha * twinkle;
        
        ctx.fillStyle = targetTheme.particleColor.replace(/[\d.]+\)$/g, `${alpha})`);

        ctx.beginPath();
        if (p.z === 3) ctx.rect(p.x, p.y, p.size, p.size);
        else ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();

      // 4. RIPPLES
      ctx.save();
      ripples.current.forEach((r, i) => {
        r.r += 2.5;
        r.opacity *= 0.985;
        if (r.opacity < 0.01) {
          ripples.current.splice(i, 1);
          return;
        }
        ctx.strokeStyle = `rgba(255,255,255,${r.opacity * 0.4})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.restore();

      animationId = requestAnimationFrame(render);
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initEntities();
    };

    window.addEventListener('resize', handleResize);
    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
    };
  }, []); // Run ONLY once on mount

  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden select-none pointer-events-none z-0">
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full"
        style={{ transform: 'translateZ(0)' }}
      />
      <div className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-[0.08] z-[5]">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat" />
      </div>
      <div className="absolute inset-0 pointer-events-none z-[6] transition-opacity duration-[3000ms] opacity-40" 
           style={{ background: 'radial-gradient(circle, transparent 20%, black 140%)' }} />
    </div>
  );
};

export default memo(GlobalBackground);
