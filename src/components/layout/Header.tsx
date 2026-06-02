import React from 'react';
import { LogOut, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';

export const Header = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // In a real app, clear auth tokens here
    navigate('/login');
  };

  return (
    <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-6">
      <div className="flex items-center">
        {/* Title removed per user request */}
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <User className="w-4 h-4" />
          <span>陳曉明 (Admin)</span>
        </div>
        <Button variant="ghost" size="sm" onClick={handleLogout} className="text-gray-600 hover:text-red-600">
          <LogOut className="w-4 h-4 mr-2" />
          登出
        </Button>
      </div>
    </header>
  );
};
