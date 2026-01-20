import React from 'react';

interface CardProps {
  title?: string;
  value?: string | number;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
  children?: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({
  title,
  value,
  change,
  trend,
  children,
  className = '',
}) => {
  return (
    <div
      className={`bg-white rounded-lg shadow-sm border border-gray-200 p-6 ${className}`}
    >
      {title && (
        <h3 className="text-sm font-medium text-gray-500 mb-2">{title}</h3>
      )}
      
      {value && (
        <div className="flex items-baseline justify-between">
          <p className="text-3xl font-bold text-gray-900">{value}</p>
          {change && (
            <span
              className={`text-sm font-medium ${
                trend === 'up'
                  ? 'text-green-600'
                  : trend === 'down'
                  ? 'text-red-600'
                  : 'text-gray-600'
              }`}
            >
              {change}
            </span>
          )}
        </div>
      )}
      
      {children && <div className="mt-4">{children}</div>}
    </div>
  );
};