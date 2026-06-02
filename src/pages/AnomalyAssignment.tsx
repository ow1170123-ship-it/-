
import React, { useState } from 'react';
import { 
  Users, 
  Clock, 
  AlertTriangle, 
  Send,
  Search,
  Filter,
  CheckCircle2,
  MoreVertical
} from 'lucide-react';
import { 
  AbnormalityRecord, 
  AbnormalityStatus 
} from '../types/quality';

const mockAbnormalities: AbnormalityRecord[] = [
  {
    id: 'AB001',
    inspectionId: 'IN001',
    caseNumber: 'ERR-2026-0520-01',
    serialNumber: 'SN20260520',
    itemId: '3',
    itemName: '液壓系統 - 管路密合度',
    description: '壓力測試後觀察到軟管接頭有持續滲油現象，初步判定為迫緊環損壞。',
    occurredAt: '2026-05-20 10:15',
    status: AbnormalityStatus.Open,
  },
  {
    id: 'AB002',
    inspectionId: 'IN002',
    caseNumber: 'ERR-2026-0520-02',
    serialNumber: 'SN20260521',
    itemId: '1',
    itemName: '外觀件 - 烤漆完整性',
    description: '左側車身護蓋有 5cm 長度刮傷深度露底漆。',
    occurredAt: '2026-05-20 11:30',
    status: AbnormalityStatus.Assigned,
    assignedTo: '王大同',
  }
];

const maintenanceTeam = ['王大同', '李小亮', '張強', '陳建國'];

export const AnomalyAssignment = () => {
  const [records, setRecords] = useState<AbnormalityRecord[]>(mockAbnormalities);
  const [selectedRecord, setSelectedRecord] = useState<AbnormalityRecord | null>(null);

  const handleAssign = (userId: string) => {
    if (!selectedRecord) return;
    const updated = records.map(r => 
      r.id === selectedRecord.id 
        ? { ...r, status: AbnormalityStatus.Assigned, assignedTo: userId } 
        : r
    );
    setRecords(updated);
    setSelectedRecord(null);
  };

  return (
    <div className="flex h-screen bg-[#f8fafc]">
      {/* 左側列表 */}
      <div className="w-1/3 flex flex-col border-r bg-white shadow-sm">
        <header className="p-4 border-b flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <h1 className="text-xl font-black text-slate-800">異常處理指派</h1>
            <span className="px-2 py-0.5 bg-rose-100 text-rose-600 text-[10px] font-bold rounded-full">
              待指派: {records.filter(r => r.status === AbnormalityStatus.Open).length}
            </span>
          </div>
          <div className="relative">
            <input 
              type="text" 
              placeholder="搜尋單號、機號..." 
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          </div>
        </header>

        <div className="flex-1 overflow-auto">
          {records.map(record => (
            <button 
              key={record.id}
              onClick={() => setSelectedRecord(record)}
              className={`w-full p-6 text-left border-b transition-colors relative ${
                selectedRecord?.id === record.id ? 'bg-blue-50/50' : 'hover:bg-slate-50'
              }`}
            >
              {selectedRecord?.id === record.id && (
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-blue-600" />
              )}
              <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{record.caseNumber}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold border ${
                  record.status === AbnormalityStatus.Open 
                    ? 'bg-rose-50 border-rose-100 text-rose-600' 
                    : 'bg-indigo-50 border-indigo-100 text-indigo-600'
                }`}>
                  {record.status === AbnormalityStatus.Open ? '待指派' : '處理中'}
                </span>
              </div>
              <h3 className="font-bold text-slate-800 mb-1">{record.itemName}</h3>
              <div className="flex items-center gap-3 text-xs text-slate-500">
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {record.occurredAt}
                </div>
                <div className="font-mono font-bold text-blue-600">{record.serialNumber}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 右側細節與指派牆 */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {selectedRecord ? (
          <>
            <main className="flex-1 overflow-auto p-12 bg-white">
              <div className="max-w-3xl mx-auto space-y-10">
                <section>
                  <div className="flex items-center gap-2 text-rose-600 mb-4">
                    <AlertTriangle className="w-6 h-6" />
                    <h2 className="text-2xl font-black">異常明細</h2>
                  </div>
                  <div className="grid grid-cols-2 gap-8 bg-slate-50 p-8 rounded-3xl border border-slate-200">
                    <div className="space-y-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-slate-400 uppercase">機號</label>
                        <p className="font-mono font-black text-xl text-slate-800">{selectedRecord.serialNumber}</p>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-slate-400 uppercase">發生時間</label>
                        <p className="font-bold text-slate-700">{selectedRecord.occurredAt}</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-slate-400 uppercase">檢查項目</label>
                        <p className="font-bold text-slate-700">{selectedRecord.itemName}</p>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-slate-400 uppercase">異常單號</label>
                        <p className="font-mono font-bold text-slate-700">{selectedRecord.caseNumber}</p>
                      </div>
                    </div>
                    <div className="col-span-2 space-y-1 pt-4 border-t border-slate-200">
                      <label className="text-[10px] font-black text-slate-400 uppercase">異常描述</label>
                      <p className="text-slate-600 leading-relaxed">{selectedRecord.description}</p>
                    </div>
                  </div>
                </section>

                <section className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-slate-800">
                      <Users className="w-6 h-6" />
                      <h2 className="text-2xl font-black">指派處理人員</h2>
                    </div>
                    <span className="text-sm text-slate-400 italic">選取後系統將自動發送 APP 通知</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {maintenanceTeam.map(name => (
                      <button 
                        key={name}
                        onClick={() => handleAssign(name)}
                        className={`group p-6 border-2 rounded-2xl flex items-center justify-between transition-all ${
                          selectedRecord.assignedTo === name 
                            ? 'border-blue-600 bg-blue-50' 
                            : 'border-slate-100 hover:border-blue-200 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-slate-200 rounded-full flex items-center justify-center font-bold text-slate-500 overflow-hidden relative">
                             {name[0]}
                             {selectedRecord.assignedTo === name && (
                               <div className="absolute inset-0 bg-blue-600 flex items-center justify-center text-white">
                                 <CheckCircle2 className="w-6 h-6" />
                               </div>
                             )}
                          </div>
                          <div className="text-left">
                            <p className="font-bold text-slate-800">{name}</p>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">維修組</p>
                          </div>
                        </div>
                        <Send className={`w-5 h-5 transition-transform group-hover:translate-x-1 ${
                          selectedRecord.assignedTo === name ? 'text-blue-600' : 'text-slate-300'
                        }`} />
                      </button>
                    ))}
                  </div>
                </section>
              </div>
            </main>
            <footer className="p-4 bg-white border-t flex justify-end gap-3 shadow-2xl relative z-10">
               <button 
                onClick={() => setSelectedRecord(null)}
                className="px-6 py-2 font-bold text-slate-500 hover:text-slate-700"
               >
                 取消
               </button>
               <button className="px-10 py-2 bg-slate-900 text-white font-bold rounded-xl active:scale-95 transition-transform">
                 確認指派
               </button>
            </footer>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-12 text-center text-slate-400 space-y-4">
            <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center">
              <Filter className="w-12 h-12 opacity-20" />
            </div>
            <h3 className="text-xl font-black text-slate-800">請從左側選擇待指派的異常項目</h3>
            <p className="max-w-sm mx-auto text-sm">此清單包含現場品保人員檢驗時所產生的所有 NG 項目，您需要指定對應的處理人員進行修繕。</p>
          </div>
        )}
      </div>
    </div>
  );
};
