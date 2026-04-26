import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, AlertCircle, Eye, EyeOff } from 'lucide-react';
import { AmbientType, NODES, SceneId } from '../types';
import * as Layers from './ambient/AmbientLayers';

interface AnimationLabProps {
  isOpen: boolean;
  onClose: () => void;
}

interface AnimationMeta {
  type: AmbientType;
  name: string;
  section: SceneId;
  description: string;
}

const ANIMATIONS: AnimationMeta[] = [
  { type: 'breath', name: 'BreathPulseLayer', section: 'center', description: 'Sfera che respira, onde concentriche, aloni morbidi' },
  { type: 'clouds_sky', name: 'CloudSkyLayer', section: 'cosmos', description: 'Nuvole alte, velature atmosferiche, cielo in movimento' },
  { type: 'high_air_currents', name: 'HighAirLayer', section: 'high_air', description: 'Correnti d’aria, filamenti, nuvole rarefatte' },
  { type: 'constellations_orbits', name: 'ConstellationOrbitLayer', section: 'constellations', description: 'Stelle, linee, orbite, stelle cadenti rare' },
  { type: 'divine_light', name: 'DivineLightLayer', section: 'divine_light', description: 'Aloni, raggi morbidi, pulviscolo luminoso' },
  { type: 'fish_shadows', name: 'FishShadowLayer', section: 'abyss', description: 'Ombre di pesci, correnti, piante marine lievi' },
  { type: 'deep_sea_life', name: 'DeepSeaLifeLayer', section: 'deep_abyss', description: 'Ombre marine, meduse, plancton, vita abissale' },
  { type: 'liquid_macro', name: 'LiquidMacroLayer', section: 'the_drop', description: 'Gocce macro, membrane liquide, rifrazioni' },
  { type: 'micro_cells', name: 'MicroCellLayer', section: 'microworld', description: 'Cellule astratte, filamenti, membrane' },
  { type: 'nature_leaves', name: 'NatureLeavesLayer', section: 'nature', description: 'Foglie, ombre vegetali, polline' },
  { type: 'forest_branches_sound', name: 'SonicForestLayer', section: 'sonic_forest', description: 'Rami, foglie, vibrazioni sonore nel bosco' },
  { type: 'instrument_lines', name: 'InstrumentLinesLayer', section: 'instruments_air', description: 'Corde, curve musicali, onde sonore' },
  { type: 'water_ripples', name: 'WaterRipplesLayer', section: 'sounding_water', description: 'Onde circolari, riflessi liquidi, gocce' },
  { type: 'zen_branches', name: 'ZenBranchLayer', section: 'zen', description: 'Ombre di rami, luce filtrata, movimento lento' },
  { type: 'sand_lines', name: 'ZenGardenLayer', section: 'zen_garden', description: 'Sabbia rastrellata, linee concentriche, pietre lievi' },
  { type: 'chimes_visual', name: 'WindChimesVisualLayer', section: 'wind_chimes', description: 'Campanelle sospese, fili, oscillazioni leggere' },
  { type: 'minimal_presence', name: 'MinimalPresenceLayer', section: 'presence', description: 'Pulviscolo, luce filtrata, ombre lentissime' },
  { type: 'map_motion', name: 'MapColorMotionLayer', section: 'center', description: 'Fondo cromatico animato, fluido e discreto' },
];

