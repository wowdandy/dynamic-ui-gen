import React, { useEffect, useState } from 'react';
import { ScreenMetadata, ComponentConfig } from '@/types/metadata';
import { ComponentRegistry, LayoutRegistry } from './ComponentRegistry';
import { MetadataParser } from '../parser/MetadataParser';
import { registerBasicComponents } from './registerComponents';
import { DataService } from '@/services/dataService';

interface DynamicRendererProps {
  metadata: ScreenMetadata;
  onError?: (error: Error) => void;
}

// Register basic components on module load
registerBasicComponents();

export const DynamicRenderer: React.FC<DynamicRendererProps> = ({
  metadata,
  onError,
}) => {
  const [parsedMetadata, setParsedMetadata] = useState<ScreenMetadata | null>(
    null
  );
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    try {
      const parsed = MetadataParser.parse(metadata);
      setParsedMetadata(parsed);
      setError(null);
    } catch (err: any) {
      setError(err);
      onError?.(err);
    }
  }, [metadata, onError]);

  const renderComponent = (component: ComponentConfig): React.ReactNode => {
    // Check if component should be visible
    if (component.visible === false) {
      return null;
    }

    // Get component from registry
    const Component = ComponentRegistry.get(component.type);

    if (!Component) {
      console.warn(`Component type "${component.type}" not found in registry`);
      return (
        <div className="p-4 border border-red-300 bg-red-50 rounded">
          <p className="text-red-600">
            Unknown component type: {component.type}
          </p>
        </div>
      );
    }

    // Render children if they exist
    const children = component.children
      ? component.children.map(child => (
          <React.Fragment key={child.id}>
            {renderComponent(child)}
          </React.Fragment>
        ))
      : undefined;

    const [componentData, setComponentData] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (component.dataSource) {
        setLoading(true);
        DataService.fetchData(component.dataSource)
            .then(data => {
            setComponentData(data);
            setLoading(false);
            })
            .catch(err => {
            console.error('Failed to fetch data:', err);
            setLoading(false);
            });
        }
    }, [component.dataSource]);

    // Merge props
    const componentProps = {
      ...component.props,
      id: component.id,
      data: componentData, // 페칭된 데이터 전달
      loading, // 로딩 상태 전달
      className: component.className,
      style: component.style,
      disabled: component.disabled,
      children,
    };

    return <Component key={component.id} {...componentProps} />;
  };

  // Error fallback
  if (error) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="max-w-md p-6 bg-white border border-red-300 rounded-lg shadow-sm">
          <h2 className="text-xl font-bold text-red-600 mb-2">
            Rendering Error
          </h2>
          <p className="text-gray-700">{error.message}</p>
        </div>
      </div>
    );
  }

  // Loading state
  if (!parsedMetadata) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading screen...</p>
        </div>
      </div>
    );
  }

  // Get layout component
  const LayoutComponent = LayoutRegistry[parsedMetadata.layout];

  if (!LayoutComponent) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="max-w-md p-6 bg-white border border-red-300 rounded-lg shadow-sm">
          <h2 className="text-xl font-bold text-red-600 mb-2">Layout Error</h2>
          <p className="text-gray-700">
            Unknown layout type: {parsedMetadata.layout}
          </p>
        </div>
      </div>
    );
  }

  // Render layout with components
  return (
    <LayoutComponent
      components={parsedMetadata.components}
      renderComponent={renderComponent}
      {...parsedMetadata.settings}
    />
  );
};