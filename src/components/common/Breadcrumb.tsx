import React from 'react';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  path?: string;
  onClick?: () => void;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  showHome?: boolean;
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({
  items,
  showHome = true,
}) => {
  return (
    <nav className="flex items-center space-x-2 text-sm">
      {showHome && (
        <>
          <button className="text-gray-500 hover:text-gray-700">
            <Home size={16} />
          </button>
          <ChevronRight size={16} className="text-gray-400" />
        </>
      )}
      {items.map((item, index) => (
        <React.Fragment key={index}>
          {index === items.length - 1 ? (
            <span className="text-gray-900 font-medium">{item.label}</span>
          ) : (
            <>
              <button
                onClick={item.onClick}
                className="text-gray-500 hover:text-gray-700"
              >
                {item.label}
              </button>
              <ChevronRight size={16} className="text-gray-400" />
            </>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};