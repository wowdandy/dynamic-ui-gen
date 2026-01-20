import React from 'react';
import { ComponentConfig } from '@/types/metadata';

interface ThreeColumnLayoutProps {
  components: ComponentConfig[];
  renderComponent: (component: ComponentConfig) => React.ReactNode;
}

export const ThreeColumnLayout: React.FC<ThreeColumnLayoutProps> = ({
  components,
  renderComponent,
}) => {
  const headerComponents = components.filter(c => c.zone === 'header');
  const leftComponents = components.filter(c => c.zone === 'left');
  const centerComponents = components.filter(c => c.zone === 'center');
  const rightComponents = components.filter(c => c.zone === 'right');
  const footerComponents = components.filter(c => c.zone === 'footer');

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

      {/* Three Column Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar (20%) */}
        <aside className="w-1/5 bg-white border-r border-gray-200 overflow-y-auto">
          <div className="p-4">
            {leftComponents.map(component => (
              <div key={component.id} className="mb-4">
                {renderComponent(component)}
              </div>
            ))}
          </div>
        </aside>

        {/* Center Content (55%) */}
        <main className="flex-1 bg-gray-50 overflow-y-auto">
          <div className="p-6">
            {centerComponents.map(component => (
              <div key={component.id} className="mb-6">
                {renderComponent(component)}
              </div>
            ))}
          </div>
        </main>

        {/* Right Sidebar (25%) */}
        <aside className="w-1/4 bg-white border-l border-gray-200 overflow-y-auto">
          <div className="p-4">
            {rightComponents.map(component => (
              <div key={component.id} className="mb-4">
                {renderComponent(component)}
              </div>
            ))}
          </div>
        </aside>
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