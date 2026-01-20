import { DndContext, DragOverlay, closestCenter } from '@dnd-kit/core';

export const dndConfig = {
  collisionDetection: closestCenter,
};