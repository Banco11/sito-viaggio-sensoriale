/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'motion/react';
import { Ripple } from '../types';
import { audioEngine } from '../services/audioService';
import { Sparkles, Wind, Waves } from 'lucide-react';
import ZenBackground from './ZenBackground';

interface ZenExperienceProps {
  lastClick: { x: number, y: number, time: number } | null;
}

export default function ZenExperience({ lastClick }: ZenExperienceProps) {
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const [mode, setMode] = useState<'giardino' | 'onda' | 'presenza'>('giardino');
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
    if (lastClick) {
      addRipple(lastClick.x, lastClick.y, mode === 'onda');
    }
  }, [lastClick, mode]);

  // Custom cursor for smoothness
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springConfig = { damping: 40, stiffness: 400, mass: 0.5 };
  const springX = useSpring(cursorX, springConfig);
  const springY = useSpring(cursorY, springConfig);
  const [cursorScale, setCursorScale] = useState(1);

  useEffect(() => {
    // Loop for ripple animation state and bell trigger
    const interval = setInterval(() => {
      setRipples(prev => 
        prev
          .map(r => {
            // Trigger audio on birth
            if (r.r === 0 && !r.isAura) {
              audioEngine.triggerClickSound('zen');
            }
            return { ...r, r: r.r + 1.5, opacity: r.opacity * 0.98 };
          })
          .filter(r => r.opacity > 0.01)
      );
    }, 16);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    // cursor animation can still be reactive since it's just one element
    cursorX.set(e.clientX);
    cursorY.set(e.clientY);
    
    if (Math.random() > 0.97 && mode === 'onda') {
       addRipple(e.clientX, e.clientY, true);
    }
  };

  const addRipple = (x: number, y: number, isAura = false) => {
    setRipples(prev => [...prev, { x, y, r: 0, opacity: 1, id: Date.now(), isAura }]);
  };

  const handleClick = (e: React.MouseEvent) => {
    setCursorScale(1.5);
    setTimeout(() => setCursorScale(1), 200);
  };

  return (
    <div 
      className="relative w-full h-full cursor-none overflow-hidden" 
      onMouseMove={handleMouseMove}
      onClick={handleClick}
    >
      <ZenBackground 
        mode={mode} 
        ripples={ripples} 
        lastClick={lastClick}
      />
      
      {/* MICRO-CONTROLS */}
      <div className="absolute top-1/2 right-12 -translate-y-1/2 flex flex-col gap-10 pointer-events-auto z-[80]">
        {[
          { id: 'giardino', icon: Sparkles, label: 'Giardino' },
          { id: 'onda', icon: Waves, label: 'Onda' },
          { id: 'presenza', icon: Wind, label: 'Presenza' }
        ].map((item) => (
          <button
            key={item.id}
            onClick={(e) => { e.stopPropagation(); setMode(item.id as any); }}
            className={`flex flex-col items-center gap-3 group transition-all duration-700 ${mode === item.id ? 'opacity-80' : 'opacity-15 hover:opacity-45'}`}
          >
            <item.icon size={14} strokeWidth={1} className="text-warm-white" />
            <span className="text-[11px] uppercase tracking-[0.18em] font-medium text-warm-white absolute right-full mr-6 opacity-0 group-hover:opacity-100 transition-all duration-700 whitespace-nowrap">{item.label}</span>
          </button>
        ))}
      </div>

      {/* CUSTOM CURSOR */}
      <motion.div 
        style={{ 
          x: springX, 
          y: springY, 
          scale: cursorScale 
        }}
        className="fixed top-0 left-0 w-8 h-8 -ml-4 -mt-4 rounded-full border border-warm-white/10 bg-warm-white/[0.02] pointer-events-none z-[100] flex items-center justify-center"
      >
        <div className="w-[1.5px] h-[1.5px] bg-warm-white/30 rounded-full" />
      </motion.div>
    </div>
  );
}
