import React, { useState } from 'react';
import { ComponentConfig } from '@/types/metadata';

interface TabLayoutProps {
  components: ComponentConfig[];
  renderComponent: (component: ComponentConfig) => React.ReactNode;
}

export const TabLayout: React.FC<TabLayoutProps> = ({
  components,
  renderComponent,
}) => {
  const headerComponents = components.filter(c => c.zone === 'header');
  const contentComponents = components.filter(c => c.zone === 'content');
  const footerComponents = components.filter(c => c.zone === 'footer');

  const [activeTab, setActiveTab] = useState(0);

  // Extract tab information from components
  const tabs = contentComponents.map((component, index) => ({
    id: component.id,
    label: component.props?.title || `Tab ${index + 1}`,
    component,
  }));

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

      {/* Tab Navigation */}
      <div className="bg-white border-b border-gray-200">
        <div className="px-6">
          <nav className="flex space-x-8">
            {tabs.map((tab, index) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(index)}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === index
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Tab Content */}
      <main className="flex-1 bg-gray-50">
        <div className="px-6 py-6">
          {tabs[activeTab] && (
            <div className="bg-white rounded-lg shadow-sm p-6">
              {renderComponent(tabs[activeTab].component)}
            </div>
          )}
        </div>
      </main>

      {/* Common Footer */}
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