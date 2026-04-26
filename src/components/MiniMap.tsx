/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { NODES, SceneId } from '../types';

interface MiniMapProps {
  currentId: SceneId;
  isDark?: boolean;
}

export default function MiniMap({ currentId }: MiniMapProps) {
  const nodesArray = Object.values(NODES);
  const activeIndex = nodesArray.findIndex(n => n.id === currentId);

  return (
    <div className="fixed bottom-12 left-12 z-50 flex flex-col gap-6 items-center text-warm-white">
      <div className="relative w-20 h-20 bg-transparent">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[0.5px] bg-current opacity-10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-full w-[0.5px] bg-current opacity-10" />
        
        {nodesArray.map((node) => (
          <div
            key={node.id}
            className={`absolute w-0.5 h-0.5 rounded-full transition-all duration-1000 ${
              node.id === currentId
                ? 'scale-[2.5] opacity-90 bg-current shadow-[0_0_10px_rgba(255,255,255,0.6)]'
                : 'opacity-30 bg-current'
            }`}
            style={{
              left: `${50 + (node.x * 18)}%`,
              top: `${50 + (node.y * 18)}%`,
              transform: 'translate(-50%, -50%)',
            }}
          />
        ))}
      </div>
      <div className="text-[11px] uppercase tracking-[0.18em] font-medium transition-colors duration-1000 opacity-50">
        / {activeIndex + 1 < 10 ? `0${activeIndex + 1}` : activeIndex + 1}
      </div>
    </div>
  );
}
