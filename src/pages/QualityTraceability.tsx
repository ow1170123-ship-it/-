
import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Calendar, 
  QrCode, 
  Eye, 
  FileText,
  Clock,
  History,
  Image as ImageIcon,
  CheckCircle2,
  AlertCircle,
  MoreHorizontal,
  ChevronRight,
  Database
} from 'lucide-react';

export const QualityTraceability = () => {
  return (
    <div className="flex flex-col h-screen bg-[#f1f5f9] p-8 overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto w-full flex flex-col h-full gap-8">
        
        {/* Header */}
        <header className="flex justify-between items-end">
          <div className="flex gap-4 items-center">
            <div className="w-16 h-16 bg-blue-600 rounded-3xl flex items-center justify-center text-white shadow-2xl relative overflow-hidden group">
               <Database className="w-8 h-8 relative z-10" />
               <div className="absolute inset-0 bg-blue-700 translate-y-full group-hover:translate-y-0 transition-transform" />
            </div>
            <div>
              <h1 className="text-4xl font-black text-slate-800 tracking-tighter">成車檢查紀錄查詢</h1>
              <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mt-1">Quality Traceability & History</p>
            </div>
          </div>
          <div className="flex bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm">
             <button className="px-6 py-2 bg-slate-900 text-white rounded-xl font-bold text-sm">全部紀錄</button>
             <button className="px-6 py-2 text-slate-500 font-bold text-sm hover:text-slate-800 transition-colors">異常追蹤</button>
          </div>
        </header>

        {/* 搜尋條件區 */}
        <div className="bg-white p-8 rounded-[40px] shadow-sm border border-slate-200 grid grid-cols-4 gap-6">
           <div className="space-y-2">
             <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">機號 / 條碼</label>
             <div className="relative">
               <input type="text" placeholder="SN..." className="w-full pl-10 pr-4 py-3 bg-slate-50 border-none rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500 transition-all font-mono" />
               <QrCode className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
             </div>
           </div>
           <div className="space-y-2">
             <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">檢查日期區間</label>
             <div className="relative">
               <input type="text" placeholder="YYYY-MM-DD" className="w-full pl-10 pr-4 py-3 bg-slate-50 border-none rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500 transition-all" />
               <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
             </div>
           </div>
           <div className="space-y-2">
             <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">檢查人員</label>
             <select className="w-full px-4 py-3 bg-slate-50 border-none rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500 transition-all appearance-none">
                <option>全部人員</option>
                <option>陳曉明</option>
                <option>李大華</option>
             </select>
           </div>
           <div className="flex items-end gap-3">
              <button className="flex-1 bg-blue-600 text-white font-black py-3 rounded-2xl shadow-lg hover:bg-blue-500 transition-all active:scale-95">
                執行查詢
              </button>
              <button className="p-3 bg-slate-100 text-slate-400 rounded-2xl hover:bg-slate-200 transition-all">
                <Filter className="w-5 h-5" />
              </button>
           </div>
        </div>

        {/* 查詢結果清單 */}
        <div className="flex-1 overflow-auto space-y-4 pr-2">
           <TraceabilityCard 
            serial="SN20260520" 
            model="AX-5000" 
            date="2026-05-20" 
            inspector="現場人員 A" 
            status="Complete"
            abnormalCount={2}
            supervisor="林組長 (已確認)"
           />
           <TraceabilityCard 
            serial="SN20260515" 
            model="AX-3000" 
            date="2026-05-15" 
            inspector="現場人員 B" 
            status="Complete"
            abnormalCount={0}
            supervisor="林組長 (已確認)"
           />
        </div>

        {/* Footer */}
        <footer className="text-center py-4 opacity-30 text-[10px] font-black uppercase tracking-[0.3em] flex items-center justify-center gap-3">
          <History className="w-3 h-3" /> Data Retention Policy: 10 Years Historical Data
        </footer>
      </div>
    </div>
  );
};

const TraceabilityCard = ({ serial, model, date, inspector, status, abnormalCount, supervisor }: any) => (
  <div className="bg-white p-8 rounded-[40px] shadow-sm border border-slate-100 flex items-center justify-between group hover:shadow-xl transition-all cursor-pointer">
    <div className="flex items-center gap-10">
       <div className="space-y-1">
         <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest">Serial Number</span>
         <h4 className="text-2xl font-black text-slate-800 font-mono tracking-tighter">{serial}</h4>
         <span className="text-xs font-bold text-slate-400 uppercase">{model}</span>
       </div>
       
       <div className="h-12 w-px bg-slate-100" />

       <div className="flex gap-12 text-sm font-bold text-slate-600">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[10px] font-black text-slate-300 uppercase tracking-widest">
              <Calendar className="w-3 h-3" /> Date
            </div>
            <p>{date}</p>
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[10px] font-black text-slate-300 uppercase tracking-widest">
              <FileText className="w-3 h-3" /> Inspector
            </div>
            <p>{inspector}</p>
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[10px] font-black text-slate-300 uppercase tracking-widest">
              <AlertCircle className="w-3 h-3" /> Result
            </div>
            <p className={abnormalCount > 0 ? 'text-rose-600' : 'text-emerald-600'}>
              {abnormalCount > 0 ? `${abnormalCount} 異常案件` : '檢查合格'}
            </p>
          </div>
       </div>
    </div>

    <div className="flex items-center gap-6">
      <div className="text-right">
         <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1">Supervisor</p>
         <div className="flex items-center gap-2 text-emerald-600 text-xs font-black">
           <CheckCircle2 className="w-4 h-4" /> {supervisor}
         </div>
      </div>
      <div className="p-4 bg-slate-50 rounded-2xl group-hover:bg-blue-600 group-hover:text-white transition-all shadow-inner">
        <ChevronRight className="w-6 h-6" />
      </div>
    </div>
  </div>
);
