import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  id: number;
  name: string;
  email: string;
  tenant_id: number;
}

interface AppState {
  user: User | null;
  tenantId: number | null;
  authToken: string | null;
  setUser: (user: User | null) => void;
  setTenantId: (tenantId: number) => void;
  setAuthToken: (token: string | null) => void;
  logout: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      user: null,
      tenantId: null,
      authToken: null,

      setUser: (user) => set({ user }),

      setTenantId: (tenantId) => {
        set({ tenantId });
        localStorage.setItem('tenantId', tenantId.toString());
      },

      setAuthToken: (token) => {
        set({ authToken: token });
        if (token) {
          localStorage.setItem('authToken', token);
        } else {
          localStorage.removeItem('authToken');
        }
      },

      logout: () => {
        set({ user: null, tenantId: null, authToken: null });
        localStorage.removeItem('tenantId');
        localStorage.removeItem('authToken');
      },
    }),
    {
      name: 'app-storage',
    }
  )
);