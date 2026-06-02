
import React, { useState } from 'react';
import { 
  QrCode, 
  Search, 
  Camera, 
  CheckCircle2, 
  Zap,
  Clock,
  ClipboardCheck,
  ChevronRight,
  Image as ImageIcon,
  History
} from 'lucide-react';
import { 
  AbnormalityRecord, 
  AbnormalityStatus 
} from '../types/quality';

const mockAssignedTasks: AbnormalityRecord[] = [
  {
    id: 'AB001',
    inspectionId: 'IN001',
    caseNumber: 'ERR-2026-0520-01',
    serialNumber: 'SN20260520',
    itemId: '3',
    itemName: '液壓系統 - 管路密合度',
    description: '壓力測試後觀察到軟管接頭有持續滲油現象，初步判定為迫緊環損壞。',
    occurredAt: '2026-05-20 10:15',
    status: AbnormalityStatus.Assigned,
    assignedTo: '王大同',
  }
];

export const AnomalyProcessing = () => {
  const [serialNumber, setSerialNumber] = useState('');
  const [activeTask, setActiveTask] = useState<AbnormalityRecord | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [resolution, setResolution] = useState('');

  const handleFetchTask = () => {
    if (!serialNumber) return;
    const task = mockAssignedTasks.find(t => t.serialNumber === serialNumber);
    if (task) {
      setActiveTask(task);
    }
  };

  const handleSubmitResolution = () => {
    setActiveTask(null);
    setSerialNumber('');
    setResolution('');
  };

  return (
    <div className="flex flex-col h-screen bg-[#fafafa]">
      {/* 頂部標題 */}
      <header className="bg-indigo-900 text-white p-5 flex justify-between items-center shadow-xl">
        <div className="flex items-center gap-3">
          <Zap className="w-6 h-6 text-yellow-400 fill-yellow-400" />
          <h1 className="text-xl font-black tracking-tight uppercase">異常處理作業 <span className="text-[10px] font-normal opacity-50 ml-1">v0.9 Beta</span></h1>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span className="text-[10px] font-bold tracking-widest text-indigo-200">WAITING FOR TASKS</span>
        </div>
      </header>

      {!activeTask ? (
        /* 入口掃描 */
        <div className="flex-1 flex flex-col items-center justify-center p-8 gap-8">
           <div className="w-20 h-20 bg-indigo-50 rounded-3xl flex items-center justify-center text-indigo-600 mb-2">
            <QrCode className="w-10 h-10" />
          </div>
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-black text-slate-800">輸入或掃描維修機號</h2>
            <p className="text-slate-500 max-w-xs mx-auto">系統將帶出此車輛目前所有待處理之異常項目</p>
          </div>
          
          <div className="w-full max-w-sm space-y-4">
            <div className="relative group">
              <input 
                type="text" 
                value={serialNumber}
                onChange={(e) => setSerialNumber(e.target.value)}
                placeholder="SN20260520"
                className="w-full pl-12 pr-4 py-5 text-2xl font-mono bg-white border border-slate-200 rounded-2xl shadow-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 w-6 h-6 group-focus-within:text-indigo-500" />
            </div>
            <button 
              onClick={handleFetchTask}
              className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-black text-xl shadow-lg active:scale-95 transition-all"
            >
              獲取任務
            </button>
          </div>
        </div>
      ) : (
        /* 處理介面 */
        <div className="flex-1 overflow-auto p-4 flex flex-col gap-4">
          {/* 任務摘要卡片 */}
          <div className="bg-white rounded-3xl shadow-lg border border-slate-100 p-6">
            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="text-[10px] font-black text-indigo-400 tracking-tighter uppercase mb-1 block">Task Information</span>
                <h3 className="text-2xl font-black text-slate-800 flex items-center gap-2">
                  {activeTask.serialNumber} 
                  <span className="text-xs font-bold text-slate-400 bg-slate-100 px-2 rounded">AX-5000</span>
                </h3>
              </div>
              <div className="bg-indigo-50 p-3 rounded-2xl text-indigo-600">
                <Clock className="w-6 h-6" />
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-rose-50 rounded-2xl border border-rose-100">
                <div className="flex items-center gap-2 text-rose-600 font-black text-sm mb-2 uppercase tracking-widest">
                  <span className="w-5 h-5 flex items-center justify-center bg-rose-600 text-white rounded-full text-[10px]">!</span>
                  {activeTask.itemName}
                </div>
                <p className="text-slate-600 text-sm leading-relaxed font-medium">{activeTask.description}</p>
              </div>
            </div>
          </div>

          {/* 處理錄入卡片 */}
          <div className="flex-1 bg-white rounded-3xl shadow-lg border border-slate-100 p-8 flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <h4 className="text-xl font-black text-slate-800 flex items-center gap-2">
                <ClipboardCheck className="w-6 h-6 text-indigo-600" /> 處置內容錄入
              </h4>
               <button className="text-xs font-bold text-indigo-600 flex items-center gap-1 bg-indigo-50 px-3 py-1.5 rounded-full">
                <ImageIcon className="w-3 h-3" /> 查看異常照片
              </button>
            </div>

            <div className="mb-4">
              <label className="text-[10px] font-black text-indigo-400 uppercase tracking-widest block mb-2">快速選擇處理方式 (詞庫代碼)</label>
              <select 
                className="w-full p-4 bg-indigo-50 border border-indigo-100 rounded-2xl text-sm font-bold text-indigo-900 outline-none focus:ring-2 focus:ring-indigo-500/10"
                onChange={(e) => setResolution(prev => (prev ? prev + ' ' : '') + e.target.value)}
              >
                <option value="">-- 選擇處理方式 --</option>
                <option value="[REP-001] 更換零件: 移除損壞零件並換裝全新合格零件">[REP-001] 更換零件</option>
                <option value="[ADJ-002] 調整校正: 重新調整參數、間隙或機械連桿位置">[ADJ-002] 調整校正</option>
                <option value="[CLE-003] 清潔除污: 清理表面油污、鏽斑或異物">[CLE-003] 清潔除污</option>
                <option value="[PT-004] 局部補漆: 針對外觀刮傷進行局部打磨與噴漆補強">[PT-004] 局部補漆</option>
              </select>
            </div>

            <textarea 
              value={resolution}
              onChange={(e) => setResolution(e.target.value)}
              placeholder="請詳細描述處理過程與更換件資訊..."
              className="flex-1 w-full p-6 bg-slate-50 border-2 border-transparent focus:border-indigo-500 rounded-3xl text-slate-700 font-medium outline-none transition-all resize-none"
            />

            <div className="mt-8 grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-3 bg-slate-900 text-white py-5 rounded-2xl font-black text-lg shadow-inner active:scale-95 transition-all">
                <Camera className="w-6 h-6" /> 上傳修復照
              </button>
              <button 
                onClick={handleSubmitResolution}
                disabled={!resolution}
                className="flex items-center justify-center gap-2 bg-emerald-600 text-white py-5 rounded-2xl font-black text-lg shadow-lg active:scale-95 disabled:opacity-30 disabled:pointer-events-none transition-all"
              >
                <CheckCircle2 className="w-6 h-6" /> 回報完成
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <button 
            onClick={() => setActiveTask(null)}
            className="flex items-center justify-center gap-2 py-4 text-slate-400 font-bold text-xs uppercase tracking-widest hover:text-indigo-600 transition-colors"
          >
            <History className="w-4 h-4" /> 返回任務搜尋
          </button>
        </div>
      )}
      
      {/* 底部狀態列 */}
      <footer className="bg-indigo-950 p-3 text-center">
        <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">
          異常處理完成後將自動進入品保覆驗流程
        </p>
      </footer>
    </div>
  );
};
