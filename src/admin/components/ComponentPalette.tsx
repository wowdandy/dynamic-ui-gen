import React from 'react';
import { ComponentType } from '@/types/metadata';
import { useDraggable } from '@dnd-kit/core';

interface ComponentInfo {
  type: ComponentType;
  name: string;
  icon: string;
  category: string;
}

const components: ComponentInfo[] = [
  { type: 'Header', name: 'Header', icon: '☰', category: 'Layout' },
  { type: 'Footer', name: 'Footer', icon: '▬', category: 'Layout' },
  { type: 'FormGroup', name: 'Form', icon: '📝', category: 'Common' },
  { type: 'DataTable', name: 'Table', icon: '⊞', category: 'Common' },
  { type: 'Card', name: 'Card', icon: '▢', category: 'Common' },
  { type: 'TreeMenu', name: 'Tree Menu', icon: '⋮', category: 'Common' },
  { type: 'Breadcrumb', name: 'Breadcrumb', icon: '→', category: 'Common' },
  { type: 'Input', name: 'Input', icon: '▭', category: 'Form' },
  { type: 'Select', name: 'Select', icon: '▼', category: 'Form' },
  { type: 'Button', name: 'Button', icon: '▯', category: 'Form' },
  { type: 'Chart', name: 'Chart', icon: '📊', category: 'Data' },
];

const DraggableComponent: React.FC<{ component: ComponentInfo }> = ({
  component,
}) => {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: component.type,
    data: component,
  });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
      }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className="p-3 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 cursor-move transition-colors"
    >
      <div className="text-2xl mb-1">{component.icon}</div>
      <div className="text-xs font-medium text-gray-900">{component.name}</div>
    </div>
  );
};

export const ComponentPalette: React.FC = () => {
  const categories = Array.from(new Set(components.map(c => c.category)));

  return (
    <div>
      <h3 className="text-sm font-semibold text-gray-700 mb-3">
        Components
      </h3>
      {categories.map(category => (
        <div key={category} className="mb-4">
          <h4 className="text-xs font-medium text-gray-500 mb-2">{category}</h4>
          <div className="grid grid-cols-2 gap-2">
            {components
              .filter(c => c.category === category)
              .map(component => (
                <DraggableComponent key={component.type} component={component} />
              ))}
          </div>
        </div>
      ))}
    </div>
  );
};