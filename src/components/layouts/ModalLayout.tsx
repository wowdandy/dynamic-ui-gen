import React from 'react';
import { ComponentConfig } from '@/types/metadata';
import { X } from 'lucide-react';

interface ModalLayoutProps {
  components: ComponentConfig[];
  renderComponent: (component: ComponentConfig) => React.ReactNode;
  onClose?: () => void;
  isOpen?: boolean;
}

export const ModalLayout: React.FC<ModalLayoutProps> = ({
  components,
  renderComponent,
  onClose,
  isOpen = true,
}) => {
  const headerComponents = components.filter(c => c.zone === 'header');
  const contentComponents = components.filter(c => c.zone === 'content');
  const footerComponents = components.filter(c => c.zone === 'footer');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black bg-opacity-50"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] flex flex-col mx-4">
        {/* Header */}
        {headerComponents.length > 0 && (
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
            <div className="flex-1">
              {headerComponents.map(component => (
                <div key={component.id}>{renderComponent(component)}</div>
              ))}
            </div>
            {onClose && (
              <button
                onClick={onClose}
                className="ml-4 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X size={24} />
              </button>
            )}
          </div>
        )}

        {/* Body (Scrollable) */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {contentComponents.map(component => (
            <div key={component.id} className="mb-4 last:mb-0">
              {renderComponent(component)}
            </div>
          ))}
        </div>

        {/* Footer */}
        {footerComponents.length > 0 && (
          <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 rounded-b-lg">
            <div className="flex justify-end space-x-3">
              {footerComponents.map(component => (
                <div key={component.id}>{renderComponent(component)}</div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};