import React from 'react';
import { LayoutType } from '@/types/metadata';

interface LayoutOption {
  type: LayoutType;
  name: string;
  description: string;
  icon: string;
}

const layoutOptions: LayoutOption[] = [
  {
    type: 'single-column',
    name: 'Single Column',
    description: 'Simple vertical layout',
    icon: '▯',
  },
  {
    type: 'two-column',
    name: 'Two Column',
    description: 'Master-detail pattern',
    icon: '▯▯',
  },
  {
    type: 'three-column',
    name: 'Three Column',
    description: 'Sidebar-content-sidebar',
    icon: '▯▯▯',
  },
  {
    type: 'header-content-footer',
    name: 'Header-Content-Footer',
    description: 'Standard page layout',
    icon: '☰',
  },
  {
    type: 'dashboard',
    name: 'Dashboard',
    description: 'Widget grid layout',
    icon: '⊞',
  },
  {
    type: 'modal',
    name: 'Modal',
    description: 'Popup dialog',
    icon: '□',
  },
  {
    type: 'wizard',
    name: 'Wizard',
    description: 'Step-by-step process',
    icon: '→',
  },
  {
    type: 'tab',
    name: 'Tab',
    description: 'Tabbed interface',
    icon: '⎔',
  },
  {
    type: 'split-panel',
    name: 'Split Panel',
    description: 'Resizable panels',
    icon: '◫',
  },
];

interface LayoutSelectorProps {
  selectedLayout: string;
  onLayoutChange: (layout: LayoutType) => void;
}

export const LayoutSelector: React.FC<LayoutSelectorProps> = ({
  selectedLayout,
  onLayoutChange,
}) => {
  return (
    <div>
      <h3 className="text-sm font-semibold text-gray-700 mb-3">
        Select Layout
      </h3>
      <div className="grid grid-cols-2 gap-2">
        {layoutOptions.map(option => (
          <button
            key={option.type}
            onClick={() => onLayoutChange(option.type)}
            className={`p-3 border rounded-lg text-left transition-colors ${
              selectedLayout === option.type
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="text-2xl mb-1">{option.icon}</div>
            <div className="text-xs font-medium text-gray-900">
              {option.name}
            </div>
            <div className="text-xs text-gray-500 mt-1">
              {option.description}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};