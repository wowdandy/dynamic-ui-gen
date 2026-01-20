import React, { useState } from 'react';
import { ChevronRight, ChevronDown } from 'lucide-react';

interface TreeNode {
  id: string;
  label: string;
  icon?: React.ReactNode;
  children?: TreeNode[];
  onClick?: () => void;
}

interface TreeMenuProps {
  data: TreeNode[];
  onNodeClick?: (node: TreeNode) => void;
}

const TreeNodeComponent: React.FC<{
  node: TreeNode;
  level: number;
  onNodeClick?: (node: TreeNode) => void;
}> = ({ node, level, onNodeClick }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const hasChildren = node.children && node.children.length > 0;

  const handleClick = () => {
    if (hasChildren) {
      setIsExpanded(!isExpanded);
    }
    onNodeClick?.(node);
    node.onClick?.();
  };

  return (
    <div>
      <div
        className="flex items-center py-2 px-3 hover:bg-gray-100 cursor-pointer rounded-md"
        style={{ paddingLeft: `${level * 16 + 12}px` }}
        onClick={handleClick}
      >
        {hasChildren && (
          <span className="mr-2">
            {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          </span>
        )}
        {!hasChildren && <span className="w-4 mr-2" />}
        {node.icon && <span className="mr-2">{node.icon}</span>}
        <span className="text-sm text-gray-700">{node.label}</span>
      </div>
      {hasChildren && isExpanded && (
        <div>
          {node.children!.map(child => (
            <TreeNodeComponent
              key={child.id}
              node={child}
              level={level + 1}
              onNodeClick={onNodeClick}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export const TreeMenu: React.FC<TreeMenuProps> = ({ data, onNodeClick }) => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-2">
      {data.map(node => (
        <TreeNodeComponent
          key={node.id}
          node={node}
          level={0}
          onNodeClick={onNodeClick}
        />
      ))}
    </div>
  );
};