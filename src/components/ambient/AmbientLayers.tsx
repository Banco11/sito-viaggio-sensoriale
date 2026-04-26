import React from 'react';
import { motion } from 'motion/react';

// FORCE_VISIBLE_AMBIENTS is set to true as requested to ensure all layers are clearly visible.
const FORCE_VISIBLE_AMBIENTS = true;

export const BreathPulseLayer = ({ isDebug = false }) => {
  const isForced = isDebug || FORCE_VISIBLE_AMBIENTS;
  const opacity = isForced ? 0.38 : 0.24; 
  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none z-[1]">
      {[...Array(isForced ? 4 : 3)].map((_, i) => (
        <motion.div
          key={i}
          animate={{ 
            scale: [0.96, 1.06, 0.96], 
            opacity: [opacity * 0.4, opacity * 0.8, opacity * 0.4] 
          }}
          transition={{ duration: 12 + i * 2, repeat: Infinity, delay: i * 3, ease: "easeInOut" }}
          className="absolute w-[85vw] h-[85vw] rounded-full border-[2px] border-white/30"
          style={{ filter: 'blur(15px)' }}
        />
      ))}
      <motion.div
        animate={{ 
          scale: [0.98, 1.04, 0.98], 
          opacity: [opacity * 0.6, opacity, opacity * 0.6] 
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="w-[65vw] h-[65vw] bg-white/12 rounded-full blur-[65px]"
      />
    </div>
  );
};

export const CloudSkyLayer = ({ isDebug = false }) => {
  const isForced = isDebug || FORCE_VISIBLE_AMBIENTS;
  const opacity = isForced ? 0.9 : 0.35;
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          animate={{ 
            y: [-150, 150, -150],
            x: [-100, 100, -100],
            scale: [1, 1.8, 1],
            opacity: [opacity * 0.5, opacity, opacity * 0.5]
          }}
          transition={{ duration: 30 + i * 15, repeat: Infinity, ease: "easeInOut", delay: i * 4 }}
          className="absolute bg-white/40 rounded-full blur-[80px]"
          style={{ top: `${-30 + i * 25}%`, left: `${-30 + i * 20}%`, width: '120%', height: '80%' }}
        />
      ))}
    </div>
  );
};

export const HighAirLayer = ({ isDebug = false }) => {
  const isForced = isDebug || FORCE_VISIBLE_AMBIENTS;
  const opacity = isForced ? 0.95 : 0.4;
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          animate={{ x: ['-150%', '250%'], y: [0, (i % 2 ? 30 : -30), 0], opacity: [0, opacity, 0] }}
          transition={{ duration: 40 + i * 10, repeat: Infinity, delay: i * 3, ease: "linear" }}
          className="absolute h-[5px] w-[180%] bg-gradient-to-r from-transparent via-white/80 to-transparent"
          style={{ top: `${5 + i * 6}%`, filter: isForced ? 'none' : 'blur(5px)' }}
        />
      ))}
    </div>
  );
};

export const ConstellationOrbitLayer = ({ isDebug = false }) => {
  const isForced = isDebug || FORCE_VISIBLE_AMBIENTS;
  const opacity = isForced ? 1.0 : 0.9;
  
  const stars = React.useMemo(() => {
    const starCount = isForced ? 100 : 60;
    return [...Array(starCount)].map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      r: isForced ? 3.5 : 1 + Math.random() * 2,
      duration: 4 + Math.random() * 6,
      delay: Math.random() * 10
    }));
  }, [isForced]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <svg className="w-full h-full">
        <defs>
          <filter id="star-glow-lab">
            <feGaussianBlur stdDeviation={isForced ? "1.0" : "2.5"} result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        {stars.map((star) => (
          <motion.circle
            key={star.id} cx={`${star.x}%`} cy={`${star.y}%`} r={star.r}
            fill="white" filter="url(#star-glow-lab)" initial={{ opacity: 0.6 }}
            animate={{ opacity: [0.6, opacity, 0.6], scale: [1, 1.4, 1] }}
            transition={{ duration: star.duration, repeat: Infinity, delay: star.delay }}
          />
        ))}
      </svg>
    </div>
  );
};

