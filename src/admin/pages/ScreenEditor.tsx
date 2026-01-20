import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ScreenService } from '@/services/screenService';
import { Screen, ScreenMetadata, LayoutType } from '@/types/metadata';
import { LayoutSelector } from '@/admin/components/LayoutSelector';
import { ComponentPalette } from '@/admin/components/ComponentPalette';
import { DragDropCanvas } from '@/admin/components/DragDropCanvas';
import { PreviewPane } from '@/admin/components/PreviewPane';
import { Save, Eye, Code, X } from 'lucide-react';

export const ScreenEditor: React.FC = () => {
  const { screenId } = useParams<{ screenId: string }>();
  const navigate = useNavigate();
  const isNew = screenId === 'new';

  const [screen, setScreen] = useState<Partial<Screen>>({
    screen_name: '',
    screen_id: '',
    layout_type: 'single-column',
    tenant_id: 1,
    metadata: {
      screen_id: '',
      layout: 'single-column',
      components: [],
    },
  });

  const [showPreview, setShowPreview] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isNew && screenId) {
      loadScreen(screenId);
    }
  }, [screenId, isNew]);

  const loadScreen = async (id: string) => {
    try {
      const data = await ScreenService.getScreen(id);
      setScreen(data);
    } catch (error) {
      console.error('Failed to load screen:', error);
    }
  };

  const handleSave = async () => {
    try {
      setSaving(true);

      if (isNew) {
        await ScreenService.createScreen({
          tenant_id: screen.tenant_id!,
          screen_name: screen.screen_name!,
          screen_id: screen.screen_id!,
          layout_type: screen.layout_type!,
          metadata: screen.metadata!,
          description: screen.description,
        });
      } else {
        await ScreenService.updateScreen(screenId!, {
          screen_name: screen.screen_name,
          layout_type: screen.layout_type,
          metadata: screen.metadata,
          description: screen.description,
        });
      }

      navigate('/admin/screens');
    } catch (error) {
      console.error('Failed to save screen:', error);
      alert('Failed to save screen');
    } finally {
      setSaving(false);
    }
  };

  const handleLayoutChange = (layout: LayoutType) => {
    setScreen(prev => ({
      ...prev,
      layout_type: layout,
      metadata: {
        ...prev.metadata!,
        layout: layout as any,
      },
    }));
  };

  const handleMetadataChange = (metadata: ScreenMetadata) => {
    setScreen(prev => ({
      ...prev,
      metadata,
    }));
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/admin/screens')}
              className="p-2 hover:bg-gray-100 rounded"
            >
              <X size={20} />
            </button>
            <div>
              <h1 className="text-xl font-bold text-gray-900">
                {isNew ? 'Create New Screen' : 'Edit Screen'}
              </h1>
              <input
                type="text"
                placeholder="Screen Name"
                value={screen.screen_name}
                onChange={e =>
                  setScreen(prev => ({ ...prev, screen_name: e.target.value }))
                }
                className="text-sm text-gray-600 border-none focus:outline-none focus:ring-0 p-0"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowCode(!showCode)}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
            >
              <Code size={18} />
              {showCode ? 'Hide' : 'Show'} Code
            </button>
            <button
              onClick={() => setShowPreview(!showPreview)}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
            >
              <Eye size={18} />
              Preview
            </button>
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
            >
              <Save size={18} />
              {saving ? 'Saving...' : 'Save'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Layout & Components */}
        <aside className="w-80 bg-white border-r border-gray-200 overflow-y-auto">
          <div className="p-4">
            <LayoutSelector
              selectedLayout={screen.layout_type!}
              onLayoutChange={handleLayoutChange}
            />
            <div className="mt-6">
              <ComponentPalette />
            </div>
          </div>
        </aside>

        {/* Center - Canvas */}
        <main className="flex-1 overflow-auto p-6">
          <DragDropCanvas
            metadata={screen.metadata!}
            onChange={handleMetadataChange}
          />
        </main>

        {/* Right Sidebar - Code/Preview */}
        {(showCode || showPreview) && (
          <aside className="w-96 bg-white border-l border-gray-200 overflow-y-auto">
            {showCode && (
              <div className="p-4">
                <h3 className="font-semibold mb-2">Metadata JSON</h3>
                <pre className="bg-gray-900 text-gray-100 p-4 rounded text-xs overflow-x-auto">
                  {JSON.stringify(screen.metadata, null, 2)}
                </pre>
              </div>
            )}
            {showPreview && (
              <PreviewPane metadata={screen.metadata!} />
            )}
          </aside>
        )}
      </div>
    </div>
  );
};