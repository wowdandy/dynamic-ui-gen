import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ScreenService } from '@/services/screenService';
import { Screen } from '@/types/metadata';
import { DynamicRenderer } from '@/engine/renderer/DynamicRenderer';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';
import { ContentArea } from '@/components/layouts/ContentArea';

export const DynamicScreenPage: React.FC = () => {
  const { screenId } = useParams<{ screenId: string }>();
  const [screen, setScreen] = useState<Screen | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (screenId) {
      loadScreen(screenId);
    }
  }, [screenId]);

  const loadScreen = async (id: string) => {
    try {
      setLoading(true);
      const data = await ScreenService.getScreen(id);
      setScreen(data);
    } catch (err: any) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading screen...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="max-w-md p-6 bg-white border border-red-300 rounded-lg shadow-sm">
          <h2 className="text-xl font-bold text-red-600 mb-2">Error</h2>
          <p className="text-gray-700">{error.message}</p>
        </div>
      </div>
    );
  }

  if (!screen) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-gray-600">Screen not found</p>
      </div>
    );
  }

  return (
    <ContentArea
      breadcrumbs={[
        { label: 'Screens', path: '/screens' },
        { label: screen.screen_name },
      ]}
    >
      <ErrorBoundary>
        <DynamicRenderer metadata={screen.metadata} />
      </ErrorBoundary>
    </ContentArea>
  );
};