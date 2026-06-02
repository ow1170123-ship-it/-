
import React, { useState } from 'react';
import { 
  Wrench, 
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
import { HandlingMethod } from '../types/quality';

const mockMethods: HandlingMethod[] = [
  { id: '1', code: 'REP-001', name: '更換零件', description: '移除損壞零件並換裝全新合格零件' },
  { id: '2', code: 'ADJ-002', name: '調整校正', description: '重新調整參數、間隙或機械連桿位置' },
  { id: '3', code: 'CLE-003', name: '清潔除污', description: '清理表面油污、鏽斑或異物' },
  { id: '4', code: 'PT-004', name: '局部補漆', description: '針對外觀刮傷進行局部打磨與噴漆補強' },
];

export const AnomalyHandlingMethod = () => {
  return (
    <div className="flex flex-col h-screen bg-[#fcfcfc] p-10 overflow-hidden">
      <div className="max-w-6xl mx-auto w-full flex flex-col h-full gap-8">
        {/* Top Header */}
        <header className="flex justify-between items-end">
          <div>
            <div className="flex items-center gap-2 text-emerald-500 font-bold text-xs uppercase tracking-widest mb-1">
              <Wrench className="w-3 h-3" /> Standardized Operations
            </div>
            <h1 className="text-5xl font-black text-slate-900 tracking-tight">異常處理方式管理</h1>
          </div>
          <button className="flex items-center gap-2 bg-emerald-600 text-white px-8 py-3.5 rounded-2xl font-black shadow-[0_10px_20px_rgba(16,185,129,0.2)] hover:bg-emerald-700 transition-all active:scale-95">
            <Plus className="w-5 h-5" /> 新增處理方式
          </button>
        </header>

        {/* 搜尋欄與過濾器 */}
        <div className="flex gap-4">
           <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
            <input 
              type="text" 
              placeholder="搜尋代碼、名稱或說明..." 
              className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl text-base font-medium outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 shadow-sm transition-all"
            />
          </div>
          <button className="px-6 bg-white border border-slate-200 rounded-2xl flex items-center gap-2 text-slate-600 font-bold hover:bg-slate-50 transition-all">
            <Filter className="w-4 h-4" /> 篩選
          </button>
        </div>

        {/* 表格清單 */}
        <div className="flex-1 overflow-auto space-y-3 pr-2">
           {mockMethods.map(method => (
             <div key={method.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all flex items-center gap-8 group">
                <div className="w-20 text-center border-r border-slate-50 pr-8">
                  <span className="text-[10px] font-black text-slate-400 uppercase block mb-1">Code</span>
                  <div className="font-mono font-black text-emerald-600 text-sm">{method.code}</div>
                </div>
                
                <div className="flex-1 flex flex-col gap-1">
                  <h4 className="text-lg font-black text-slate-800">{method.name}</h4>
                  <p className="text-xs font-medium text-slate-400 leading-relaxed max-w-2xl">{method.description}</p>
                </div>

                <div className="flex gap-2 p-1 bg-slate-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity">
                   <button className="p-3 text-slate-400 hover:text-emerald-600 hover:bg-white rounded-xl transition-all shadow-none hover:shadow-sm">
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
             <LayoutGrid className="w-3 h-3" /> Operation Methods DB v1.0
           </div>
           <div className="text-[10px] font-medium italic">
             異常處理作業中可直接引用此詞庫內容
           </div>
        </footer>
      </div>
    </div>
  );
};
