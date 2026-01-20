import React from 'react';
import { Search, Bell, Settings, User } from 'lucide-react';

interface TopNavBarProps {
  title?: string;
  showSearch?: boolean;
  onSearch?: (term: string) => void;
  notifications?: number;
  actions?: React.ReactNode;
}

export const TopNavBar: React.FC<TopNavBarProps> = ({
  title,
  showSearch = true,
  onSearch,
  notifications = 0,
  actions,
}) => {
  const [searchTerm, setSearchTerm] = React.useState('');

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    onSearch?.(e.target.value);
  };

  return (
    <div className="h-16 bg-white border-b border-gray-200 flex items-center px-6">
      {/* Title */}
      {title && <h1 className="text-xl font-semibold text-gray-900 mr-6">{title}</h1>}

      {/* Search */}
      {showSearch && (
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={18}
            />
            <input
              type="text"
              value={searchTerm}
              onChange={handleSearch}
              placeholder="Search..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      )}

      {/* Spacer */}
      <div className="flex-1" />

      {/* Actions */}
      {actions && <div className="mr-4">{actions}</div>}

      {/* Notifications */}
      <button className="relative p-2 hover:bg-gray-100 rounded-lg mr-2">
        <Bell size={20} />
        {notifications > 0 && (
          <span className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
            {notifications}
          </span>
        )}
      </button>

      {/* Settings */}
      <button className="p-2 hover:bg-gray-100 rounded-lg mr-2">
        <Settings size={20} />
      </button>

      {/* User Menu */}
      <button className="p-2 hover:bg-gray-100 rounded-lg">
        <User size={20} />
      </button>
    </div>
  );
};