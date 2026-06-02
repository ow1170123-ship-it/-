
import React, { useState } from 'react';
import { 
  CheckCircle, 
  XSquare, 
  Clock, 
  FileCheck,
  Search,
  Eye,
  MessageSquare,
  Calendar,
  AlertCircle
} from 'lucide-react';
import { 
  VehicleChecklist, 
  InspectionStatus 
} from '../types/quality';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";

const mockPendingApprovals: VehicleChecklist[] = [
  {
    id: 'IN001',
    serialNumber: 'SN20260520',
    model: 'AX-5000',
    productionDate: '2026-05-20',
    inspectorId: 'OP001',
    inspectorName: '現場人員 A',
    status: InspectionStatus.AwaitingSupervision,
    items: [],
    abnormalities: [],
  },
  {
    id: 'IN002',
    serialNumber: 'SN20260521',
    model: 'BX-2000',
    productionDate: '2026-05-20',
    inspectorId: 'OP002',
    inspectorName: '李小美',
    status: InspectionStatus.Rejected,
    items: [],
    abnormalities: [],
  }
];

export const SupervisorConfirmation = () => {
  const [selectedCase, setSelectedCase] = useState<VehicleChecklist | null>(null);
  const [comment, setComment] = useState('');

  return (
    <div className="flex flex-col h-screen bg-[#f1f5f9]">
      {/* Header */}
      <header className="bg-white border-b px-8 py-4 flex justify-between items-center bg-gradient-to-r from-slate-900 to-slate-800 text-white">
        <div className="flex items-center gap-3">
          <FileCheck className="w-8 h-8 text-blue-400" />
          <h1 className="text-2xl font-black tracking-tight">成車檢查主管確認</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="bg-slate-700/50 px-4 py-1.5 rounded-lg border border-slate-600 flex items-center gap-2">
            <Clock className="w-4 h-4 text-blue-300" />
            <span className="text-sm font-bold">待處理: 5 件</span>
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* 左側清單 */}
        <div className="w-[60%] flex flex-col border-r bg-white">
          <div className="p-6 border-b flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="搜尋機號、人員..." 
                className="w-full pl-10 pr-4 py-2.5 bg-slate-100 border-none rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <select className="bg-slate-100 border-none rounded-xl px-4 text-sm font-bold text-slate-600">
              <option>全部狀態</option>
              <option>待審核</option>
              <option>已退回</option>
            </select>
          </div>

          <div className="flex-1 overflow-auto p-6">
            <Table>
              <TableHeader>
                <TableRow className="bg-slate-50 hover:bg-slate-50 border-b border-slate-200">
                  <TableHead className="font-black text-slate-800 uppercase text-[10px]">機號</TableHead>
                  <TableHead className="font-black text-slate-800 uppercase text-[10px]">檢查日期</TableHead>
                  <TableHead className="font-black text-slate-800 uppercase text-[10px]">檢查人員</TableHead>
                  <TableHead className="font-black text-slate-800 uppercase text-[10px]">結果</TableHead>
                  <TableHead className="font-black text-slate-800 uppercase text-[10px]">狀態</TableHead>
                  <TableHead className="text-right"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockPendingApprovals.map((item) => (
                  <TableRow 
                    key={item.id} 
                    className={`cursor-pointer transition-colors ${selectedCase?.id === item.id ? 'bg-blue-50/50' : 'hover:bg-slate-50'}`}
                    onClick={() => setSelectedCase(item)}
                  >
                    <TableCell className="font-mono font-black text-slate-700">{item.serialNumber}</TableCell>
                    <TableCell className="text-slate-500 text-xs font-bold">{item.productionDate}</TableCell>
                    <TableCell className="text-slate-700 font-bold">{item.inspectorName}</TableCell>
                    <TableCell>
                      <span className="px-2 py-1 bg-emerald-100 text-emerald-700 text-[10px] font-black rounded uppercase">Pass</span>
                    </TableCell>
                    <TableCell>
                       <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${stateStyle(item.status)}`}>
                        {item.status}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <button className="p-2 text-slate-400 hover:text-blue-600">
                        <Eye className="w-4 h-4" />
                      </button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>

        {/* 右側審核面板 */}
        <div className="flex-1 flex flex-col bg-slate-50">
          {selectedCase ? (
            <>
              <div className="flex-1 overflow-auto p-10">
                <div className="max-w-xl mx-auto space-y-8">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-6">
                    <h2 className="text-3xl font-black text-slate-900">{selectedCase.serialNumber}</h2>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Detail Review</span>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
                      <label className="text-[10px] font-black text-slate-400 uppercase mb-1 block">機型款式</label>
                      <p className="font-bold text-slate-800">{selectedCase.model}</p>
                    </div>
                    <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
                      <label className="text-[10px] font-black text-slate-400 uppercase mb-1 block">檢查員</label>
                      <p className="font-bold text-slate-800">{selectedCase.inspectorName}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                     <h3 className="text-lg font-black text-slate-800 flex items-center gap-2">
                       <AlertCircle className="w-5 h-5 text-blue-500" /> 檢驗概況
                     </h3>
                     <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-4">
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-slate-500 font-bold">檢查項目總數</span>
                          <span className="text-slate-900 font-black">45 項</span>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-slate-500 font-bold">異常單產出數</span>
                          <span className="text-rose-600 font-black">2 件</span>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-slate-500 font-bold">覆驗完成日期</span>
                          <span className="text-emerald-600 font-black">2026-05-20 14:30</span>
                        </div>
                     </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-lg font-black text-slate-800 flex items-center gap-2">
                      <MessageSquare className="w-5 h-5 text-indigo-500" /> 審核意見
                    </h3>
                    <textarea 
                      placeholder="輸入核准或退回的原因說明..."
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      className="w-full h-32 p-6 bg-white border border-slate-200 rounded-3xl shadow-inner text-sm outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                    />
                  </div>
                </div>
              </div>

              <footer className="p-6 bg-white border-t grid grid-cols-2 gap-4">
                 <button 
                  className="flex items-center justify-center gap-2 py-4 bg-rose-50 text-rose-600 border-2 border-rose-100 rounded-2xl font-black hover:bg-rose-100 transition-all active:scale-95"
                 >
                   <XSquare className="w-5 h-5" /> 退回補正
                 </button>
                 <button 
                  className="flex items-center justify-center gap-2 py-4 bg-slate-900 text-white border-2 border-slate-900 rounded-2xl font-black hover:bg-black transition-all shadow-xl active:scale-95"
                 >
                   <CheckCircle className="w-5 h-5" /> 核准確認
                 </button>
              </footer>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-20 text-center opacity-30">
               <FileCheck className="w-24 h-24 text-slate-400 mb-4" />
               <h3 className="text-xl font-bold">選擇左側專案進行核准</h3>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const stateStyle = (status: InspectionStatus) => {
  switch (status) {
    case InspectionStatus.AwaitingSupervision: return 'bg-yellow-50 border-yellow-100 text-yellow-600';
    case InspectionStatus.Rejected: return 'bg-rose-50 border-rose-100 text-rose-600';
    default: return 'bg-slate-50 border-slate-100 text-slate-400';
  }
};
