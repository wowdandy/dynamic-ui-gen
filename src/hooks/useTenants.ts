import { useState, useEffect } from 'react';
import { apiClient } from '@/services/api';

interface Tenant {
  id: number;
  tenant_name: string;
  config?: Record<string, any>;
}

export const useTenants = () => {
  const [tenants, setTenants] = useState<Tenant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    loadTenants();
  }, []);

  const loadTenants = async () => {
    try {
      setLoading(true);
      const data = await apiClient.get<Tenant[]>('/api/tenants');
      setTenants(data);
    } catch (err: any) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  return { tenants, loading, error, reload: loadTenants };
};