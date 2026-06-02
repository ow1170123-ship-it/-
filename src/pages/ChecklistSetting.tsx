
import React, { useState } from 'react';
import { 
  Settings2, 
  Plus, 
  GripVertical, 
  FileText, 
  Camera, 
  RefreshCcw,
  Save,
  Trash2,
  ChevronDown,
  Search,
  BookOpen
} from 'lucide-react';
import { ChecklistSetting } from '../types/quality';

const mockSettings: ChecklistSetting[] = [
  { id: '1', version: 'v1.5', order: 1, category: '外觀件', itemName: '烤漆完整性', content: '全車烤漆有無刮傷或色差', judgmentType: 'YN', isSyncErp: true },
  { id: '2', version: 'v1.5', order: 2, category: '動力系統', itemName: '機油液位', content: '檢查機油尺刻度', judgmentType: 'Value', standardValue: 'L-H 之間', isSyncErp: true },
];

export const ChecklistSettingPage = () => {
  const [settings, setSettings] = useState(mockSettings);
  const [isPlanning, setIsPlanning] = useState(false);

  return (
    <div className="flex flex-col h-screen bg-slate-100 p-8 overflow-hidden">
      <div className="max-w-6xl mx-auto w-full flex flex-col h-full gap-6">
        {/* Header */}
        <header className="flex justify-between items-end">
          <div>
            <div className="flex items-center gap-2 text-slate-500 font-bold text-xs uppercase tracking-tighter mb-1">
              <Settings2 className="w-3 h-3" /> 案件處理
            </div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">成車檢查表設定</h1>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => setIsPlanning(!isPlanning)}
              className={`flex items-center gap-2 px-6 py-2.5 font-bold rounded-xl border shadow-sm transition-all ${
                isPlanning 
                  ? 'bg-blue-50 text-blue-700 border-blue-200 ring-2 ring-blue-500/20' 
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <RefreshCcw className={`w-4 h-4 ${isPlanning ? 'animate-spin' : ''}`} /> 
              {isPlanning ? '規劃中版本 (編輯模式)' : '版本規劃'}
            </button>
            <button className="flex items-center gap-2 px-6 py-2.5 bg-slate-900 text-white font-bold rounded-xl hover:bg-black shadow-xl transition-all">
              <Plus className="w-4 h-4 text-emerald-400" /> 新增檢查項
            </button>
          </div>
        </header>

        {/* 控制欄 */}
        <div className={`p-4 rounded-2xl shadow-sm border transition-all flex items-center justify-between ${
          isPlanning ? 'bg-blue-600 border-blue-500 text-white' : 'bg-white border-slate-200 text-slate-800'
        }`}>
          <div className="flex items-center gap-4">
             <div className="relative">
              <input 
                type="text" 
                placeholder="過濾類別或名稱..." 
                className={`pl-10 pr-4 py-2 border-none rounded-lg text-sm w-64 outline-none transition-all font-medium ${
                  isPlanning ? 'bg-blue-700 placeholder:text-blue-300 text-white focus:ring-blue-400' : 'bg-slate-100 focus:ring-blue-500'
                }`}
              />
              <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${isPlanning ? 'text-blue-300' : 'text-slate-400'}`} />
            </div>
            <div className={`h-6 w-px ${isPlanning ? 'bg-blue-500' : 'bg-slate-200'}`} />
            <span className={`text-xs font-bold ${isPlanning ? 'text-blue-100' : 'text-slate-400'}`}>
              {isPlanning ? '正在規劃新版本: v1.6 (Draft)' : '目前生效版本: v1.5'}
            </span>
          </div>
          {isPlanning && (
            <div className="flex items-center gap-2 bg-white/20 px-3 py-1.5 rounded-full">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-widest">Planning Mode Active</span>
            </div>
          )}
        </div>

        {/* 設置列表 */}
        <div className="flex-1 overflow-auto space-y-4 pr-2">
          {settings.map((item, index) => (
            <div key={item.id} className="group bg-white p-6 rounded-3xl border-2 border-transparent hover:border-blue-500/20 shadow-sm hover:shadow-xl transition-all relative">
              {isPlanning && (
                <div className="absolute left-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity cursor-grab text-slate-300">
                  <GripVertical className="w-5 h-5" />
                </div>
              )}
              
              <div className="flex gap-8">
                <div className="w-12 text-center">
                  <span className="text-[10px] font-black text-slate-300 uppercase block mb-1">Order</span>
                  <div className="w-full h-8 bg-slate-100 rounded-lg flex items-center justify-center font-black text-slate-900 border border-slate-200">
                    {index + 1}
                  </div>
                </div>

                <div className="flex-1 grid grid-cols-4 gap-6">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">類別 / 名稱</label>
                    <div className="flex flex-col">
                      <span className="text-[10px] font-bold text-blue-600">{item.category}</span>
                      <input 
                        type="text" 
                        value={item.itemName}
                        readOnly={!isPlanning}
                        className={`font-black text-slate-800 bg-transparent border-none p-0 focus:ring-0 w-full ${!isPlanning ? 'cursor-default' : ''} ${
                          index === 0 ? 'text-[14px]' : index === 1 ? 'text-[13px]' : ''
                        }`}
                      />
                    </div>
                  </div>

                  <div className="space-y-1 col-span-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">檢驗內容</label>
                    <textarea 
                      defaultValue={item.content}
                      readOnly={!isPlanning}
                      className={`w-full bg-slate-50 border-none rounded-xl p-3 text-xs font-medium text-slate-600 resize-none outline-none focus:ring-1 focus:ring-blue-500 ${!isPlanning ? 'cursor-default' : ''}`}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">判定方式</label>
                      <select 
                        disabled={!isPlanning}
                        className="w-full bg-slate-100 border-none rounded-lg p-2 text-[10px] font-bold text-slate-700 outline-none disabled:opacity-50"
                      >
                        <option value="YN">Y / N</option>
                        <option value="Value">數值輸入</option>
                        <option value="Photo">必須拍照</option>
                        <option value="Reinspect">必須覆驗</option>
                      </select>
                    </div>
                    <div className="flex items-end justify-between pb-1 gap-2">
                       <div className="relative group/sop">
                         <button className={`p-2 transition-colors ${item.id === '1' ? 'text-emerald-500' : 'text-slate-300'} hover:text-blue-500`}>
                          <BookOpen className="w-5 h-5" />
                         </button>
                         {item.id === '1' && (
                           <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-slate-900 text-white px-2 py-1 rounded text-[10px] font-bold whitespace-nowrap opacity-0 group-hover/sop:opacity-100 transition-opacity">
                             SOP: Paint_Standard_v2.pdf
                           </div>
                         )}
                       </div>
                       {isPlanning && (
                         <button className="p-2 text-slate-300 hover:text-rose-500 transition-colors">
                          <Trash2 className="w-5 h-5" />
                         </button>
                       )}
                    </div>
                  </div>
                </div>

                <div className="w-32 border-l pl-8 space-y-4">
                   <div className="flex items-center gap-2">
                    <button 
                      disabled={!isPlanning}
                      className={`w-10 h-5 rounded-full relative transition-colors ${item.isSyncErp ? 'bg-blue-600' : 'bg-slate-200'} disabled:opacity-50`}
                    >
                      <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${item.isSyncErp ? 'left-6' : 'left-1'}`} />
                    </button>
                    <span className="text-[10px] font-black text-slate-400 uppercase">ERP 同步</span>
                   </div>
                   <div className={`flex items-center gap-2 ${item.judgmentType === 'Photo' ? 'text-blue-600' : 'text-slate-300'}`}>
                    <Camera className="w-4 h-4" />
                    <span className="text-[10px] font-black uppercase">強制拍照</span>
                   </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <footer className={`mx-[-8px] mb-[-8px] p-6 flex justify-between items-center rounded-t-3xl shadow-[0_-10px_20px_rgba(0,0,0,0.1)] transition-colors ${
          isPlanning ? 'bg-slate-900' : 'bg-slate-200/50'
        }`}>
           <div className="text-slate-500 text-xs font-bold font-mono">
             {isPlanning ? 'DRAFTING v1.6...' : `ACTIVE VERSION: v1.5 (2026-05-15)`}
           </div>
           <div className="flex gap-4">
             {isPlanning && (
               <>
                <button className="px-8 py-3 bg-slate-800 text-slate-400 rounded-2xl font-black text-sm uppercase tracking-widest hover:text-white transition-all">
                  Discard Draft
                </button>
                <button className="px-12 py-3 bg-blue-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest flex items-center gap-3 shadow-lg active:scale-95 transition-all">
                  <Save className="w-4 h-4" /> Publish v1.6
                </button>
               </>
             )}
           </div>
        </footer>
      </div>
    </div>
  );
};
