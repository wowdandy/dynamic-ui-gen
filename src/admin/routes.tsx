import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ScreenList } from './pages/ScreenList';
import { ScreenEditor } from './pages/ScreenEditor';

export const AdminRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/admin/screens" replace />} />
      <Route path="/screens" element={<ScreenList />} />
      <Route path="/screens/new" element={<ScreenEditor />} />
      <Route path="/screens/:screenId/edit" element={<ScreenEditor />} />
    </Routes>
  );
};