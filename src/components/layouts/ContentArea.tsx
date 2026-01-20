import React from 'react';
import { Breadcrumb } from '@/components/common/Breadcrumb';

interface ContentAreaProps {
  children: React.ReactNode;
  breadcrumbs?: Array<{ label: string; path?: string; onClick?: () => void }>;
  title?: string;
  actions?: React.ReactNode;
}

export const ContentArea: React.FC<ContentAreaProps> = ({
  children,
  breadcrumbs,
  title,
  actions,
}) => {
  return (
    <div className="h-full flex flex-col">
      {/* Breadcrumb & Title Bar */}
      {(breadcrumbs || title || actions) && (
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          {breadcrumbs && <Breadcrumb items={breadcrumbs} />}
          {(title || actions) && (
            <div className="flex items-center justify-between mt-2">
              {title && <h2 className="text-2xl font-bold text-gray-900">{title}</h2>}
              {actions && <div className="flex gap-2">{actions}</div>}
            </div>
          )}
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-6">{children}</div>
    </div>
  );
};