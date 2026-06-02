
import React, { useState, useEffect } from 'react';
import { 
  QrCode, 
  Search, 
  Camera, 
  CheckCircle2, 
  AlertCircle, 
  ChevronRight, 
  ChevronLeft,
  Navigation as NavigationIcon,
  Globe,
  Wifi,
  History,
  BookOpen,
  Info
} from 'lucide-react';
import { 
  InspectionItem, 
  InspectionStatus, 
  VehicleChecklist
} from '../types/quality';

// 模擬從 ERP 取得的檢查項目
const mockTemplate: Partial<InspectionItem>[] = [
  { id: '1', category: '外觀件', item: '烤漆完整性', content: '全車烤漆有無刮傷或色差', judgmentType: 'YN' },
  { id: '2', category: '動力系統', item: '機油液位', content: '檢查機油尺刻度', judgmentType: 'Value', standardValue: 'L-H 之間' },
  { id: '3', category: '液壓系統', item: '管路密合度', content: '壓力測試有無滲漏', judgmentType: 'Photo' },
  { id: '4', category: '電控系統', item: '燈光測試', content: '大燈、方向燈、倒車燈', judgmentType: 'YN' },
  { id: '5', category: '安全裝置', item: '緊急斷電開關', content: '動作測試', judgmentType: 'Reinspect' },
];