export const DivineLightLayer = ({ isDebug = false }) => {
  const isForced = isDebug || FORCE_VISIBLE_AMBIENTS;
  const opacity = isForced ? 0.95 : 0.4;
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(6)].map((_, i) => (
        <motion.div
           key={i}
           animate={{ opacity: [opacity * 0.5, opacity, opacity * 0.5], rotate: [i * 12 - 30, i * 12 - 20, i * 12 - 30], x: [-60, 60, -60] }}
           transition={{ duration: 20 + i * 10, repeat: Infinity, ease: "easeInOut" }}
           className="absolute -top-[50%] left-0 w-full h-[200%] bg-gradient-to-b from-white/40 via-white/20 to-transparent blur-[80px] origin-top"
           style={{ left: `${(i - 2) * 25}%` }}
        />
      ))}
    </div>
  );
};

export const FishShadowLayer = ({ isDebug = false }) => {
  const isForced = isDebug || FORCE_VISIBLE_AMBIENTS;
  const opacity = isForced ? 0.95 : 0.3;
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          animate={{ x: i % 2 === 0 ? ['-50%', '150%'] : ['150%', '-50%'], y: [-30, 30, -30], opacity: [opacity * 0.4, opacity, opacity * 0.4] }}
          transition={{ duration: 25 + i * 10, repeat: Infinity, ease: "easeInOut", delay: i * 4 }}
          className="absolute w-[720px] h-[65px] bg-cyan-400/50 rounded-[100%] blur-[18px]"
          style={{ top: `${15 + i * 10}%` }}
        />
      ))}
    </div>
  );
};

export const DeepSeaLifeLayer = ({ isDebug = false }) => {
  const isForced = isDebug || FORCE_VISIBLE_AMBIENTS;
  const opacity = isForced ? 0.95 : 0.4;

  const particles = React.useMemo(() => {
    const count = isForced ? 60 : 50;
    return [...Array(count)].map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      driftX: (Math.random() - 0.5) * 200,
      duration: 15 + Math.random() * 20,
      delay: Math.random() * 10
    }));
  }, [isForced]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
       {[...Array(4)].map((_, i) => (
         <motion.div 
           key={`beast-${i}`}
           animate={{ x: [-200, 200, -200], y: [-100, 100, -100], opacity: [opacity * 0.3, opacity * 0.7, opacity * 0.3] }}
           transition={{ duration: 80 + i * 40, repeat: Infinity, ease: 'easeInOut' }}
           className="absolute w-[1600px] h-[800px] bg-blue-900/50 blur-[150px] rounded-full"
           style={{ top: `${-10 + i * 35}%`, left: `${-30 + i * 30}%` }}
         />
       ))}
       {particles.map((p) => (
        <motion.div
          key={p.id}
          animate={{ opacity: [opacity * 0.4, opacity, opacity * 0.4], y: [0, -350, 0], x: [0, p.driftX, 0] }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay }}
          className="absolute w-8 h-8 rounded-full bg-cyan-200/60 blur-[6px]"
          style={{ left: `${p.x}%`, top: `${p.y}%` }}
        />
      ))}
    </div>
  );
};

export const LiquidMacroLayer = ({ isDebug = false }) => {
  const isForced = isDebug || FORCE_VISIBLE_AMBIENTS;
  const opacity = isForced ? 0.95 : 0.3;
  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          animate={{ scale: [1, 1.8, 1], rotate: [i * 60, i * 60 + 30, i * 60], opacity: [opacity * 0.5, opacity, opacity * 0.5] }}
          transition={{ duration: 40 + i * 12, repeat: Infinity, ease: "easeInOut", delay: i * 5 }}
          className="absolute w-[700px] h-[700px] rounded-full border-[80px] border-white/30 blur-[45px]"
          style={{ top: `${-15 + i * 20}%`, left: `${-15 + i * 15}%` }}
        />
      ))}
    </div>
  );
};

export const MicroCellLayer = ({ isDebug = false }) => {
  const isForced = isDebug || FORCE_VISIBLE_AMBIENTS;
  const opacity = isForced ? 0.95 : 0.3;

  const cells = React.useMemo(() => {
    const count = isForced ? 50 : 40;
    return [...Array(count)].map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      borderRadius: i % 3 === 0 ? '45% 55% 65% 35%' : '65% 35% 45% 55%'
    }));
  }, [isForced]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {cells.map((cell) => (
        <motion.div
          key={cell.id}
          animate={{ x: [-80, 80, -80], y: [-80, 80, -80], opacity: [opacity * 0.6, opacity, opacity * 0.6], scale: [1, 1.3, 1] }}
          transition={{ duration: 25 + cell.id * 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute w-32 h-32 rounded-full border-[3px] border-white/40 bg-white/20"
          style={{ 
            left: `${cell.x}%`, top: `${cell.y}%`, 
            filter: isForced ? 'blur(4px)' : 'blur(15px)',
            borderRadius: cell.borderRadius
          }}
        />
      ))}
    </div>
  );
};

