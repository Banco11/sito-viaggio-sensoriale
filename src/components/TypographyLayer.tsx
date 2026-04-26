/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useRotatingMessages } from '../hooks/useRotatingMessages';

interface TypographyLayerProps {
  title: string;
  messages: string[];
  nodeId: string;
  isActive: boolean;
  onInteraction?: () => void;
}

export default function TypographyLayer({ title, messages, nodeId, isActive, onInteraction }: TypographyLayerProps) {
  const { activeMessage, currentIndex, nextMessage } = useRotatingMessages(messages, nodeId, 8500);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    nextMessage();
    if (onInteraction) onInteraction();
  };

  return (
    <div className="relative z-10 flex flex-col items-center justify-center text-center select-none text-warm-white">
      {/* Enhanced legibility veil */}
      <div className="absolute inset-0 -inset-x-40 -inset-y-20 rounded-full blur-[160px] opacity-40 bg-black pointer-events-none transition-opacity duration-1000" />
      
      <AnimatePresence mode="wait">
        <motion.h1
          key={nodeId}
          initial={{ opacity: 0, filter: 'blur(8px)', y: 15 }}
          animate={{ 
            opacity: 1, 
            filter: isActive ? 'blur(0px)' : 'blur(2px)', 
            y: isActive ? 0 : -5 
          }}
          exit={{ opacity: 0, filter: 'blur(8px)' }}
          transition={{ 
            duration: 1.5, 
            ease: [0.16, 1, 0.3, 1]
          }}
          className="mb-10 text-[2.5rem] md:text-[3.2rem] lg:text-[4rem] font-light leading-none tracking-[0.02em] text-white"
          style={{ textShadow: '0 8px 32px rgba(0,0,0,0.15)' }}
        >
          {title}
        </motion.h1>
      </AnimatePresence>
      
      <div 
        className="relative cursor-pointer min-h-[4em] flex flex-col items-center" 
        onClick={handleClick}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={`${nodeId}-${currentIndex}`}
            initial={{ opacity: 0, filter: 'blur(10px)', y: 10 }}
            animate={{ 
              opacity: 0.86, 
              filter: isActive ? 'blur(0px)' : 'blur(2px)', 
              y: isActive ? 0 : -5 
            }}
            exit={{ opacity: 0, filter: 'blur(10px)' }}
            transition={{ 
              duration: 1.2, 
              ease: [0.16, 1, 0.3, 1] 
            }}
            className="max-w-xl text-[15px] md:text-[18px] lg:text-[20px] font-light leading-[1.7] tracking-[0.05em] text-white/90 transition-colors duration-1000 font-montserrat"
          >
            {activeMessage}
          </motion.div>
        </AnimatePresence>

        {/* Discrete indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: isActive ? 0.3 : 0 }}
          transition={{ duration: 1 }}
          className="mt-8 text-[9px] tracking-[0.3em] font-medium opacity-30"
        >
          {currentIndex + 1} / {messages.length}
        </motion.div>
      </div>
    </div>
  );
}
