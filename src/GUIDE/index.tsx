import React, { useState, useEffect } from 'react';
import { AdminAuth } from './AdminAuth';
import { AdminDashboard } from './AdminDashboard';

interface GuideAdminPortalProps {
  onNavigateHome: () => void;
}

export const GuideAdminPortal: React.FC<GuideAdminPortalProps> = ({ onNavigateHome }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('gunungready_guide_auth') === 'true';
    } catch {
      return false;
    }
  });

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    try {
      sessionStorage.removeItem('gunungready_guide_auth');
    } catch {}
    setIsAuthenticated(false);
    onNavigateHome();
  };

  if (!isAuthenticated) {
    return (
      <AdminAuth
        onSuccess={handleLoginSuccess}
        onExit={onNavigateHome}
      />
    );
  }

  return (
    <AdminDashboard
      onLogout={handleLogout}
      onGoToPublic={onNavigateHome}
    />
  );
};
