import { useCallback } from 'react';
import { SceneId, NODES } from '../types';

export const usePathfinding = () => {
  const findPath = useCallback((start: SceneId, end: SceneId): SceneId[] | null => {
    if (start === end) return [start];

    const queue: { id: SceneId; path: SceneId[] }[] = [{ id: start, path: [start] }];
    const visited = new Set<SceneId>([start]);

    while (queue.length > 0) {
      const { id, path } = queue.shift()!;

      const neighbors = NODES[id].availableDirections;
      const neighborIds = Object.values(neighbors).filter(Boolean) as SceneId[];

      for (const nextId of neighborIds) {
        if (nextId === end) return [...path, end];
        if (!visited.has(nextId)) {
          visited.add(nextId);
          queue.push({ id: nextId, path: [...path, nextId] });
        }
      }
    }

    return null;
  }, []);

  return { findPath };
};
