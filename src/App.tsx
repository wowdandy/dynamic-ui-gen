import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MainFrame } from '@/components/layouts/MainFrame';
import { DynamicScreenPage } from './pages/DynamicScreenPage';
import { AdminApp } from '@/admin';
import { Home, LayoutDashboard, FileText, Settings } from 'lucide-react';

const menuItems = [
  { id: 'home', label: 'Home', icon: <Home size={20} />, path: '/' },
  { id: 'screens', label: 'Screens', icon: <LayoutDashboard size={20} />, path: '/screen',  },
  { id: 'admin', label: 'Admin', icon: <FileText size={20} />, path: '/admin', },
  { id: 'settings', label: 'Settings', icon: <Settings size={20} />, path: '/settings', },
];

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Admin Routes (Full Screen) */}
        <Route path="/admin/*" element={<AdminApp />} />

        {/* Main App Routes (with MainFrame) */}
        <Route
          path="/*"
          element={
            <MainFrame menuItems={menuItems}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/screen/:screenId" element={<DynamicScreenPage />} />
                <Route path="/settings" element={<SettingsPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </MainFrame>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

// Sample Pages
const HomePage: React.FC = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold mb-4">Welcome to Dynamic Screen Generator</h1>
    <p className="text-gray-600">
      Navigate to different screens or go to Admin to create new screens.
    </p>
  </div>
);

const SettingsPage: React.FC = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold mb-4">Settings</h1>
    <p className="text-gray-600">Application settings will go here.</p>
  </div>
);

export default App;