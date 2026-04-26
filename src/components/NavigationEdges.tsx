/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ChevronUp, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { NODES, SceneId } from '../types';

interface NavigationEdgesProps {
  currentId: SceneId;
  onNavigate: (dir: 'up' | 'down' | 'left' | 'right') => void;
  isDark?: boolean;
}

export default function NavigationEdges({ currentId, onNavigate }: NavigationEdgesProps) {
  const currentNode = NODES[currentId];

  const navs = [
    { dir: 'up' as const, icon: ChevronUp, style: 'top-0 left-1/2 -translate-x-1/2 flex-col pt-12' },
    { dir: 'down' as const, icon: ChevronDown, style: 'bottom-0 left-1/2 -translate-x-1/2 flex-col-reverse pb-12' },
    { dir: 'left' as const, icon: ChevronLeft, style: 'left-0 top-1/2 -translate-y-1/2 flex-row pl-12' },
    { dir: 'right' as const, icon: ChevronRight, style: 'right-0 top-1/2 -translate-y-1/2 flex-row-reverse pr-12' },
  ];

  return (
    <>
      {navs.map((nav) => {
        const targetId = currentNode.availableDirections[nav.dir];
        if (!targetId) return null;

        const targetNode = NODES[targetId];

        return (
          <motion.div
            key={nav.dir}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.15 }}
            whileHover={{ opacity: 0.85 }}
            onClick={() => onNavigate(nav.dir)}
            className={`fixed z-50 pointer-events-auto flex items-center gap-4 cursor-pointer group transition-all duration-1000 ${nav.style} text-warm-white`}
            id={`nav-${nav.dir}`}
          >
            <div className={`w-4 h-[0.5px] bg-current opacity-40 transition-all duration-700 group-hover:w-8 group-hover:opacity-100 ${nav.dir === 'up' || nav.dir === 'down' ? 'rotate-90 origin-center' : ''}`} />
            <span className="text-[11px] uppercase tracking-[0.18em] font-medium whitespace-nowrap opacity-65 group-hover:opacity-100 transition-all duration-700">
              {targetNode.label}
            </span>
          </motion.div>
        );
      })}
    </>
  );
}
