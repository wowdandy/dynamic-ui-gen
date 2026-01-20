import React from 'react';

interface ActionBarProps {
  primaryActions?: React.ReactNode;
  secondaryActions?: React.ReactNode;
  sticky?: boolean;
}

export const ActionBar: React.FC<ActionBarProps> = ({
  primaryActions,
  secondaryActions,
  sticky = true,
}) => {
  return (
    <div
      className={`bg-white border-t border-gray-200 px-6 py-4 flex items-center justify-between ${
        sticky ? 'sticky bottom-0' : ''
      }`}
    >
      {/* Secondary Actions (Left) */}
      <div className="flex gap-2">{secondaryActions}</div>

      {/* Primary Actions (Right) */}
      <div className="flex gap-2">{primaryActions}</div>
    </div>
  );
};