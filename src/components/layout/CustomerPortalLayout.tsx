import React from 'react';
import { Outlet, useNavigate, NavLink } from 'react-router-dom';
import { FileText, ClipboardList, UserCircle, Send, Bell, Receipt, LogOut, Download, Search, Shield } from 'lucide-react';
import { cn } from '../../lib/utils';
import { Button } from '../ui/button';

export const CustomerPortalLayout = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('isCustomerAuthenticated');
    navigate('/customer/login');
  };

  const menuItems = [
    { title: '系統公告', path: '/customer/announcements', icon: <FileText className="w-4 h-4" /> },
    { title: '案件進度', path: '/customer/warranty', icon: <ClipboardList className="w-4 h-4" /> },
    { title: '公司資料維護', path: '/customer/profile', icon: <UserCircle className="w-4 h-4" /> },
    { title: '報價、投標登錄', path: '/customer/quotes', icon: <Send className="w-4 h-4" /> },
    { title: '訂單決標通知', path: '/customer/orders', icon: <Bell className="w-4 h-4" /> },
    { title: '發票登錄請款', path: '/customer/billing', icon: <Receipt className="w-4 h-4" /> },
  ];

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
      {/* Sidebar - 現代化簡約設計 */}
      <aside className="w-64 bg-white border-r border-gray-100 flex flex-col shadow-sm z-20">
        <div className="p-6 border-b border-gray-50">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-sm font-bold text-gray-900">台豐運搬</div>
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">客戶服務平台</div>
            </div>
          </div>
          
          <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
            <div className="text-[10px] text-gray-400 font-bold uppercase mb-1">當前登入</div>
            <div className="text-sm font-bold text-gray-800 truncate">張經理</div>
            <div className="text-[10px] text-blue-600 font-medium truncate">台豐物流股份有限公司</div>
          </div>
        </div>

        <nav className="flex-1 py-6 px-3 space-y-1">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => cn(
                "flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all group",
                isActive 
                  ? "bg-blue-50 text-blue-700 shadow-sm" 
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
              )}
            >
              <span className={cn(
                "mr-3 transition-colors",
                "group-hover:text-blue-600"
              )}>{item.icon}</span>
              {item.title}
            </NavLink>
          ))}
        </nav>

        <div className="p-6 border-t border-gray-50 space-y-3">
          <Button 
            variant="outline"
            onClick={handleLogout}
            className="w-full justify-start text-gray-500 border-gray-200 hover:bg-red-50 hover:text-red-600 hover:border-red-100 transition-all font-bold text-xs"
          >
            <LogOut className="w-4 h-4 mr-2" />
            登出系統
          </Button>
          <div className="text-[10px] text-center text-gray-400 font-medium">
            v1.2.4 Build 202504
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header - 簡約白底 */}
        <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-8 z-10">
          <div className="flex items-center gap-4">
            <h1 className="text-lg font-bold text-gray-800">客戶服務平台</h1>
            <div className="h-4 w-px bg-gray-200" />
            <div className="text-sm text-gray-400 font-medium">歡迎回來，張經理</div>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="text-gray-400 hover:text-blue-600 rounded-full">
              <Bell className="w-5 h-5" />
            </Button>
            <div className="w-8 h-8 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center text-xs font-bold text-gray-600">
              張
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-8 bg-gray-50/50">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};
