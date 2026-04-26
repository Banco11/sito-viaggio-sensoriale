import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { audioEngine } from '../services/audioService';

export default function AudioControls() {
  const [musicActive, setMusicActive] = useState(audioEngine.isMusicActive);
  const [ambienceActive, setAmbienceActive] = useState(audioEngine.isAmbienceActive);
  const [hoverMusic, setHoverMusic] = useState(false);
  const [hoverAmbience, setHoverAmbience] = useState(false);

  const handleToggleMusic = async (e: React.MouseEvent) => {
    e.stopPropagation();
    await audioEngine.toggleMusic();
    setMusicActive(audioEngine.isMusicActive);
  };

  const handleToggleAmbience = async (e: React.MouseEvent) => {
    e.stopPropagation();
    await audioEngine.toggleAmbience();
    setAmbienceActive(audioEngine.isAmbienceActive);
  };

  return (
    <div className="fixed top-12 right-12 z-[100] pointer-events-auto flex items-center gap-8 font-sans">
      {/* MUSIC CONTROL */}
      <button
        onClick={handleToggleMusic}
        onMouseEnter={() => setHoverMusic(true)}
        onMouseLeave={() => setHoverMusic(false)}
        className="group relative flex flex-col items-end cursor-pointer"
        id="control-music"
      >
        <span className="text-[9px] uppercase tracking-[0.4em] text-white/30 mb-1 group-hover:text-white/60 transition-colors">
          Musica
        </span>
        <span className={`text-[11px] uppercase tracking-[0.2em] font-medium transition-all duration-700 ${
          musicActive ? 'text-white' : 'text-white/40'
        }`}>
          {musicActive ? (hoverMusic ? 'disattiva musica' : 'musica attiva') : 'attiva musica'}
        </span>
        {musicActive && (
          <motion.div 
            layoutId="music-active-indicator"
            className="absolute -bottom-1 right-0 w-8 h-[1px] bg-white/40"
          />
        )}
      </button>

      {/* AMBIENCE CONTROL */}
      <button
        onClick={handleToggleAmbience}
        onMouseEnter={() => setHoverAmbience(true)}
        onMouseLeave={() => setHoverAmbience(false)}
        className="group relative flex flex-col items-end cursor-pointer"
        id="control-ambience"
      >
        <span className="text-[9px] uppercase tracking-[0.4em] text-white/30 mb-1 group-hover:text-white/60 transition-colors">
          Ambienti / FX
        </span>
        <span className={`text-[11px] uppercase tracking-[0.2em] font-medium transition-all duration-700 ${
          ambienceActive ? 'text-white' : 'text-white/40'
        }`}>
          {ambienceActive ? (hoverAmbience ? 'disattiva ambienti' : 'ambienti attivi') : 'attiva ambienti'}
        </span>
        {ambienceActive && (
          <motion.div 
            layoutId="ambience-active-indicator"
            className="absolute -bottom-1 right-0 w-8 h-[1px] bg-white/40"
          />
        )}
      </button>
    </div>
  );
}