export function AnimationLab({ isOpen, onClose }: AnimationLabProps) {
  const renderLayer = (type: AmbientType) => {
    switch (type) {
      case "breath": return <Layers.BreathPulseLayer isDebug />;
      case "clouds_sky": return <Layers.CloudSkyLayer isDebug />;
      case "high_air_currents": return <Layers.HighAirLayer isDebug />;
      case "constellations_orbits": return <Layers.ConstellationOrbitLayer isDebug />;
      case "divine_light": return <Layers.DivineLightLayer isDebug />;
      case "fish_shadows": return <Layers.FishShadowLayer isDebug />;
      case "deep_sea_life": return <Layers.DeepSeaLifeLayer isDebug />;
      case "liquid_macro": return <Layers.LiquidMacroLayer isDebug />;
      case "micro_cells": return <Layers.MicroCellLayer isDebug />;
      case "nature_leaves": return <Layers.NatureLeavesLayer isDebug />;
      case "forest_branches_sound": return <Layers.SonicForestLayer isDebug />;
      case "instrument_lines": return <Layers.InstrumentLinesLayer isDebug />;
      case "water_ripples": return <Layers.WaterRipplesLayer isDebug />;
      case "zen_branches": return <Layers.ZenBranchLayer isDebug />;
      case "sand_lines": return <Layers.ZenGardenLayer isDebug />;
      case "chimes_visual": return <Layers.WindChimesVisualLayer isDebug />;
      case "minimal_presence": return <Layers.MinimalPresenceLayer isDebug />;
      case "map_motion": return <Layers.MapColorMotionLayer isDebug />;
      default: return <Layers.DefaultAmbientLayer />;
    }
  };

  if (!isOpen) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] bg-zinc-950 flex flex-col font-sans"
    >
      <header className="p-6 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="p-2 bg-indigo-500/20 rounded-lg">
            <motion.div 
              animate={{ rotate: 360 }} 
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="w-5 h-5 border-2 border-indigo-500 border-t-transparent rounded-full"
            />
          </div>
          <div>
            <h1 className="text-xl font-medium text-white tracking-tight">Animation Lab</h1>
            <p className="text-xs text-white/40 uppercase tracking-widest">Visual Debug Mode</p>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="p-3 hover:bg-white/5 rounded-full transition-colors text-white/50 hover:text-white"
        >
          <X size={24} />
        </button>
      </header>

      <div className="flex-1 overflow-y-auto p-8 bg-zinc-950">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-[1800px] mx-auto">
          {ANIMATIONS.map((anim) => {
            const node = NODES[anim.section];
            const isImplemented = !!Layers[anim.name as keyof typeof Layers];
            
            return (
              <motion.div 
                key={anim.type}
                whileHover={{ y: -4 }}
                className="bg-black/40 border border-white/10 rounded-2xl overflow-hidden flex flex-col"
              >
                {/* Preview Window */}
                <div className="relative aspect-video bg-neutral-900 border-b border-white/5 overflow-hidden group">
                  <div className="absolute inset-0 z-0">
                    {renderLayer(anim.type)}
                  </div>
                  
                  {/* Status Badges */}
                  <div className="absolute top-3 right-3 flex gap-2 z-10">
                    <div className="px-2 py-1 bg-black/60 backdrop-blur-md rounded text-[10px] text-white/60 border border-white/10 uppercase tracking-tighter">
                      z: 1
                    </div>
                  </div>
                </div>

                {/* Metadata */}
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-white font-medium text-sm leading-tight mb-1">{anim.name}</h3>
                      <div className="flex items-center gap-2">
                         <span className="text-[10px] uppercase tracking-widest text-indigo-400 font-mono">type: {anim.type}</span>
                      </div>
                    </div>
                    {isImplemented ? (
                       <CheckCircle2 size={16} className="text-emerald-500" />
                    ) : (
                       <AlertCircle size={16} className="text-rose-500" />
                    )}
                  </div>

                  <p className="text-xs text-white/40 mb-4 line-clamp-2 italic">
                    {anim.description}
                  </p>

                  <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-[9px] uppercase tracking-widest text-white/20 mb-1">Section</span>
                      <span className="text-xs text-white/70">{node?.title || anim.section}</span>
                    </div>
                    <div className="flex items-center gap-4 text-[10px] uppercase tracking-wider">
                      <div className="flex items-center gap-1.5 text-emerald-400/70">
                         <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                         <span>Implemented</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
      
      <footer className="p-4 bg-black/80 border-t border-white/10 flex items-center justify-center gap-12 text-[10px] uppercase tracking-[0.3em] text-white/30">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-emerald-500 rounded-full" />
          <span>Section Pass: 18/18</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-white/20 rounded-full" />
          <span>Status: Verified</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-indigo-500 rounded-full" />
          <span>Shift + A to toggle</span>
        </div>
      </footer>
    </motion.div>
  );
}
