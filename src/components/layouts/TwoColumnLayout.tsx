import React from 'react';
import { ComponentConfig } from '@/types/metadata';

interface TwoColumnLayoutProps {
  components: ComponentConfig[];
  renderComponent: (component: ComponentConfig) => React.ReactNode;
}

export const TwoColumnLayout: React.FC<TwoColumnLayoutProps> = ({
  components,
  renderComponent,
}) => {
  const headerComponents = components.filter(c => c.zone === 'header');
  const leftComponents = components.filter(c => c.zone === 'left');
  const rightComponents = components.filter(c => c.zone === 'right');
  const footerComponents = components.filter(c => c.zone === 'footer');

  // Calculate widths
  const leftWidth = leftComponents[0]?.width || '40%';
  const rightWidth = rightComponents[0]?.width || '60%';

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      {headerComponents.length > 0 && (
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          {headerComponents.map(component => (
            <div key={component.id}>{renderComponent(component)}</div>
          ))}
        </header>
      )}

      {/* Two Column Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Column */}
        <div
          className="border-r border-gray-200 bg-white overflow-y-auto"
          style={{ width: leftWidth }}
        >
          <div className="p-4">
            {leftComponents.map(component => (
              <div key={component.id} className="mb-4">
                {renderComponent(component)}
              </div>
            ))}
          </div>
        </div>

        {/* Right Column */}
        <div
          className="bg-gray-50 overflow-y-auto"
          style={{ width: rightWidth }}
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

      {/* Footer */}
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