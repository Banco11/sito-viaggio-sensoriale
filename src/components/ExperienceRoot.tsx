/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { motion, useReducedMotion, AnimatePresence } from 'motion/react';
import { NODES, SceneId } from '../types';
import { audioEngine } from '../services/audioService';
import SceneNode from './SceneNode';
import NavigationEdges from './NavigationEdges';
import { SectionAmbientLayer } from './SectionAmbient';
import TypographyLayer from './TypographyLayer';
import MiniMap from './MiniMap';
import GlobalBackground from './FluidBackground';
import AudioControls from './AudioControls';
import { MapOverlay } from './MapOverlay';
import { AnimationLab } from './AnimationLab';
import { usePathfinding } from '../hooks/usePathfinding';

export default function ExperienceRoot() {
  const [activeId, setActiveId] = useState<SceneId>('center');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [isLabOpen, setIsLabOpen] = useState(false);
  const [touchStart, setTouchStart] = useState<{ x: number; y: number } | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { findPath } = usePathfinding();

  const currentNode = NODES[activeId];
  const [lastClick, setLastClick] = useState<{ x: number, y: number, time: number } | null>(null);

  // Smooth camera coordinates for the background
  const cameraX = currentNode.x;
  const cameraY = currentNode.y;

  const handleClick = useCallback((e: React.MouseEvent) => {
    const x = e.clientX;
    const y = e.clientY;
    setLastClick({ x, y, time: Date.now() });
    
    // Trigger FX if enabled in audio engine
    audioEngine.triggerClickSound(activeId);
  }, [activeId]);

  useEffect(() => {
    // Ambience transition
    if (isMapOpen) {
      audioEngine.startAmbienceForSection('map' as any);
    } else {
      audioEngine.startAmbienceForSection(activeId);
    }
  }, [activeId, isMapOpen]);

  const navigate = useCallback((direction: 'up' | 'down' | 'left' | 'right') => {
    if (isTransitioning) return;

    const nextId = NODES[activeId].availableDirections[direction];
    if (nextId) {
      setIsTransitioning(true);
      setActiveId(nextId);
      // Ensure transition state is cleared even if component is busy
      const timer = setTimeout(() => setIsTransitioning(false), 1300);
      return () => clearTimeout(timer);
    }
  }, [activeId, isTransitioning]);

  const navigateAlongPath = useCallback(async (path: SceneId[]) => {
    if (path.length <= 1) return;

    for (let i = 1; i < path.length; i++) {
      const nextId = path[i];
      setIsTransitioning(true);
      setActiveId(nextId);
      await new Promise(resolve => {
        const timer = setTimeout(resolve, 1400);
        return () => clearTimeout(timer);
      });
      setIsTransitioning(false);
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'A' && e.shiftKey) {
        setIsLabOpen(prev => !prev);
        return;
      }

      if (isTransitioning) return;
      switch (e.key) {
        case 'ArrowUp': navigate('up'); break;
        case 'ArrowDown': navigate('down'); break;
        case 'ArrowLeft': navigate('left'); break;
        case 'ArrowRight': navigate('right'); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigate, isTransitioning]);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (isTransitioning) return;
    setTouchStart({ x: e.touches[0].clientX, y: e.touches[0].clientY });
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart || isTransitioning) return;
    const dx = e.changedTouches[0].clientX - touchStart.x;
    const dy = e.changedTouches[0].clientY - touchStart.y;
    
    if (Math.abs(dx) > Math.abs(dy)) {
      if (Math.abs(dx) > 50) navigate(dx > 0 ? 'left' : 'right');
    } else {
      if (Math.abs(dy) > 50) navigate(dy > 0 ? 'up' : 'down');
    }
    setTouchStart(null);
  };

  const nodesArray = useMemo(() => Object.values(NODES), []);

  return (
    <div 
      className="relative w-screen h-screen overflow-hidden transition-colors duration-[2000ms]"
      style={{ backgroundColor: currentNode.bgColor }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onClick={handleClick}
      id="experience-root"
    >
      {/* GLOBAL ATMOSPHERIC BACKGROUND CONTINUUM */}
      <GlobalBackground 
        activeId={activeId}
        cameraX={cameraX}
        cameraY={cameraY}
        lastClick={lastClick}
      />

      {/* SECTION SPECIFIC AMBIENT MOTIFS (Shadows, elements) */}
      <SectionAmbientLayer ambientType={currentNode.ambientType} />

      {/* SPATIAL WORLD CONTAINER (Scene Content) */}
      <motion.div
        animate={{
          x: -currentNode.x * 100 + 'vw',
          y: -currentNode.y * 100 + 'vh',
        }}
        transition={{
          duration: shouldReduceMotion ? 0.3 : 1.3,
          ease: [0.22, 1, 0.36, 1], // Custom elegant ease
        }}
        className="absolute inset-0 w-full h-full will-change-transform z-[1]"
      >
        {nodesArray.map((node) => (
          <SceneNode 
            key={node.id} 
            node={node} 
            isActive={node.id === activeId}
            activeX={currentNode.x}
            activeY={currentNode.y}
            lastClick={lastClick}
          />
        ))}
      </motion.div>

      {/* PERSISTENT UI OVERLAY */}
      <div className="relative z-[5] pointer-events-none h-full w-full flex items-center justify-center overflow-hidden">
        <TypographyLayer 
          title={currentNode.title} 
          messages={currentNode.messages}
          nodeId={activeId}
          isActive={!isTransitioning}
        />

        <NavigationEdges 
          currentId={activeId} 
          onNavigate={navigate} 
        />
        
        <MiniMap 
          currentId={activeId} 
        />

        <div className="fixed bottom-12 left-40 z-[6] pointer-events-auto flex items-center gap-6">
          <motion.button
            whileHover={{ opacity: 1, x: 5 }}
            onClick={() => {
              audioEngine.triggerClickSound(activeId);
              setIsMapOpen(true);
            }}
            className="text-[10px] uppercase tracking-[0.4em] font-medium text-warm-white/40 font-sans cursor-pointer flex items-center gap-3 border-b border-white/5 pb-1"
          >
            Mappa
          </motion.button>
        </div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: (activeId === 'center' || isTransitioning) ? 0 : 0.4 }}
          whileHover={{ opacity: 0.9 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            if (!isTransitioning) {
              audioEngine.triggerClickSound(activeId);
              setActiveId('center');
            }
          }}
          className="fixed bottom-12 right-12 pointer-events-auto text-[11px] uppercase tracking-[0.18em] font-medium text-warm-white/70 transition-all duration-1000 cursor-pointer hover:text-warm-white"
          id="btn-home"
        >
          Ritorna al centro
        </motion.button>

        {/* Crosshair indicator - subtle */}
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 pointer-events-none text-warm-white/5 transition-opacity duration-1000">
          <div className="absolute top-1/2 left-0 w-full h-[0.5px] bg-current" />
          <div className="absolute top-0 left-1/2 w-[0.5px] h-full bg-current" />
        </div>

        {/* Section Indicator */}
        <div className="fixed top-12 left-12 text-[11px] uppercase tracking-[0.18em] font-medium text-warm-white/50 transition-colors duration-1000">
          / {currentNode.label}
        </div>
        
        {/* Global Audio Controls */}
        <AudioControls />

        {/* Animation Lab Link (Discreet) */}
        <div className="fixed top-12 right-80 z-[6] pointer-events-auto">
          <button 
            onClick={() => setIsLabOpen(true)}
            className="text-[8px] uppercase tracking-[0.4em] font-medium text-warm-white/10 hover:text-warm-white/40 transition-colors py-2"
          >
            Visual Lab
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isLabOpen && (
          <AnimationLab isOpen={isLabOpen} onClose={() => setIsLabOpen(false)} />
        )}
        {isMapOpen && (
          <MapOverlay
            isOpen={isMapOpen}
            onClose={() => setIsMapOpen(false)}
            currentId={activeId}
            onNavigate={async (targetId) => {
              if (targetId === activeId) return;
              const path = findPath(activeId, targetId);
              if (path) {
                setIsMapOpen(false);
                await navigateAlongPath(path);
              }
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
