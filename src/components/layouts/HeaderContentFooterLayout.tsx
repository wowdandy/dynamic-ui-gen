import React from 'react';
import { ComponentConfig } from '@/types/metadata';

interface HeaderContentFooterLayoutProps {
  components: ComponentConfig[];
  renderComponent: (component: ComponentConfig) => React.ReactNode;
}

export const HeaderContentFooterLayout: React.FC<HeaderContentFooterLayoutProps> = ({
  components,
  renderComponent,
}) => {
  const headerComponents = components.filter(c => c.zone === 'header');
  const contentComponents = components.filter(c => c.zone === 'content');
  const footerComponents = components.filter(c => c.zone === 'footer');

  return (
    <div className="flex flex-col h-screen">
      {/* Global Header */}
      {headerComponents.length > 0 && (
        <header className="bg-white border-b border-gray-200 shadow-sm">
          <div className="px-6 py-4">
            {headerComponents.map(component => (
              <div key={component.id}>{renderComponent(component)}</div>
            ))}
          </div>
        </header>
      )}

      {/* Scrollable Content */}
      <main className="flex-1 overflow-y-auto bg-gray-50">
        <div className="container mx-auto px-6 py-6">
          {contentComponents.map(component => (
            <div key={component.id} className="mb-6">
              {renderComponent(component)}
            </div>
          ))}
        </div>
      </main>

      {/* Sticky Footer */}
      {footerComponents.length > 0 && (
        <footer className="bg-white border-t border-gray-200 shadow-lg sticky bottom-0">
          <div className="px-6 py-4">
            {footerComponents.map(component => (
              <div key={component.id}>{renderComponent(component)}</div>
            ))}
          </div>
        </footer>
      )}
    </div>
  );
};