export const NatureLeavesLayer = ({ isDebug = false }) => {
  const isForced = isDebug || FORCE_VISIBLE_AMBIENTS;
  const opacity = isForced ? 0.95 : 0.35;
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          animate={{ rotate: [-15, 15, -15], y: [-80, 80, -80], opacity: [opacity * 0.5, opacity, opacity * 0.5] }}
          transition={{ duration: 30 + i * 6, repeat: Infinity, ease: "easeInOut", delay: i * 2 }}
          className="absolute w-[700px] h-[1000px] bg-emerald-900/70 blur-[75px]"
          style={{ left: `${-50 + i * 15}%`, top: `${(i % 2) * -40}%`, transformOrigin: 'top center', borderRadius: '40% 60% 40% 60%' }}
        />
      ))}
    </div>
  );
};

export const SonicForestLayer = ({ isDebug = false }) => {
  const isForced = isDebug || FORCE_VISIBLE_AMBIENTS;
  const opacity = isForced ? 0.98 : 0.4;
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(35)].map((_, i) => (
        <motion.div
          key={i}
          animate={{ rotate: [-18, 18, -18], height: ['75%', '120%', '75%'], opacity: [opacity * 0.6, opacity, opacity * 0.6] }}
          transition={{ duration: 12 + i * 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute w-[20px] bg-gradient-to-t from-emerald-900/80 via-emerald-700/50 to-transparent blur-[4px]"
          style={{ left: `${-5 + i * 4.5}%`, bottom: '-25%', transformOrigin: 'bottom center' }}
        />
      ))}
    </div>
  );
};

export const InstrumentLinesLayer = ({ isDebug = false }) => {
  const isForced = isDebug || FORCE_VISIBLE_AMBIENTS;
  const opacity = isForced ? 0.9 : 0.35;
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(35)].map((_, i) => (
        <motion.div
          key={i}
          animate={{ opacity: [opacity * 0.5, opacity, opacity * 0.5], x: [-150, 150, -150] }}
          transition={{ duration: 40 + i * 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute w-full h-[5px] bg-white/70 shadow-[0_0_15px_rgba(255,255,255,0.4)]"
          style={{ top: `${i * 3.2}%`, filter: 'blur(1.0px)' }}
        />
      ))}
    </div>
  );
};

export const WaterRipplesLayer = ({ isDebug = false }) => {
  const isForced = isDebug || FORCE_VISIBLE_AMBIENTS;
  const opacity = isForced ? 0.95 : 0.35;
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(isForced ? 12 : 10)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: [0.5, 4.5], opacity: [0, opacity, 0] }}
          transition={{ duration: 25, repeat: Infinity, delay: i * 4, ease: "easeOut" }}
          className="absolute w-[65vw] h-[65vw] rounded-full border-[9px] border-white/30"
          style={{ left: `${-25 + (i % 5) * 30}%`, top: `${-15 + Math.floor(i / 5) * 45}%`, filter: isForced ? 'blur(10px)' : 'blur(50px)' }}
        />
      ))}
    </div>
  );
};

export const ZenBranchLayer = ({ isDebug = false }) => {
  const isForced = isDebug || FORCE_VISIBLE_AMBIENTS;
  const opacity = isForced ? 0.9 : 0.3;
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          animate={{ rotate: [-6 + i, 6 + i, -6 + i], y: [-30, 30, -30], opacity: [opacity * 0.4, opacity, opacity * 0.4] }}
          transition={{ duration: 60 + i * 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute w-[900px] h-[1300px] bg-black/80 blur-[100px]"
          style={{ top: i % 2 === 0 ? '-25%' : '30%', right: i % 2 === 0 ? '-25%' : '40%', borderRadius: '30% 70% 30% 70%' }}
        />
      ))}
    </div>
  );
};

