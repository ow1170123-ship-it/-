
import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Plus, 
  Smartphone, 
  Network as NetworkIcon, 
  Lock,
  Trash2,
  AlertCircle,
  Wifi,
  Globe,
  Settings,
  MoreVertical
} from 'lucide-react';
import { IntranetConfig } from '../types/quality';

const mockIntranet: IntranetConfig[] = [
  { id: '1', deviceName: '品檢平板 #01 - A 區', ipRange: '192.168.1.10 ~ 192.168.1.50', permissions: ['品質檢驗作業'], lastActive: '2026-05-20 10:22' },
  { id: '2', deviceName: '品檢平板 #02 - B 區', ipRange: '192.168.1.51 ~ 192.168.1.100', permissions: ['品質檢驗作業', '異常處理作業'], lastActive: '2026-05-20 09:15' },
];

export const IntranetConfigPage = () => {
  return (
    <div className="flex flex-col h-screen bg-slate-50 p-12 overflow-hidden">
      <div className="max-w-5xl mx-auto w-full flex flex-col h-full gap-8">
        {/* Header */}
        <header className="flex justify-between items-center">
          <div className="flex gap-4 items-center">
            <div className="p-4 bg-slate-900 rounded-3xl text-blue-400 shadow-2xl">
              <NetworkIcon className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-4xl font-black text-slate-800 tracking-tighter">檢驗作業內網設定</h1>
              <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mt-1">Intranet IP Access Control</p>
            </div>
          </div>
          <button className="flex items-center gap-2 bg-blue-600 text-white px-8 py-3 rounded-2xl font-black shadow-lg hover:bg-blue-500 transition-all active:scale-95">
            <Plus className="w-5 h-5" /> 新增權限範圍
          </button>
        </header>

        {/* 提示警告 */}
        <div className="bg-blue-50 border-2 border-blue-100 rounded-3xl p-6 flex gap-4 items-start shadow-sm">
           <div className="p-2 bg-blue-600 rounded-full text-white">
             <AlertCircle className="w-5 h-5 font-black" />
           </div>
           <div>
             <h4 className="font-black text-blue-900 text-lg">系統安全提醒</h4>
             <p className="text-blue-700 text-sm font-medium leading-relaxed">
               現場品質檢驗與異常處理作業支援「免登入」模式，為確保資料安全，系統僅允許在下方設定的內網 IP 範圍內進行操作。
               如偵測到非授權 IP 存取，系統將自動鎖定功能。
             </p>
           </div>
        </div>

        {/* 設定列表 */}
        <div className="flex-1 overflow-auto space-y-4">
           {mockIntranet.map(config => (
             <div key={config.id} className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm hover:shadow-xl transition-all group">
                <div className="flex justify-between items-start">
                  <div className="flex gap-6">
                    <div className="w-16 h-16 bg-slate-100 rounded-3xl flex items-center justify-center text-slate-400">
                      <Smartphone className="w-8 h-8" />
                    </div>
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-2xl font-black text-slate-800">{config.deviceName}</h3>
                        <div className="flex items-center gap-2 text-blue-600 font-mono font-black text-sm mt-1">
                          <Wifi className="w-4 h-4" /> {config.ipRange}
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                        {config.permissions.map(p => (
                          <span key={p} className="px-3 py-1 bg-slate-100 text-slate-600 text-[10px] font-black rounded-lg uppercase border border-slate-200">
                            {p}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-6 text-right">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Last Activity</label>
                      <p className="text-xs font-bold text-slate-500">{config.lastActive}</p>
                    </div>
                    <div className="flex gap-2">
                      <button className="p-3 bg-slate-50 rounded-2xl text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-all">
                        <Settings className="w-5 h-5" />
                      </button>
                      <button className="p-3 bg-slate-50 rounded-2xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-all">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
             </div>
           ))}
        </div>

        {/* Footer Info */}
        <div className="flex justify-center items-center gap-10 p-4 opacity-50 border-t border-slate-200">
          <div className="flex items-center gap-2 text-[10px] font-black text-slate-400">
            <Lock className="w-3 h-3" /> SECURITY LEVEL: ENTERPRISE
          </div>
          <div className="flex items-center gap-2 text-[10px] font-black text-slate-400">
             <ShieldCheck className="w-3 h-3" /> ENCRYPTED CONNECTION
          </div>
          <div className="flex items-center gap-2 text-[10px] font-black text-slate-400">
            <Globe className="w-3 h-3" /> INTERNAL ONLY
          </div>
        </div>
      </div>
    </div>
  );
};
