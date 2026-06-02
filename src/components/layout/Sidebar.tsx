import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { ChevronDown, ChevronRight, LayoutDashboard, Settings, Users, FileText, BarChart2, MessageSquare, Shield, ClipboardCheck } from 'lucide-react';
import { cn } from '../../lib/utils';

interface MenuItem {
  title: string;
  path?: string;
  icon?: React.ReactNode;
  children?: MenuItem[];
}

const menuData: MenuItem[] = [
  {
    title: '全球保固系統',
    icon: <LayoutDashboard className="w-5 h-5" />,
    children: [
      {
        title: '保固資料管理',
        children: [
          { title: '客戶資料維護', path: '/warranty/customer' },
          { title: '產品註冊', path: '/warranty/registration' },
          { title: '產品保固管理', path: '/warranty/management' },
          { title: '客訴單管理(外)', path: '/warranty/complaint-external' },
          { title: '客訴單管理(內)', path: '/warranty/complaint-internal' },
        ],
      },
      {
        title: '分析及報表',
        children: [
          { title: '故障案件分析', path: '/reports/failure-analysis' },
          { title: '每月客訴總表', path: '/reports/monthly-complaint' },
          { title: '對策時效性報表', path: '/reports/countermeasure-timeliness' },
          { title: '保固註冊總表', path: '/reports/warranty-registration' },
        ],
      },
      {
        title: '客訴滿意度調查',
        children: [
          { title: '問卷維護', path: '/surveys/complaint/questionnaire' },
          { title: '滿意度記錄查詢', path: '/surveys/complaint/records' },
        ],
      },
      {
        title: '新品滿意度調查',
        children: [
          { title: '問卷維護', path: '/surveys/new-product/questionnaire' },
          { title: '滿意度調查發送', path: '/surveys/new-product/send' },
          { title: '滿意度記錄查詢', path: '/surveys/new-product/records' },
        ],
      },
    ],
  },
  {
    title: '品質管理系統',
    icon: <ClipboardCheck className="w-5 h-5" />,
    children: [
      {
        title: '異常矯正與追蹤',
        children: [
          { title: '客訴單判定', path: '/quality/complaint-determination' },
        ],
      },
      {
        title: '線上作業 (EQC)',
        children: [
          { title: '品質檢驗作業', path: '/quality/inspection' },
          { title: '異常處理指派', path: '/quality/assignment' },
          { title: '異常處理作業', path: '/quality/processing' },
        ],
      },
      {
        title: '成車檢查',
        children: [
          { title: '成車檢查主管確認', path: '/quality/confirmation' },
          { title: '成車檢查表設定', path: '/quality/settings' },
          { title: '成車檢查紀錄查詢', path: '/quality/traceability' },
          { title: '檢驗作業內網設定', path: '/quality/intranet' },
        ],
      },
      {
        title: '詞庫代碼',
        children: [
          { title: '異常問題代碼', path: '/quality/codes' },
          { title: '異常處理方式', path: '/quality/handling-methods' },
        ],
      },
      {
        title: '分析及報表',
        children: [
          { title: '品質統計與分析報表', path: '/reports' },
        ],
      },
    ],
  },
  {
    title: '系統管理',
    icon: <Settings className="w-5 h-5" />,
    children: [
      {
        title: '單位人員管理',
        children: [
          { title: '組織管理', path: '/system/org' },
          { title: '單位管理', path: '/system/unit' },
          { title: '人員帳號管理', path: '/system/users' },
        ],
      },
      {
        title: '系統權限設定',
        children: [
          { title: '權限群組設定', path: '/system/permissions/groups' },
          { title: '權限批次設定', path: '/system/permissions/batch' },
        ],
      },
      {
        title: '系統設定及查詢',
        children: [
          { title: '系統參數設定', path: '/system/settings/parameters' },
          { title: '系統選單維護', path: '/system/settings/menus' },
          { title: '異動記錄查詢', path: '/system/settings/audit-logs' },
          { title: '登入記錄查詢', path: '/system/settings/login-logs' },
        ],
      },
    ],
  },
];

const MenuItemComponent: React.FC<{ item: MenuItem; level: number }> = ({ item, level }) => {
  const [isOpen, setIsOpen] = useState(false);
  const hasChildren = item.children && item.children.length > 0;

  if (hasChildren) {
    return (
      <div className="flex flex-col">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            "flex items-center justify-between px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors",
            level === 0 ? "font-semibold text-gray-900 mt-2" : "font-medium"
          )}
          style={{ paddingLeft: `${(level + 1) * 1}rem` }}
        >
          <div className="flex items-center gap-2">
            {item.icon}
            <span>{item.title}</span>
          </div>
          {isOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
        </button>
        {isOpen && (
          <div className="flex flex-col">
            {item.children!.map((child, index) => (
              <MenuItemComponent key={index} item={child} level={level + 1} />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <NavLink
      to={item.path || '#'}
      className={({ isActive }) =>
        cn(
          "flex items-center px-4 py-2 text-sm transition-colors",
          isActive
            ? "bg-blue-50 text-blue-700 font-medium border-r-4 border-blue-600"
            : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
        )
      }
      style={{ paddingLeft: `${(level + 1) * 1}rem` }}
    >
      {item.title}
    </NavLink>
  );
};

export const Sidebar = () => {
  return (
    <div className="w-64 bg-white border-r border-gray-200 h-screen flex flex-col overflow-y-auto">
      <div className="p-4 border-b border-gray-200 flex items-center justify-center">
        <h1 className="text-lg font-bold text-blue-800">台豐運搬設備股份有限公司</h1>
      </div>
      <div className="flex-1 py-4">
        {menuData.map((item, index) => (
          <MenuItemComponent key={index} item={item} level={0} />
        ))}
      </div>
    </div>
  );
};
