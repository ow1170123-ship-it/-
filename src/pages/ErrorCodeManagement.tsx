
import React, { useState } from 'react';
import { 
  FileCode, 
  Plus, 
  Search, 
  Tag, 
  Edit3, 
  Trash2, 
  Filter,
  BarChart,
  LayoutGrid,
  ChevronDown
} from 'lucide-react';
import { ErrorCode } from '../types/quality';

const mockCodes: ErrorCode[] = [
  { id: '1', code: 'EXT-001', category: '外觀', name: '烤漆刮傷', description: '車身表面烤漆處有明顯刮痕或劃傷' },
  { id: '2', code: 'POW-052', category: '動力', name: '油箱蓋開關失效', description: '油箱蓋彈起裝置卡住或無法正常關閉' },
  { id: '3', code: 'HYD-021', category: '液壓', name: '接頭滲油', description: '液壓油管接頭處有明顯滲出跡象' },
];

export const ErrorCodeManagement = () => {
  return (
    <div className="flex flex-col h-screen bg-[#fcfcfc] p-10 overflow-hidden">
      <div className="max-w-6xl mx-auto w-full flex flex-col h-full gap-8">
        {/* Top Header */}
        <header className="flex justify-between items-end">
          <div>
            <div className="flex items-center gap-2 text-indigo-500 font-bold text-xs uppercase tracking-widest mb-1">
              <Tag className="w-3 h-3" /> Standardized Codes
            </div>
            <h1 className="text-5xl font-black text-slate-900 tracking-tight">異常問題代碼管理</h1>
          </div>
          <button className="flex items-center gap-2 bg-indigo-600 text-white px-8 py-3.5 rounded-2xl font-black shadow-[0_10px_20px_rgba(79,70,229,0.2)] hover:bg-indigo-700 transition-all active:scale-95">
            <Plus className="w-5 h-5" /> 新增異常代碼
          </button>
        </header>

        {/* 搜尋欄與過濾器 */}
        <div className="flex gap-4">
           <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
            <input 
              type="text" 
              placeholder="搜尋代碼、名稱或說明..." 
              className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl text-base font-medium outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 shadow-sm transition-all"
            />
          </div>
          <button className="px-6 bg-white border border-slate-200 rounded-2xl flex items-center gap-2 text-slate-600 font-bold hover:bg-slate-50 transition-all">
            <Filter className="w-4 h-4" /> 篩選分類
          </button>
        </div>

        {/* 統計概覽隨選 */}
        <div className="grid grid-cols-4 gap-6">
           <div className="p-1 px-4 bg-indigo-50 rounded-full border border-indigo-100 flex items-center justify-between">
              <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">外觀件代碼</span>
              <span className="text-sm font-black text-indigo-700">12 筆</span>
           </div>
           <div className="p-1 px-4 bg-emerald-50 rounded-full border border-emerald-100 flex items-center justify-between">
              <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">動力系統</span>
              <span className="text-sm font-black text-emerald-700">8 筆</span>
           </div>
           <div className="p-1 px-4 bg-amber-50 rounded-full border border-amber-100 flex items-center justify-between">
              <span className="text-[10px] font-black text-amber-400 uppercase tracking-widest">液壓系統</span>
              <span className="text-sm font-black text-amber-700">15 筆</span>
           </div>
           <div className="p-1 px-4 bg-slate-100 rounded-full border border-slate-200 flex items-center justify-center gap-1 group cursor-pointer">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">More Categories</span>
              <ChevronDown className="w-3 h-3 text-slate-400 group-hover:translate-y-0.5 transition-transform" />
           </div>
        </div>

        {/* 表格清單 */}
        <div className="flex-1 overflow-auto space-y-3 pr-2">
           {mockCodes.map(code => (
             <div key={code.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all flex items-center gap-8 group">
                <div className="w-20 text-center border-r border-slate-50 pr-8">
                  <span className="text-[10px] font-black text-slate-300 uppercase block mb-1">Code</span>
                  <div className="font-mono font-black text-indigo-600 text-sm">{code.code}</div>
                </div>
                
                <div className="flex-1 flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-slate-100 text-slate-500 text-[9px] font-black rounded uppercase tracking-tighter">
                      {code.category}
                    </span>
                    <h4 className="text-lg font-black text-slate-800">{code.name}</h4>
                  </div>
                  <p className="text-xs font-medium text-slate-400 leading-relaxed max-w-2xl">{code.description}</p>
                </div>

                <div className="flex gap-2 p-1 bg-slate-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity">
                   <button className="p-3 text-slate-400 hover:text-indigo-600 hover:bg-white rounded-xl transition-all shadow-none hover:shadow-sm">
                    <Edit3 className="w-5 h-5" />
                   </button>
                   <button className="p-3 text-slate-400 hover:text-rose-600 hover:bg-white rounded-xl transition-all shadow-none hover:shadow-sm">
                    <Trash2 className="w-5 h-5" />
                   </button>
                </div>
             </div>
           ))}
        </div>

        {/* Footer */}
        <footer className="flex justify-between items-center text-slate-300">
           <div className="text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2">
             <LayoutGrid className="w-3 h-3" /> Standard Problem Taxonomy v2.1
           </div>
           <div className="text-[10px] font-medium italic">
             此代碼將自動連結至品質檢驗作業之下拉選單
           </div>
        </footer>
      </div>
    </div>
  );
};
