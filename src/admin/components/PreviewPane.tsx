import React from 'react';
import { ScreenMetadata } from '@/types/metadata';
import { DynamicRenderer } from '@/engine/renderer/DynamicRenderer';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';

interface PreviewPaneProps {
  metadata: ScreenMetadata;
}

export const PreviewPane: React.FC<PreviewPaneProps> = ({ metadata }) => {
  return (
    <div className="p-4">
      <h3 className="font-semibold mb-4">Live Preview</h3>
      <div className="border border-gray-300 rounded-lg overflow-hidden">
        <div className="bg-gray-100 px-4 py-2 border-b border-gray-300 flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <div className="bg-white" style={{ height: '600px', overflow: 'auto' }}>
          <ErrorBoundary>
            <DynamicRenderer metadata={metadata} />
          </ErrorBoundary>
        </div>
      </div>
    </div>
  );
};