
import React, { useState } from 'react';
import { 
  AlertTriangle, 
  CheckCircle, 
  Search, 
  Filter, 
  ShieldAlert, 
  ShieldCheck, 
  ArrowRight,
  ClipboardList,
  MessageSquare,
  FileText,
  Calendar
} from 'lucide-react';
import { cn } from '../lib/utils';

interface ComplaintDeterminationRecord {
  id: string;
  complaintNo: string;
  customerName: string;
  model: string;
  issueDesc: string;
  status: 'Pending' | 'Significant' | 'NonSignificant';
  stage: 1 | 2;
  determinationDate?: string;
  determiner?: string;
}

const mockComplaints: ComplaintDeterminationRecord[] = [
  { id: '1', complaintNo: 'CS-2026-001', customerName: '大榮物流', model: 'AX-5000', issueDesc: '主液壓缸滲油嚴重，影響作業安全', status: 'Pending', stage: 1 },
  { id: '2', complaintNo: 'CS-2026-002', customerName: '長榮海運', model: 'BX-2000', issueDesc: '儀表板背光故障', status: 'NonSignificant', stage: 1, determinationDate: '2026-05-18', determiner: '王大同' },
  { id: '3', complaintNo: 'CS-2026-003', customerName: '統一超商', model: 'CX-1000', issueDesc: '轉向機構異常磨損', status: 'Pending', stage: 1 },
];

