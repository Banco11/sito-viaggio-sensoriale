/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { SceneNode as SceneNodeType } from '../types';
import TypographyLayer from './TypographyLayer';
import ZenExperience from './ZenExperience';

interface SceneNodeProps {
  node: SceneNodeType;
  isActive: boolean;
  activeX: number;
  activeY: number;
  lastClick: { x: number, y: number, time: number } | null;
  key?: React.Key;
}

export default function SceneNode({ node, isActive, activeX, activeY, lastClick }: SceneNodeProps) {
  const isDark = node.theme === 'light';
  
  // Parallax calculations
  const parallaxX = (node.x - activeX) * 20; 
  const parallaxY = (node.y - activeY) * 20;

  const isZenPath = ['zen', 'zen_garden', 'wind_chimes', 'presence'].includes(node.id);

  return (
    <div 
      className="absolute w-screen h-screen overflow-hidden"
      style={{
        left: `${node.x * 100}vw`,
        top: `${node.y * 100}vh`,
      }}
    >
      {/* BACKGROUND LAYER - Content specific (like Zen Lines) */}
      <motion.div 
        animate={{ x: parallaxX, y: parallaxY }}
        transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 w-full h-full"
      >
        {isZenPath && (
          <ZenExperience lastClick={lastClick} />
        )}
      </motion.div>

      {/* ATMOSPHERIC BLOOM / LIGHT LAYER */}
      {!isActive && (
        <motion.div
           animate={{ 
             x: parallaxX * 1.5, 
             y: parallaxY * 1.5,
             opacity: 0.3
           }}
           transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
           className="absolute inset-0 w-full h-full pointer-events-none mix-blend-screen"
           style={{
             background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.05) 0%, transparent 70%)'
           }}
         />
      )}
    </div>
  );
}
