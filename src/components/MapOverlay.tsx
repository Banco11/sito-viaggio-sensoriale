import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SceneId, NODES } from '../types';
import { X } from 'lucide-react';
import { usePathfinding } from '../hooks/usePathfinding';
import { audioEngine } from '../services/audioService';
import { MapColorMotionLayer } from './ambient/AmbientLayers';

interface MapOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  currentId: SceneId;
  onNavigate: (targetId: SceneId) => void;
}

type Family = 'origin' | 'sky' | 'sea' | 'nature' | 'zen';

const FAMILY_MAP: Record<SceneId, Family> = {
  center: 'origin',
  cosmos: 'sky', high_air: 'sky', constellations: 'sky', divine_light: 'sky',
  abyss: 'sea', deep_abyss: 'sea', the_drop: 'sea', microworld: 'sea',
  nature: 'nature', sonic_forest: 'nature', instruments_air: 'nature', sounding_water: 'nature',
  zen: 'zen', zen_garden: 'zen', wind_chimes: 'zen', presence: 'zen',
};

const FAMILY_COLORS: Record<Family, string> = {
  origin: '#ffffff',
  sky: '#a5f3fc', // cyan-200
  sea: '#93c5fd', // blue-300
  nature: '#86efac', // green-300
  zen: '#fdba74', // orange-300
};