export const QualityInspection = () => {
  const [serialNumber, setSerialNumber] = useState('');
  const [checklist, setChecklist] = useState<VehicleChecklist | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isScanning, setIsScanning] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [sopMode, setSopMode] = useState<string | null>(null);

  // 模擬條碼掃描後帶入資料 (ERP API 介接)
  const handleFetchChecklist = () => {
    if (!serialNumber) return;
    
    // 模擬 API 延遲
    const loadingToast = setTimeout(() => {
      setChecklist({
        id: Math.random().toString(36).substr(2, 9),
        serialNumber: serialNumber,
        model: 'AX-5000',
        productionDate: '2026-05-15',
        inspectorName: '現場人員 A',
        inspectorId: 'OP001',
        status: InspectionStatus.Incomplete,
        items: mockTemplate.map((t, idx) => ({
          ...t,
          result: null,
          isAbnormal: false,
          requiresReinspection: t.judgmentType === 'Reinspect',
          sopUrl: idx === 0 ? 'SOP-2026-EXT-01' : undefined
        } as InspectionItem)),
        abnormalities: [],
      });
    }, 500);
  };

  const handleUpdateItem = (update: Partial<InspectionItem>) => {
    if (!checklist) return;
    const newItems = [...checklist.items];
    newItems[currentIndex] = { ...newItems[currentIndex], ...update };
    
    // 如果結果為 NG，標記為異常
    if (update.result === 'NG') {
      newItems[currentIndex].isAbnormal = true;
    } else if (update.result === 'OK') {
      newItems[currentIndex].isAbnormal = false;
    }

    setChecklist({ ...checklist, items: newItems });
  };

  const currentItem = checklist?.items[currentIndex];

  return (
    <div className="flex flex-col h-screen bg-slate-50 font-sans">
      {/* 頂部導覽列 - 符合平板作業、不需登入、綁定內網 IP 標示 */}
      <header className="bg-slate-900 text-white p-4 flex justify-between items-center shadow-lg">
        <div className="flex items-center gap-3">
          <NavigationIcon className="w-6 h-6 text-blue-400" />
          <h1 className="text-xl font-bold tracking-tight">品質檢驗作業 <span className="text-xs font-normal opacity-50 ml-2">v1.2</span></h1>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 bg-blue-500/20 px-3 py-1 rounded-full border border-blue-500/30 text-[10px]">
            <Globe className="w-3 h-3 text-blue-400" />
            <span>ERP API CONNECTED</span>
          </div>
          <div className="flex items-center gap-2 bg-emerald-500/20 px-3 py-1 rounded-full border border-emerald-500/30 text-[10px]">
            <Wifi className="w-3 h-3 text-emerald-400" />
            <span>內網 IP: 192.168.1.105</span>
          </div>
        </div>
      </header>

      {/* 搜尋與機號輸入 */}
      {!checklist ? (
        <div className="flex-1 flex flex-col items-center justify-center p-6 gap-8">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-black text-slate-800">請輸入或掃描機號</h2>
            <p className="text-slate-500">系統將自動帶出 ERP 生產檢查表</p>
          </div>
          
          <div className="w-full max-w-md space-y-4">
            <div className="relative">
              <input 
                type="text" 
                value={serialNumber}
                onChange={(e) => setSerialNumber(e.target.value)}
                placeholder="輸入機號 (EX: SN20260520)"
                className="w-full pl-12 pr-4 py-5 text-2xl font-mono bg-white border-2 border-slate-200 rounded-2xl shadow-xl focus:border-blue-500 focus:outline-none transition-all"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-6 h-6" />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => setIsScanning(true)}
                className="flex items-center justify-center gap-2 bg-slate-800 text-white py-4 rounded-2xl font-bold hover:bg-slate-700 transition shadow-lg active:scale-95"
              >
                <QrCode className="w-5 h-5" /> 掃描條碼
              </button>
              <button 
                onClick={handleFetchChecklist}
                className="flex items-center justify-center gap-2 bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-500 transition shadow-lg active:scale-95"
              >
                確認進入
              </button>
            </div>
          </div>

          <div className="text-xs text-slate-400 font-bold border border-slate-200 px-4 py-2 rounded-lg italic">
            * 此模組綁定現場內網，不需登入即可操作
          </div>
        </div>
      ) : (
        /* 檢驗作業介面 */
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* 機號資訊列 */}
          <div className="bg-white border-b p-4 flex justify-between items-center">
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">Current Vehicle</span>
              <div className="flex items-center gap-3">
                <h3 className="text-2xl font-black text-slate-800">{checklist.serialNumber}</h3>
                <span className="px-2 py-0.5 bg-slate-200 text-slate-700 text-[10px] font-bold rounded">{checklist.model}</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs font-bold text-slate-400">進度</div>
              <div className="text-lg font-black text-blue-600">{currentIndex + 1} / {checklist.items.length}</div>
            </div>
          </div>

          {/* 檢查項目主卡片 */}
          <div className="flex-1 overflow-auto p-4 flex flex-col gap-4">
            <div className="bg-white rounded-3xl shadow-xl p-8 flex-1 flex flex-col">
              <div className="mb-6 flex justify-between items-start">
                <div>
                  <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full mb-2">
                    {currentItem?.category}
                  </span>
                  <h4 className="text-3xl font-black text-slate-800">{currentItem?.item}</h4>
                </div>
                {currentItem?.sopUrl && (
                  <button 
                    onClick={() => setSopMode(currentItem.sopUrl)}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-xl font-black text-sm hover:bg-blue-100 transition-all"
                  >
                    <BookOpen className="w-4 h-4" /> SOP 說明
                  </button>
                )}
              </div>

              <div className="bg-slate-50 p-6 rounded-2xl border border-dashed border-slate-300 mb-8 flex-1">
                <p className="text-slate-600 text-lg leading-relaxed">{currentItem?.content}</p>
                {currentItem?.standardValue && (
                  <div className="mt-4 flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-400">標準值:</span>
                    <span className="text-slate-800 font-mono font-bold">{currentItem.standardValue}</span>
                  </div>
                )}
              </div>

              {/* 錄入區域 */}
              <div className="space-y-6">
                {currentItem?.judgmentType === 'Value' && (
                  <div className="space-y-4">
                    <label className="text-xs font-bold text-slate-500">輸入量測數值</label>
                    <input 
                      type="text" 
                      className="w-full text-center text-4xl font-mono bg-slate-100 border-2 border-transparent focus:border-blue-500 rounded-2xl py-4 outline-none transition-all"
                      placeholder="0.00"
                      value={currentItem.actualValue || ''}
                      onChange={(e) => handleUpdateItem({ actualValue: e.target.value })}
                    />
                  </div>
                )}

                <div className="grid grid-cols-3 gap-4">
                  <button 
                    onClick={() => handleUpdateItem({ result: 'OK' })}
                    className={`py-6 rounded-2xl flex flex-col items-center justify-center gap-2 transition-all border-4 ${
                      currentItem?.result === 'OK' 
                        ? 'bg-emerald-500 border-emerald-600 text-white shadow-lg scale-105' 
                        : 'bg-white border-slate-100 text-slate-400 hover:bg-slate-50'
                    }`}
                  >
                    <CheckCircle2 className="w-8 h-8" />
                    <span className="font-black text-lg">合格 (Y)</span>
                  </button>
                  <button 
                    onClick={() => handleUpdateItem({ result: 'NG' })}
                    className={`py-6 rounded-2xl flex flex-col items-center justify-center gap-2 transition-all border-4 ${
                      currentItem?.result === 'NG' 
                        ? 'bg-rose-500 border-rose-600 text-white shadow-lg scale-105' 
                        : 'bg-white border-slate-100 text-slate-400 hover:bg-slate-50'
                    }`}
                  >
                    <AlertCircle className="w-8 h-8" />
                    <span className="font-black text-lg">不合格 (N)</span>
                  </button>
                   <button 
                    onClick={() => handleUpdateItem({ result: 'RE', requiresReinspection: true })}
                    className={`py-6 rounded-2xl flex flex-col items-center justify-center gap-2 transition-all border-4 ${
                      currentItem?.result === 'RE' 
                        ? 'bg-amber-500 border-amber-600 text-white shadow-lg scale-105' 
                        : 'bg-white border-slate-100 text-slate-400 hover:bg-slate-50'
                    }`}
                  >
                    <History className="w-8 h-8" />
                    <span className="font-black text-lg">需覆驗 (RE)</span>
                  </button>
                </div>

                {currentItem?.result === 'NG' && (
                  <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                    <label className="text-[10px] font-black text-rose-500 uppercase tracking-widest block mb-2">請選擇異常原因 (代碼下拉挑選)</label>
                    <select 
                      className="w-full p-4 bg-rose-50 border-2 border-rose-100 rounded-2xl text-sm font-bold text-rose-900 outline-none focus:border-rose-400"
                      onChange={(e) => handleUpdateItem({ remark: (currentItem.remark ? currentItem.remark + ' ' : '') + '[' + e.target.value + ']' })}
                    >
                      <option value="">-- 選擇異常問題代碼 --</option>
                      <option value="EXT-001">EXT-001 烤漆刮傷</option>
                      <option value="POW-052">POW-052 油箱蓋開關失效</option>
                      <option value="HYD-021">HYD-021 接頭滲油</option>
                      <option value="ELE-103">ELE-103 線路接觸不良</option>
                      <option value="OTH-999">其他異常</option>
                    </select>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                   <button className="flex items-center justify-center gap-2 bg-slate-100 text-slate-600 py-4 rounded-xl font-bold">
                    <Camera className="w-5 h-5" /> 現場拍照
                  </button>
                  <div className="flex-1">
                    <input 
                      type="text" 
                      placeholder="填寫備註..."
                      className="w-full h-full px-4 bg-slate-100 border-none rounded-xl text-sm focus:ring-2 focus:ring-blue-500 transition-all"
                      value={currentItem?.remark || ''}
                      onChange={(e) => handleUpdateItem({ remark: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 底部按鈕 */}
          <footer className="bg-white border-t p-4 flex gap-4">
            <button 
              onClick={() => setShowHistory(true)}
              className="px-6 py-4 bg-slate-800 text-white rounded-2xl shadow-lg flex items-center gap-2"
            >
              <History className="w-6 h-6" />
              <span className="font-bold hidden md:block">檢查歷程</span>
            </button>
            <button 
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex(prev => prev - 1)}
              className="px-6 py-4 bg-slate-100 text-slate-400 rounded-2xl disabled:opacity-30 translate-x-1/2 md:translate-x-0"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>
            <button 
              onClick={() => {
                if (currentIndex < checklist.items.length - 1) {
                  setCurrentIndex(prev => prev + 1);
                } else {
                  // 提交檢查
                  setChecklist(null);
                  setSerialNumber('');
                }
              }}
              className="flex-1 bg-slate-900 border-4 border-slate-900 text-white text-xl font-black rounded-2xl active:bg-black transition-all hover:bg-slate-800"
            >
              {currentIndex === checklist.items.length - 1 ? '提交檢驗結果' : '下一項'} <ChevronRight className="inline ml-1 w-6 h-6" />
            </button>
          </footer>
        </div>
      )}

      {/* 歷史紀錄側欄 */}
      {showHistory && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end">
          <div className="w-full max-w-sm bg-white h-full shadow-2xl p-8 flex flex-col animate-in slide-in-from-right duration-300">
             <div className="flex justify-between items-center mb-8">
               <h3 className="text-2xl font-black text-slate-800">檢查歷程</h3>
               <button onClick={() => setShowHistory(false)} className="text-slate-400 pb-1 text-2xl">×</button>
             </div>
             <div className="flex-1 overflow-auto space-y-3">
               {checklist?.items.map((item, idx) => (
                 <div 
                   key={item.id} 
                   onClick={() => { setCurrentIndex(idx); setShowHistory(false); }}
                   className={`p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                    idx === currentIndex ? 'border-blue-500 bg-blue-50' : 'border-slate-100 hover:bg-slate-50'
                   }`}
                 >
                   <div>
                     <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">{item.category}</p>
                     <p className="font-bold text-slate-700">{item.item}</p>
                   </div>
                   <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black ${
                     item.result === 'OK' ? 'bg-emerald-100 text-emerald-600' :
                     item.result === 'NG' ? 'bg-rose-100 text-rose-600' :
                     item.result === 'RE' ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 text-slate-300'
                   }`}>
                     {item.result || '-'}
                   </div>
                 </div>
               ))}
             </div>
          </div>
        </div>
      )}

      {/* SOP 彈出視窗 */}
      {sopMode && (
        <div className="fixed inset-0 z-[60] bg-slate-900/90 backdrop-blur flex items-center justify-center p-6">
           <div className="bg-white w-full max-w-4xl h-[80vh] rounded-[40px] flex flex-col overflow-hidden shadow-2xl">
              <div className="p-6 bg-slate-50 border-b flex justify-between items-center">
                 <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-600 rounded-2xl flex items-center justify-center text-white">
                       <BookOpen className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-black text-slate-800 tracking-tight">標準作業程序 (SOP) : {sopMode}</h3>
                 </div>
                 <button onClick={() => setSopMode(null)} className="px-6 py-2 bg-slate-900 text-white font-black rounded-xl active:scale-95 transition-all">關閉本頁</button>
              </div>
              <div className="flex-1 p-10 flex flex-col items-center justify-center gap-6 text-slate-300">
                 <div className="w-full h-full bg-slate-50 rounded-3xl border-4 border-dashed border-slate-100 flex flex-col items-center justify-center gap-4">
                    <BookOpen className="w-20 h-20 opacity-10" />
                    <p className="text-sm font-bold opacity-30 text-center px-20">SOP 文件內容將在此處渲染 (PDF/Image 預覽模組)</p>
                    <div className="flex gap-4">
                      {[1,2,3].map(i => <div key={i} className="w-24 h-32 bg-slate-200/50 rounded-lg animate-pulse" />)}
                    </div>
                 </div>
              </div>
              <div className="p-6 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest border-t">
                 Document Controlled by QMS Division
              </div>
           </div>
        </div>
      )}

      {/* 模擬掃描 Overlay */}
      {isScanning && (
        <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center overflow-hidden">
          <div className="flex-1 w-full relative">
            <div className="absolute inset-x-0 top-[30%] border-t-2 border-red-500 animate-pulse shadow-[0_0_15px_rgba(239,68,68,1)]" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[80vw] h-[80vw] max-w-sm max-h-sm border-4 border-white/30 rounded-3xl" />
            </div>
          </div>
          <div className="bg-slate-900 w-full p-8 text-center text-white">
            <p className="text-xl font-bold mb-6">對準機號條碼</p>
            <button 
              onClick={() => {
                setIsScanning(false);
                setSerialNumber('SN20260520');
              }}
              className="w-full bg-blue-600 py-4 rounded-xl font-bold active:scale-95 transition-transform"
            >
              模擬掃描成功
            </button>
            <button onClick={() => setIsScanning(false)} className="mt-4 text-xs opacity-50 uppercase tracking-widest">Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
};
