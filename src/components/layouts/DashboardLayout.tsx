import React from 'react';
import { ComponentConfig } from '@/types/metadata';

interface DashboardLayoutProps {
  components: ComponentConfig[];
  renderComponent: (component: ComponentConfig) => React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  components,
  renderComponent,
}) => {
  const topComponents = components.filter(c => c.zone === 'top');
  const contentComponents = components.filter(c => c.zone === 'content');
  const bottomComponents = components.filter(c => c.zone === 'bottom');

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Top Bar */}
      {topComponents.length > 0 && (
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          {topComponents.map(component => (
            <div key={component.id}>{renderComponent(component)}</div>
          ))}
        </div>
      )}

      {/* Widget Grid */}
      <div className="flex-1 p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {contentComponents.map(component => {
            // Calculate grid column span based on width
            let colSpan = 'col-span-1';
            if (component.width) {
              const widthPercent = parseInt(component.width);
              if (widthPercent >= 100) colSpan = 'col-span-4';
              else if (widthPercent >= 75) colSpan = 'col-span-3';
              else if (widthPercent >= 50) colSpan = 'col-span-2';
            }

            return (
              <div key={component.id} className={colSpan}>
                {renderComponent(component)}
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Panel */}
      {bottomComponents.length > 0 && (
        <div className="bg-white border-t border-gray-200 px-6 py-4">
          {bottomComponents.map(component => (
            <div key={component.id} className="mb-4 last:mb-0">
              {renderComponent(component)}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};