export const ComplaintDetermination = () => {
  const [selectedId, setSelectedId] = useState<string | null>(mockComplaints[0].id);
  const selected = mockComplaints.find(c => c.id === selectedId);

  return (
    <div className="flex h-screen bg-[#f8fafc] overflow-hidden">
      {/* Sidebar List */}
      <aside className="w-96 bg-white border-r border-slate-200 flex flex-col shadow-sm">
        <div className="p-6 border-b border-slate-100">
          <div className="flex items-center gap-2 text-rose-500 font-bold text-xs uppercase tracking-widest mb-2">
            <ClipboardList className="w-3 h-3" /> Service Complaints
          </div>
          <h2 className="text-2xl font-black text-slate-800">客訴單判定作業</h2>
        </div>
        
        <div className="p-4 bg-slate-50 border-b border-slate-100">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="搜尋編號或客戶..." 
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-rose-500/10 focus:border-rose-500 transition-all"
            />
          </div>
        </div>

        <div className="flex-1 overflow-auto">
          {mockComplaints.map((item) => (
            <button
              key={item.id}
              onClick={() => setSelectedId(item.id)}
              className={cn(
                "w-full p-6 text-left border-b border-slate-50 transition-all hover:bg-slate-50",
                selectedId === item.id && "bg-rose-50/30 border-l-4 border-l-rose-500"
              )}
            >
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-mono font-bold text-slate-400">{item.complaintNo}</span>
                <span className={cn(
                  "px-2 py-0.5 rounded text-[10px] font-black uppercase",
                  item.status === 'Pending' ? "bg-amber-100 text-amber-700" :
                  item.status === 'Significant' ? "bg-rose-100 text-rose-700" : "bg-emerald-100 text-emerald-700"
                )}>
                  {item.status === 'Pending' ? '待判定' : item.status === 'Significant' ? '重大異常' : '非重大異常'}
                </span>
              </div>
              <h4 className="font-bold text-slate-800 mb-1">{item.customerName}</h4>
              <p className="text-xs text-slate-500 line-clamp-1">{item.issueDesc}</p>
            </button>
          ))}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto p-10">
        {selected ? (
          <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
            {/* Header */}
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2">{selected.complaintNo}</h1>
                <div className="flex gap-4">
                   <div className="flex items-center gap-2 px-3 py-1 bg-white border border-slate-200 rounded-lg shadow-sm">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">機型</span>
                      <span className="text-sm font-bold text-slate-700">{selected.model}</span>
                   </div>
                   <div className="flex items-center gap-2 px-3 py-1 bg-white border border-slate-200 rounded-lg shadow-sm">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">目前階段</span>
                      <span className="text-sm font-bold text-blue-600">第 {selected.stage} 階段判定</span>
                   </div>
                </div>
              </div>
              <button className="px-6 py-2 bg-slate-900 text-white font-black text-sm rounded-xl hover:bg-black transition-all">
                檢視原始客訴單
              </button>
            </div>

            {/* 客訴內容 */}
            <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm space-y-6">
               <div className="flex items-center gap-2 border-l-4 border-rose-500 pl-4">
                  <h3 className="text-xl font-black text-slate-800">問題描述</h3>
               </div>
               <div className="p-6 bg-slate-50 rounded-2xl text-slate-700 leading-relaxed font-medium">
                  {selected.issueDesc}
               </div>
               <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 border border-slate-100 rounded-2xl flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-500">
                      <Calendar className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">受理日期</p>
                      <p className="text-sm font-bold text-slate-700">2026-05-15</p>
                    </div>
                  </div>
                  <div className="p-4 border border-slate-100 rounded-2xl flex items-center gap-4">
                    <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-500">
                      <MessageSquare className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">客戶反饋渠道</p>
                      <p className="text-sm font-bold text-slate-700">售後服務 App</p>
                    </div>
                  </div>
               </div>
            </div>

            {/* 判定作業 */}
            <div className="grid grid-cols-2 gap-8">
               {/* 判定結果 */}
               <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm space-y-6">
                  <h3 className="text-xl font-black text-slate-800">判定結果</h3>
                  <div className="space-y-4">
                    <button className={cn(
                      "w-full p-6 border-2 rounded-3xl flex items-center gap-4 transition-all group",
                      selected.status === 'Significant' ? "border-rose-500 bg-rose-50/50" : "border-slate-100 hover:border-rose-200 hover:bg-rose-50/20"
                    )}>
                      <div className={cn(
                        "w-12 h-12 rounded-2xl flex items-center justify-center transition-colors",
                        selected.status === 'Significant' ? "bg-rose-500 text-white" : "bg-slate-100 text-slate-400 group-hover:bg-rose-100 group-hover:text-rose-500"
                      )}>
                        <ShieldAlert className="w-6 h-6" />
                      </div>
                      <div className="text-left">
                        <p className={cn("font-black mb-0.5", selected.status === 'Significant' ? "text-rose-600" : "text-slate-700")}>重大異常</p>
                        <p className="text-[10px] font-medium text-slate-400 lowercase">Requires immediate isolation & Root cause analysis</p>
                      </div>
                    </button>

                    <button className={cn(
                      "w-full p-6 border-2 rounded-3xl flex items-center gap-4 transition-all group",
                      selected.status === 'NonSignificant' ? "border-emerald-500 bg-emerald-50/50" : "border-slate-100 hover:border-emerald-200 hover:bg-emerald-50/20"
                    )}>
                      <div className={cn(
                        "w-12 h-12 rounded-2xl flex items-center justify-center transition-colors",
                        selected.status === 'NonSignificant' ? "bg-emerald-500 text-white" : "bg-slate-100 text-slate-400 group-hover:bg-emerald-100 group-hover:text-emerald-500"
                      )}>
                        <ShieldCheck className="w-6 h-6" />
                      </div>
                      <div className="text-left">
                        <p className={cn("font-black mb-0.5", selected.status === 'NonSignificant' ? "text-emerald-600" : "text-slate-700")}>非重大異常</p>
                        <p className="text-[10px] font-medium text-slate-400 lowercase">Standard maintenance or minor component wear</p>
                      </div>
                    </button>
                  </div>
               </div>

               {/* 矯正作業預留 */}
               <div className="bg-slate-900 p-8 rounded-[32px] text-white space-y-6 shadow-2xl">
                  <div className="flex justify-between items-center">
                    <h3 className="text-xl font-black">第二階段矯正作業</h3>
                    <div className="px-3 py-1 bg-white/10 rounded-full text-[10px] font-black uppercase tracking-widest text-slate-400 border border-white/5">Reserved</div>
                  </div>
                  <p className="text-sm text-slate-400 font-medium leading-relaxed">
                    此區域已預留供第二階段矯正對策擬定與執行驗證。若判定為「重大異常」，系統將自動啟動 8D 流程。
                  </p>
                  <div className="py-10 border-2 border-dashed border-white/10 rounded-3xl flex flex-col items-center justify-center gap-4 text-white/20">
                    <FileText className="w-12 h-12" />
                    <span className="text-xs font-black uppercase tracking-widest">Awaiting Case Activation</span>
                  </div>
                  <button className="w-full py-4 bg-rose-600 rounded-2xl font-black hover:bg-rose-500 transition-all active:scale-95 shadow-lg flex items-center justify-center gap-2">
                    確認判定並儲存 <ArrowRight className="w-4 h-4" />
                  </button>
               </div>
            </div>
          </div>
        ) : (
          <div className="h-full flex items-center justify-center text-slate-300 flex-col gap-4">
             <ClipboardList className="w-16 h-16 opacity-20" />
             <p className="font-bold">請由左側選擇客訴單進行判定</p>
          </div>
        )}
      </main>
    </div>
  );
};
