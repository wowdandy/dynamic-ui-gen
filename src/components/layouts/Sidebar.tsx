import React, { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';

export interface SidebarItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  path?: string;
  children?: SidebarItem[];
  onClick?: () => void;
}

interface SidebarProps {
  items: SidebarItem[];
  onItemClick?: (item: SidebarItem) => void;
  collapsed?: boolean;
}

const SidebarItemComponent: React.FC<{
  item: SidebarItem;
  level: number;
  onItemClick?: (item: SidebarItem) => void;
  collapsed?: boolean;
}> = ({ item, level, onItemClick, collapsed }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const hasChildren = item.children && item.children.length > 0;

  const handleClick = () => {
    if (hasChildren) {
      setIsExpanded(!isExpanded);
    }
    if (item.onClick) {
      item.onClick();
    }
    if (onItemClick) {
      onItemClick(item);
    }
  };

  return (
    <div>
      <button
        onClick={handleClick}
        className="w-full flex items-center gap-2 px-4 py-2 hover:bg-gray-100 text-left"
        style={{ paddingLeft: `${level * 16 + 16}px` }}
      >
        {hasChildren && !collapsed && (
          <span className="text-gray-400">
            {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          </span>
        )}
        {item.icon && <span>{item.icon}</span>}
        {!collapsed && <span className="flex-1">{item.label}</span>}
      </button>
      {hasChildren && isExpanded && !collapsed && (
        <div>
          {item.children!.map(child => (
            <SidebarItemComponent
              key={child.id}
              item={child}
              level={level + 1}
              onItemClick={onItemClick}
              collapsed={collapsed}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export const Sidebar: React.FC<SidebarProps> = ({
  items,
  onItemClick,
  collapsed = false,
}) => {
  return (
    <div className="bg-white border-r border-gray-200 h-full overflow-y-auto">
      {items.map(item => (
        <SidebarItemComponent
          key={item.id}
          item={item}
          level={0}
          onItemClick={onItemClick}
          collapsed={collapsed}
        />
      ))}
    </div>
  );
};