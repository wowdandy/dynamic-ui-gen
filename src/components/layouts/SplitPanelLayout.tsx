import React, { useState, useRef, useEffect } from 'react';
import { ComponentConfig } from '@/types/metadata';

interface SplitPanelLayoutProps {
  components: ComponentConfig[];
  renderComponent: (component: ComponentConfig) => React.ReactNode;
}

export const SplitPanelLayout: React.FC<SplitPanelLayoutProps> = ({
  components,
  renderComponent,
}) => {
  const leftComponents = components.filter(c => c.zone === 'left');
  const rightComponents = components.filter(c => c.zone === 'right');
  const footerComponents = components.filter(c => c.zone === 'footer');

  const [leftWidth, setLeftWidth] = useState(50); // percentage
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging || !containerRef.current) return;

      const containerRect = containerRef.current.getBoundingClientRect();
      const newLeftWidth =
        ((e.clientX - containerRect.left) / containerRect.width) * 100;

      // Limit to 20-80%
      setLeftWidth(Math.min(Math.max(newLeftWidth, 20), 80));
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  return (
    <div className="flex flex-col h-screen">
      {/* Split Panels */}
      <div ref={containerRef} className="flex flex-1 overflow-hidden">
        {/* Left Panel */}
        <div
          className="bg-white border-r border-gray-200 overflow-y-auto"
          style={{ width: `${leftWidth}%` }}
        >
          <div className="p-6">
            {leftComponents.map(component => (
              <div key={component.id} className="mb-6">
                {renderComponent(component)}
              </div>
            ))}
          </div>
        </div>

        {/* Resizable Splitter */}
        <div
          className={`w-1 bg-gray-300 hover:bg-blue-500 cursor-col-resize transition-colors ${
            isDragging ? 'bg-blue-500' : ''
          }`}
          onMouseDown={() => setIsDragging(true)}
        />

        {/* Right Panel */}
        <div
          className="bg-gray-50 overflow-y-auto"
          style={{ width: `${100 - leftWidth}%` }}
        >
          <div className="p-6">
            {rightComponents.map(component => (
              <div key={component.id} className="mb-6">
                {renderComponent(component)}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Shared Footer */}
      {footerComponents.length > 0 && (
        <footer className="bg-white border-t border-gray-200 px-6 py-4">
          {footerComponents.map(component => (
            <div key={component.id}>{renderComponent(component)}</div>
          ))}
        </footer>
      )}
    </div>
  );
};