import React from 'react';
import { ComponentConfig } from '@/types/metadata';

interface SingleColumnLayoutProps {
  components: ComponentConfig[];
  renderComponent: (component: ComponentConfig) => React.ReactNode;
}

export const SingleColumnLayout: React.FC<SingleColumnLayoutProps> = ({
  components,
  renderComponent,
}) => {
  const headerComponents = components.filter(c => c.zone === 'header');
  const contentComponents = components.filter(c => c.zone === 'content');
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

      {/* Content */}
      <main className="flex-1 px-6 py-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          {contentComponents.map(component => (
            <div key={component.id} className="mb-6">
              {renderComponent(component)}
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      {footerComponents.length > 0 && (
        <footer className="bg-white border-t border-gray-200 px-6 py-4">
          <div className="max-w-4xl mx-auto">
            {footerComponents.map(component => (
              <div key={component.id}>{renderComponent(component)}</div>
            ))}
          </div>
        </footer>
      )}
    </div>
  );
};