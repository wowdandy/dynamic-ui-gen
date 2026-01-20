import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ScreenService } from '@/services/screenService';
import { Screen } from '@/types/metadata';
import { Plus, Edit, Trash2, Search, Filter } from 'lucide-react';

// 화면 목록 조회, 검색, 필터링, 그리고 생성/수정/삭제(CRUD)
// screens: 서버에서 불러온 화면 목록 데이터 배열입니다.
// loading: 데이터를 불러오는 중인지 표시하는 로딩 상태입니다 (기본값 true).
// searchTerm: 사용자가 입력한 검색어입니다.
// selectedTenant: 특정 회사(Tenant)별로 필터링하기 위한 ID입니다.
// tenants: 필터링 옵션에 들어갈 회사 목록입니다 (현재는 가짜 데이터(Mock)로 구현됨).

export const ScreenList: React.FC = () => {
  const navigate = useNavigate();
  const [screens, setScreens] = useState<Screen[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTenant, setSelectedTenant] = useState<number | null>(null);
  const [tenants, setTenants] = useState<Array<{ id: number; name: string }>>([]);

  useEffect(() => {
    loadScreens();
    loadTenants();
  }, [selectedTenant]);

  const loadScreens = async () => {
    try {
      setLoading(true);
      const response = await ScreenService.getScreens({
        tenant_id: selectedTenant || undefined,
      });
      setScreens(response.screens);
    } catch (error) {
      console.error('Failed to load screens:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadTenants = async () => {
    // Mock tenants for now
    setTenants([
      { id: 1, name: 'Demo Company' },
      { id: 2, name: 'Test Corp' },
    ]);
  };

  const handleDelete = async (screenId: string) => {
    if (!confirm('Are you sure you want to delete this screen?')) return;

    try {
      await ScreenService.deleteScreen(screenId);
      loadScreens();
    } catch (error) {
      console.error('Failed to delete screen:', error);
    }
  };

  const filteredScreens = screens.filter(screen =>
    screen.screen_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    screen.screen_id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Screen Management
          </h1>
          <p className="text-gray-600">
            Create and manage dynamic screens for your application
          </p>
        </div>

        {/* Toolbar */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
          <div className="flex items-center justify-between gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search screens..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Tenant Filter */}
            <div className="flex items-center gap-2">
              <Filter size={20} className="text-gray-400" />
              <select
                value={selectedTenant || ''}
                onChange={e =>
                  setSelectedTenant(e.target.value ? Number(e.target.value) : null)
                }
                className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">All Tenants</option>
                {tenants.map(tenant => (
                  <option key={tenant.id} value={tenant.id}>
                    {tenant.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Create Button */}
            <button
              onClick={() => navigate('/admin/screens/new')}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              <Plus size={20} />
              Create Screen
            </button>
          </div>
        </div>

        {/* Screen List */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredScreens.map(screen => (
              <div
                key={screen.id}
                className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      {screen.screen_name}
                    </h3>
                    <p className="text-sm text-gray-500">{screen.screen_id}</p>
                  </div>
                  <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded">
                    {screen.layout_type}
                  </span>
                </div>

                {screen.description && (
                  <p className="text-sm text-gray-600 mb-4">{screen.description}</p>
                )}

                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <span className="text-xs text-gray-500">
                    v{screen.version}
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => navigate(`/admin/screens/${screen.screen_id}/edit`)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                    >
                      <Edit size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(screen.screen_id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredScreens.length === 0 && !loading && (
          <div className="text-center py-12">
            <p className="text-gray-500 mb-4">No screens found</p>
            <button
              onClick={() => navigate('/admin/screens/new')}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Create Your First Screen
            </button>
          </div>
        )}
      </div>
    </div>
  );
};