export const ZenGardenLayer = ({ isDebug = false }) => {
  const isForced = isDebug || FORCE_VISIBLE_AMBIENTS;
  const opacity = isForced ? 0.95 : 0.35;
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(30)].map((_, i) => (
        <div key={i} className="absolute w-full h-[12px] bg-white/40" style={{ top: `${i * 4}%`, filter: isForced ? 'blur(3px)' : 'blur(12px)' }} />
      ))}
      {[...Array(3)].map((_, i) => (
        <motion.div 
          key={`rock-${i}`}
          animate={{ opacity: [opacity * 0.8, opacity * 1.2, opacity * 0.8], x: [-10, 10, -10] }}
          transition={{ duration: 45 + i * 15, repeat: Infinity }}
          className="absolute w-[400px] h-[200px] bg-black/60 blur-[60px] rounded-full"
          style={{ bottom: `${15 + i * 25}%`, left: `${20 + i * 30}%` }}
        />
      ))}
    </div>
  );
};

export const WindChimesVisualLayer = ({ isDebug = false }) => {
  const isForced = isDebug || FORCE_VISIBLE_AMBIENTS;
  const opacity = isForced ? 0.98 : 0.5;
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
       {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          animate={{ rotate: [-4, 4, -4], opacity: [opacity * 0.7, opacity, opacity * 0.7] }}
          transition={{ duration: 25 + i * 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute w-[6px] h-[85%] bg-gradient-to-b from-white/60 via-white/30 to-transparent"
          style={{ left: `${8 + i * 10}%`, top: '-10%' }}
        >
           <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-10 h-40 bg-white/30 blur-[4px] rounded-full" />
        </motion.div>
      ))}
    </div>
  );
};

export const MinimalPresenceLayer = ({ isDebug = false }) => {
  const isForced = isDebug || FORCE_VISIBLE_AMBIENTS;
  const opacity = isForced ? 0.9 : 0.35;
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div
        animate={{ opacity: [opacity * 0.8, opacity, opacity * 0.8], y: [-50, 50, -50] }}
        transition={{ duration: 50, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-0 bg-gradient-to-t from-white/50 to-transparent blur-[140px]"
      />
    </div>
  );
};

export const MapColorMotionLayer = ({ isDebug = false }) => {
  const isForced = isDebug || FORCE_VISIBLE_AMBIENTS;
  const opacity = isForced ? 0.85 : 0.4;
  
  const particles = React.useMemo(() => {
    return [...Array(60)].map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      r: 0.5 + Math.random() * 1.5,
      duration: 5 + Math.random() * 8,
      delay: Math.random() * 10
    }));
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div 
        animate={{ scale: [1, 1.2, 1], x: ['-20%', '20%', '-20%'], y: ['-10%', '10%', '-10%'], opacity: [opacity * 0.6, opacity, opacity * 0.6] }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        className="absolute top-[-20%] left-[-20%] w-[140%] h-[140%] bg-gradient-to-tr from-indigo-800/50 via-transparent to-emerald-800/40 blur-[120px] rounded-full" 
      />
      <motion.div 
        animate={{ rotate: [360, 0], x: ['20%', '-20%', '20%'], y: ['10%', '-10%', '10%'], opacity: [opacity * 0.6, opacity, opacity * 0.6] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-[-20%] right-[-20%] w-[140%] h-[140%] bg-gradient-to-bl from-purple-800/40 via-transparent to-cyan-800/50 blur-[110px] rounded-full" 
      />
      {/* Particles layer */}
      <svg className="absolute inset-0 w-full h-full opacity-30">
        {particles.map((p) => (
          <motion.circle
            key={p.id}
            cx={`${p.x}%`}
            cy={`${p.y}%`}
            r={p.r}
            fill="white"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.1, 0.4, 0.1], scale: [1, 1.5, 1] }}
            transition={{ duration: p.duration, repeat: Infinity, delay: p.delay }}
          />
        ))}
      </svg>
    </div>
  );
};

export const DefaultAmbientLayer = () => (
  <div className="absolute inset-0 flex items-center justify-center opacity-20 overflow-hidden pointer-events-none">
    <motion.div
      animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
      transition={{ duration: 20, repeat: Infinity }}
      className="w-[80vw] h-[80vw] border-2 border-white/20 rounded-full border-dashed"
    />
  </div>
);
