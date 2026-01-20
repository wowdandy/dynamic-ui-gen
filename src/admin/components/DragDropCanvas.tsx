import React, { useState } from 'react';
import { DndContext, DragEndEvent, DragOverlay } from '@dnd-kit/core';
import { ScreenMetadata, ComponentConfig } from '@/types/metadata';
import { Trash2, Settings } from 'lucide-react';

interface DragDropCanvasProps {
  metadata: ScreenMetadata;
  onChange: (metadata: ScreenMetadata) => void;
}

export const DragDropCanvas: React.FC<DragDropCanvasProps> = ({
  metadata,
  onChange,
}) => {
  const [selectedComponent, setSelectedComponent] =
    useState<ComponentConfig | null>(null);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) return;

    // Get component type from draggable
    const componentType = active.data.current?.type;
    const zone = over.id as string;

    // Create new component
    const newComponent: ComponentConfig = {
      id: `${componentType}-${Date.now()}`,
      type: componentType,
      zone: zone as any,
      props: {},
    };

    // Add component to metadata
    const updatedComponents = [...metadata.components, newComponent];

    onChange({
      ...metadata,
      components: updatedComponents,
    });
  };

  const handleDeleteComponent = (componentId: string) => {
    const updatedComponents = metadata.components.filter(
      c => c.id !== componentId
    );

    onChange({
      ...metadata,
      components: updatedComponents,
    });
  };

  const renderZone = (zoneName: string) => {
    const zoneComponents = metadata.components.filter(c => c.zone === zoneName);

    return (
      <div
        className="min-h-32 p-4 border-2 border-dashed border-gray-300 rounded-lg bg-gray-50"
        data-zone={zoneName}
      >
        <div className="text-xs text-gray-500 mb-2 uppercase">{zoneName}</div>
        <div className="space-y-2">
          {zoneComponents.map(component => (
            <div
              key={component.id}
              className="p-3 bg-white border border-gray-200 rounded flex items-center justify-between hover:border-blue-500"
            >
              <div>
                <div className="text-sm font-medium">{component.type}</div>
                <div className="text-xs text-gray-500">{component.id}</div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedComponent(component)}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  <Settings size={16} />
                </button>
                <button
                  onClick={() => handleDeleteComponent(component.id)}
                  className="p-1 hover:bg-red-50 text-red-600 rounded"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold mb-4">
          Canvas - {metadata.layout} Layout
        </h2>

        {/* Render zones based on layout */}
        {metadata.layout === 'single-column' && (
          <div className="space-y-4">
            {renderZone('header')}
            {renderZone('content')}
            {renderZone('footer')}
          </div>
        )}

        {metadata.layout === 'two-column' && (
          <div className="space-y-4">
            {renderZone('header')}
            <div className="grid grid-cols-2 gap-4">
              {renderZone('left')}
              {renderZone('right')}
            </div>
            {renderZone('footer')}
          </div>
        )}

        {metadata.layout === 'three-column' && (
          <div className="space-y-4">
            {renderZone('header')}
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-2">{renderZone('left')}</div>
              <div className="col-span-7">{renderZone('center')}</div>
              <div className="col-span-3">{renderZone('right')}</div>
            </div>
            {renderZone('footer')}
          </div>
        )}

        {metadata.layout === 'dashboard' && (
          <div className="space-y-4">
            {renderZone('top')}
            {renderZone('content')}
            {renderZone('bottom')}
          </div>
        )}

        {/* Add other layouts as needed */}
      </div>

      {/* Component Properties Panel */}
      {selectedComponent && (
        <div className="fixed right-0 top-0 h-full w-80 bg-white border-l border-gray-200 shadow-lg p-6 overflow-y-auto">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Component Properties</h3>
            <button
              onClick={() => setSelectedComponent(null)}
              className="text-gray-400 hover:text-gray-600"
            >
              ×
            </button>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">ID</label>
              <input
                type="text"
                value={selectedComponent.id}
                disabled
                className="w-full px-3 py-2 border rounded bg-gray-50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Type</label>
              <input
                type="text"
                value={selectedComponent.type}
                disabled
                className="w-full px-3 py-2 border rounded bg-gray-50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Width</label>
              <input
                type="text"
                value={selectedComponent.width || ''}
                placeholder="e.g., 50%, 300px"
                onChange={e => {
                  const updated = metadata.components.map(c =>
                    c.id === selectedComponent.id
                      ? { ...c, width: e.target.value }
                      : c
                  );
                  onChange({ ...metadata, components: updated });
                }}
                className="w-full px-3 py-2 border rounded"
              />
            </div>
          </div>
        </div>
      )}
    </DndContext>
  );
};