export const MapOverlay: React.FC<MapOverlayProps> = ({ isOpen, onClose, currentId, onNavigate }) => {
  const [hoveredId, setHoveredId] = useState<SceneId | null>(null);
  const [selectedId, setSelectedId] = useState<SceneId | null>(null);
  const { findPath } = usePathfinding();

  const nodesArray = useMemo(() => Object.values(NODES), []);
  
  const displayId = hoveredId || selectedId || currentId;
  const displayNode = NODES[displayId];
  
  const activePath = useMemo(() => {
    const target = hoveredId || selectedId;
    if (!target || target === currentId) return [currentId];
    const path = findPath(currentId, target);
    return path || [currentId];
  }, [currentId, hoveredId, selectedId, findPath]);

  const xCoords = nodesArray.map(n => n.x);
  const yCoords = nodesArray.map(n => n.y);
  const minX = Math.min(...xCoords) - 1;
  const maxX = Math.max(...xCoords) + 1;
  const minY = Math.min(...yCoords) - 1;
  const maxY = Math.max(...yCoords) + 1;
  
  const width = maxX - minX;
  const height = maxY - minY;

  const getPos = (n: { x: number; y: number }) => ({
    x: ((n.x - minX) / width) * 100,
    y: ((n.y - minY) / height) * 100,
  });

  const handleNodeClick = (id: SceneId) => {
    audioEngine.triggerClickSound(id);
    if (selectedId === id) {
      onNavigate(id);
    } else {
      setSelectedId(id);
    }
  };

  const handleMouseEnter = (id: SceneId) => {
    setHoveredId(id);
    // Subtle hover sound
    // audioEngine.triggerClickSound(id, 0, 0); // Optional: could be too noisy
  };

  // Handle ESC key and audio transitions
  useEffect(() => {
    if (isOpen) {
      audioEngine.startAmbienceForSection('map' as any);
    } else {
      audioEngine.startAmbienceForSection(currentId);
    }

    const handleDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleDown);
    return () => {
      window.removeEventListener('keydown', handleDown);
    };
  }, [isOpen, currentId, onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[10] flex items-center justify-center p-8 md:p-16 overflow-hidden"
    >
      {/* Background with fluid chromatic feel */}
      <div className="absolute inset-0 bg-neutral-950/98 backdrop-blur-2xl z-0" />
      <MapColorMotionLayer isDebug={false} />

      <div className="relative w-full h-full max-w-7xl flex flex-col md:flex-row gap-16 items-center justify-between pointer-events-auto">
        
        {/* Left Side: Dynamic Info Section */}
        <div className="w-full md:w-[32%] flex flex-col justify-center gap-10 text-left h-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={displayId}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 10, opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="flex flex-col"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="h-px w-8 bg-white/20" />
                <h2 className="text-[10px] uppercase tracking-[0.6em] text-white/40 font-sans font-medium">
                  {displayId === currentId ? 'Mappa del Viaggio' : `Percorso ${FAMILY_MAP[displayId]}`}
                </h2>
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-sans text-white tracking-tighter leading-[0.85] mb-6 font-light">
                {displayNode.title}
              </h1>

              {displayId !== currentId && activePath.length > 1 && (
                <div className="text-[9px] uppercase tracking-[0.4em] text-white/25 mb-8">
                  Distanza: <span className="text-white/50">{activePath.length - 1} passaggi</span>
                </div>
              )}

              <div className="relative pl-8 border-l border-white/10">
                <p className="text-white/60 font-sans text-lg md:text-xl leading-relaxed italic font-light max-w-sm">
                  "{displayNode.text}"
                </p>
                
                {selectedId === displayId && selectedId !== currentId && (
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="mt-14"
                  >
                    <button 
                      onClick={() => onNavigate(displayId)}
                      className="group flex items-center gap-6 text-white/40 hover:text-white transition-all duration-500"
                    >
                      <span className="text-[10px] uppercase tracking-[0.6em] font-medium">Raggiungi il luogo</span>
                      <div className="flex items-center">
                        <div className="w-12 h-px bg-white/20 group-hover:w-20 group-hover:bg-white/50 transition-all duration-500" />
                        <div className="w-1.5 h-1.5 rounded-full bg-white/20 group-hover:bg-white transition-all ml-[-2px]" />
                      </div>
                    </button>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Legend - Elegant footer */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="grid grid-cols-2 gap-y-6 gap-x-12 max-w-xs mt-auto pt-12"
          >
            {(['sky', 'sea', 'nature', 'zen'] as Family[]).map(f => (
              <div key={f} className="flex flex-col gap-2 group cursor-default">
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: FAMILY_COLORS[f] }} />
                  <span className="text-[9px] uppercase tracking-[0.3em] text-white/20 group-hover:text-white/50 transition-colors capitalize">{f}</span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Map Visualization */}
        <div className="relative flex-1 aspect-square w-full md:w-auto flex items-center justify-center p-4">
          <div className="w-[85%] h-[85%] relative">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 100 100">
              <defs>
                <filter id="glow-small">
                  <feGaussianBlur stdDeviation="1" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Connections */}
              {nodesArray.map(node => {
                const start = getPos(node);
                return (Object.values(node.availableDirections).filter(Boolean) as SceneId[]).map(targetId => {
                  const targetNode = NODES[targetId];
                  const end = getPos(targetNode);
                  
                  const isPartOfPath = activePath.some((id, idx) => 
                    (id === node.id && activePath[idx + 1] === targetId) ||
                    (id === targetId && activePath[idx + 1] === node.id)
                  );

                  return (
                    <motion.line
                      key={`${node.id}-${targetId}`}
                      x1={start.x} y1={start.y}
                      x2={end.x} y2={end.y}
                      stroke="white"
                      strokeWidth="0.12"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ 
                        pathLength: 1, 
                        opacity: isPartOfPath ? 0.7 : 0.06,
                        strokeWidth: isPartOfPath ? 0.35 : 0.12,
                        stroke: isPartOfPath ? FAMILY_COLORS[FAMILY_MAP[displayId]] : "white"
                      }}
                      transition={{ duration: 0.6, ease: "easeInOut" }}
                    />
                  );
                });
              })}

              {/* Nodes */}
              {nodesArray.map(node => {
                const pos = getPos(node);
                const isActive = currentId === node.id;
                const isSelected = selectedId === node.id;
                const isHovered = hoveredId === node.id;
                const isPartOfPath = activePath.includes(node.id);
                const family = FAMILY_MAP[node.id];
                const color = FAMILY_COLORS[family];

                return (
                  <g 
                    key={node.id} 
                    className="cursor-pointer outline-none group"
                    role="button"
                    tabIndex={0}
                    onMouseEnter={() => handleMouseEnter(node.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onClick={() => handleNodeClick(node.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        handleNodeClick(node.id);
                      }
                    }}
                  >
                    <motion.circle
                      cx={pos.x} cy={pos.y}
                      r={isActive ? 1.8 : 1}
                      fill={color}
                      initial={{ scale: 0 }}
                      animate={{ 
                        scale: (isActive || isSelected) ? 1.6 : isHovered ? 1.4 : isPartOfPath ? 1.15 : 1,
                        opacity: (isActive || isSelected || isPartOfPath) ? 1 : isHovered ? 0.9 : 0.15,
                        fill: (isActive || isSelected || isPartOfPath) ? '#ffffff' : color,
                        filter: (isHovered || isSelected || isActive || isPartOfPath) ? `drop-shadow(0 0 8px ${color}88)` : 'none'
                      }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                    />
                    
                    {(isActive || isSelected) && (
                      <motion.circle
                        cx={pos.x} cy={pos.y}
                        r={4.5}
                        fill="none"
                        stroke={isActive ? "white" : color}
                        strokeWidth="0.08"
                        style={{ opacity: 0.2 }}
                        animate={{ scale: [1, 1.8, 1], opacity: [0.1, 0.4, 0.1] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                      />
                    )}

                    {isHovered && (
                      <motion.circle
                         cx={pos.x} cy={pos.y}
                         r={3}
                         fill="none"
                         stroke={color}
                         strokeWidth="0.05"
                         initial={{ scale: 0.8, opacity: 0 }}
                         animate={{ scale: 1.2, opacity: 0.4 }}
                      />
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Close Button UI */}
        <button
          onClick={onClose}
          className="absolute top-0 right-0 p-8 text-white/30 hover:text-white transition-all duration-500 group flex items-center gap-6"
        >
          <span className="text-[10px] uppercase tracking-[0.5em] font-medium opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
            Esci dalla mappa
          </span>
          <div className="p-2 border border-white/0 group-hover:border-white/10 rounded-full transition-all">
            <X size={22} strokeWidth={1} />
          </div>
        </button>
      </div>
    </motion.div>
  );
};
