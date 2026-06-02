import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Search, Plus, Save, Trash2, Printer, ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import { cn } from '../lib/utils';

interface WarrantyCase {
  id: string;
  caseNumber: string;
  status: string;
  repairType: string;
  assignee: string;
  model: string;
  serialNumber: string;
  warrantyStart: string;
  warrantyEnd: string;
  productionDate: string;
  warrantyStatus: '保固中' | '無保固';
  isExtended: boolean;
  companyName: string;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  creator: string;
  createdAt: string;
  lastModifier: string;
  updatedAt: string;
  remarks: string;
  currentStep: number;
  imageUrl?: string;
}

const workflowStages = [
  { title: '報修受理', next: '檢測判斷' },
  { title: '檢測判斷', next: '零件維修' },
  { title: '零件維修', next: '完工驗收' },
  { title: '完工驗收', next: '結案送回' },
  { title: '結案送回', next: '流程結束' }
];

const mockData: WarrantyCase[] = [
  {
    id: '1',
    caseNumber: 'WC25041001',
    status: '處理中',
    repairType: '零件損壞',
    assignee: '王小明',
    model: 'A-1000',
    serialNumber: 'SN202310001',
    warrantyStart: '2023-01-01',
    warrantyEnd: '2025-01-01',
    productionDate: '2022-12-15',
    warrantyStatus: '保固中',
    isExtended: false,
    companyName: '台豐物流',
    contactName: '張經理',
    contactPhone: '0912-345-678',
    contactEmail: 'zhang@taifeng.com',
    creator: '陳曉明',
    createdAt: '2025-04-10',
    lastModifier: '王小明',
    updatedAt: '2025-04-11',
    remarks: '急件處理',
    currentStep: 2,
    imageUrl: 'https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: '2',
    caseNumber: 'WC25040902',
    status: '已結案',
    repairType: '定期保養',
    assignee: '李大華',
    model: 'B-2000',
    serialNumber: 'SN202310002',
    warrantyStart: '2022-05-20',
    warrantyEnd: '2023-05-20',
    productionDate: '2022-05-01',
    warrantyStatus: '無保固',
    isExtended: true,
    companyName: '大榮貨運',
    contactName: '林小姐',
    contactPhone: '0922-111-222',
    contactEmail: 'lin@darong.com',
    creator: '陳曉明',
    createdAt: '2025-04-09',
    lastModifier: '李大華',
    updatedAt: '2025-04-10',
    remarks: '保固已過期',
    currentStep: 4,
    imageUrl: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=1000&auto=format&fit=crop',
  }
];

export const WarrantyManagement = () => {
  const [selectedCase, setSelectedCase] = useState<WarrantyCase>(mockData[0]);

  const handleFieldChange = (field: keyof WarrantyCase, value: any) => {
    setSelectedCase(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="flex flex-col h-full bg-[#f0f7ff] -m-8 min-h-screen font-sans">
      {/* Header */}
      <header className="bg-[#1e40af] px-6 py-3 border-b border-blue-800 flex justify-between items-center shadow-md">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold text-white tracking-widest">產品保固管理系統</h1>
        </div>
        <nav className="text-sm font-bold text-blue-100 flex items-center gap-1">
          <button className="hover:text-white transition-colors px-2 py-1 rounded hover:bg-blue-700/30">保固管理</button>
          <span className="text-blue-400">/</span>
          <button className="hover:text-white transition-colors px-2 py-1 rounded hover:bg-blue-700/30">系統設定</button>
        </nav>
      </header>

      {/* Toolbar */}
      <div className="bg-white p-2 border-b border-blue-200 flex items-center gap-3 shadow-sm">
        <div className="flex items-center gap-2 px-3 py-1 bg-blue-50 rounded-full border border-blue-100 ml-2">
          <div className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
          <span className="text-[11px] font-bold text-blue-900 tracking-wider">案件處理</span>
        </div>
        
        <div className="h-4 w-px bg-blue-100 mx-1" />
        
        <div className="flex bg-white rounded border border-blue-200 overflow-hidden">
          <button className="px-4 py-1.5 text-xs font-bold text-blue-700 hover:bg-blue-50 border-r border-blue-100 flex items-center gap-1">
            <Search className="w-3 h-3" /> 搜尋
          </button>
          <button className="px-4 py-1.5 text-xs font-bold text-blue-700 hover:bg-blue-50 flex items-center gap-1">
            <Plus className="w-3 h-3" /> 新增
          </button>
        </div>

        <div className="flex bg-white rounded border border-blue-200 overflow-hidden opacity-50">
          <button className="px-4 py-1.5 text-xs font-bold text-blue-700 hover:bg-blue-50 border-r border-blue-100 flex items-center gap-1">
            <Save className="w-3 h-3" /> 儲存
          </button>
          <button className="px-4 py-1.5 text-xs font-bold text-blue-700 hover:bg-blue-50 flex items-center gap-1">
            <Trash2 className="w-3 h-3" /> 刪除
          </button>
        </div>

        <div className="flex items-center gap-2 ml-auto">
          <button className="px-4 py-1.5 text-xs font-bold text-blue-700 bg-white rounded border border-blue-200 hover:bg-blue-50 flex items-center gap-1">
            <Printer className="w-3 h-3" /> 列印
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden p-3 gap-3">
        {/* Left Pane: List */}
        <div className="w-[35%] flex flex-col bg-white border border-blue-200 rounded-lg shadow-sm overflow-hidden">
          <div className="bg-blue-50 p-2 border-b border-blue-100">
            <h2 className="text-xs font-bold text-blue-900">保固案件列表</h2>
          </div>
          <div className="flex-1 overflow-auto">
            <Table className="border-collapse">
              <TableHeader className="bg-blue-50/50 sticky top-0 z-10">
                <TableRow className="h-10">
                  <TableHead className="border-b border-blue-100 text-center font-bold text-blue-800 text-xs">案件號碼</TableHead>
                  <TableHead className="border-b border-blue-100 text-center font-bold text-blue-800 text-xs">客戶名稱</TableHead>
                  <TableHead className="border-b border-blue-100 text-center font-bold text-blue-800 text-xs">狀態</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockData.map((item) => (
                  <TableRow 
                    key={item.id} 
                    className={cn(
                      "h-10 hover:bg-blue-50 cursor-pointer transition-colors",
                      selectedCase.id === item.id && "bg-blue-100/50"
                    )}
                    onClick={() => setSelectedCase(item)}
                  >
                    <TableCell className="text-xs font-mono text-center">{item.caseNumber}</TableCell>
                    <TableCell className="text-xs text-center">{item.companyName}</TableCell>
                    <TableCell className="text-xs text-center">
                      <span className={cn(
                        "px-2 py-0.5 rounded text-[10px] font-bold",
                        item.status === '處理中' ? "bg-orange-100 text-orange-700" : "bg-green-100 text-green-700"
                      )}>
                        {item.status}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <div className="p-2 border-t border-blue-100 flex justify-between items-center bg-blue-50/30">
            <span className="text-[10px] text-blue-600 font-bold">共 {mockData.length} 筆</span>
            <div className="flex gap-1">
              <Button variant="outline" size="sm" className="h-7 px-2 text-[10px] font-bold border-blue-200 text-blue-700">
                <ChevronLeft className="w-3 h-3" />
              </Button>
              <Button variant="outline" size="sm" className="h-7 px-2 text-[10px] font-bold border-blue-200 text-blue-700">
                <ChevronRight className="w-3 h-3" />
              </Button>
            </div>
          </div>
        </div>

        {/* Right Pane: Form */}
        <div className="flex-1 flex flex-col bg-white border border-blue-200 rounded-lg shadow-sm overflow-hidden overflow-y-auto">
          <div className="p-6 space-y-8">
            {/* Workflow Section */}
            <section className="space-y-4">
              <div className="flex items-center gap-2 border-l-4 border-blue-600 pl-3">
                <h3 className="text-sm font-bold text-blue-900">案件處理流程</h3>
              </div>
              <div className="flex items-center justify-between gap-2 p-4 bg-blue-50/50 rounded-lg border border-blue-100">
                {workflowStages.map((stage, index) => (
                  <React.Fragment key={index}>
                    <div className="flex-1 flex flex-col items-center gap-2 relative">
                      <div className={cn(
                        "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all shadow-sm",
                        index < selectedCase.currentStep ? "bg-blue-600 border-blue-600 text-white" : 
                        index === selectedCase.currentStep ? "bg-white border-blue-600 text-blue-600 ring-4 ring-blue-100" :
                        "bg-white border-blue-200 text-blue-200"
                      )}>
                        {index + 1}
                      </div>
                      <div className="text-center">
                        <div className={cn(
                          "text-[11px] font-bold whitespace-nowrap",
                          index <= selectedCase.currentStep ? "text-blue-900" : "text-blue-300"
                        )}>
                          {stage.title}
                        </div>
                        {index === selectedCase.currentStep && (
                          <div className="text-[9px] text-blue-500 font-bold mt-1 bg-white px-2 py-0.5 rounded-full border border-blue-100 shadow-sm">
                            下一步：{stage.next}
                          </div>
                        )}
                      </div>
                    </div>
                    {index < workflowStages.length - 1 && (
                      <div className={cn(
                        "h-0.5 flex-1 max-w-[40px] mb-6",
                        index < selectedCase.currentStep ? "bg-blue-600" : "bg-blue-100"
                      )} />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </section>

            {/* 1. 基本資訊 */}
            <section className="space-y-4">
              <div className="flex items-center gap-2 border-l-4 border-blue-600 pl-3">
                <h3 className="text-sm font-bold text-blue-900">基本資訊</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-blue-700">案件號碼</label>
                  <Input value={selectedCase.caseNumber} readOnly className="h-8 text-xs border-blue-100 bg-blue-50/30" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-blue-700">案件狀態</label>
                  <select className="w-full h-8 text-xs border border-blue-100 rounded px-2 bg-white outline-none focus:border-blue-500" value={selectedCase.status} onChange={() => {}}>
                    <option>{selectedCase.status}</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-blue-700">報修類別</label>
                  <select className="w-full h-8 text-xs border border-blue-100 rounded px-2 bg-white outline-none focus:border-blue-500" value={selectedCase.repairType} onChange={() => {}}>
                    <option>{selectedCase.repairType}</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-blue-700">案件負責人</label>
                  <Input value={selectedCase.assignee} readOnly className="h-8 text-xs border-blue-100" />
                </div>
                <div className="col-span-2 space-y-1">
                  <label className="text-xs font-bold text-blue-700">圖片檢視 (客戶上傳)</label>
                  <div className="border border-blue-100 rounded-lg overflow-hidden bg-blue-50/30 h-48 flex items-center justify-center group relative cursor-zoom-in">
                    {selectedCase.imageUrl ? (
                      <>
                        <img 
                          src={selectedCase.imageUrl} 
                          alt="Customer Upload" 
                          className="max-w-full max-h-full object-contain transition-transform duration-300 group-hover:scale-110"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                          <Search className="text-white w-6 h-6" />
                        </div>
                      </>
                    ) : (
                      <div className="text-xs text-blue-400 font-bold italic">未提供圖片</div>
                    )}
                  </div>
                </div>
              </div>
            </section>

            {/* 2. 設備資訊 */}
            <section className="space-y-4">
              <div className="flex items-center gap-2 border-l-4 border-blue-600 pl-3">
                <h3 className="text-sm font-bold text-blue-900">設備資訊</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-blue-700">機型</label>
                  <Input value={selectedCase.model} readOnly className="h-8 text-xs border-blue-100" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-blue-700">機號</label>
                  <Input value={selectedCase.serialNumber} readOnly className="h-8 text-xs border-blue-100" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-blue-700">保固起始日期</label>
                  <div className="relative">
                    <Input value={selectedCase.warrantyStart} readOnly className="h-8 text-xs border-blue-100 pr-8" />
                    <CalendarIcon className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-blue-400" />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-blue-700">保固到期日</label>
                  <div className="relative">
                    <Input value={selectedCase.warrantyEnd} readOnly className="h-8 text-xs border-blue-100 pr-8" />
                    <CalendarIcon className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-blue-400" />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-blue-700">生產日期</label>
                  <div className="relative">
                    <Input value={selectedCase.productionDate} readOnly className="h-8 text-xs border-blue-100 pr-8" />
                    <CalendarIcon className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-blue-400" />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-blue-700">保固狀態</label>
                  <div className={cn(
                    "h-8 flex items-center px-3 rounded text-xs font-bold",
                    selectedCase.warrantyStatus === '保固中' ? "bg-green-50 text-green-700 border border-green-100" : "bg-red-50 text-red-700 border border-red-100"
                  )}>
                    {selectedCase.warrantyStatus}
                  </div>
                </div>
                <div className="col-span-2 flex items-center gap-2 pt-2">
                  <input type="checkbox" checked={selectedCase.isExtended} className="w-4 h-4 rounded border-blue-300 text-blue-600 focus:ring-blue-500" readOnly />
                  <label className="text-xs font-bold text-blue-900">是否延期保固</label>
                </div>
              </div>
            </section>

            {/* 3. 客戶資訊 */}
            <section className="space-y-4">
              <div className="flex items-center gap-2 border-l-4 border-blue-600 pl-3">
                <h3 className="text-sm font-bold text-blue-900">客戶資訊</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-blue-700">公司名稱</label>
                  <Input value={selectedCase.companyName} readOnly className="h-8 text-xs border-blue-100" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-blue-700">聯絡人姓名</label>
                  <Input value={selectedCase.contactName} readOnly className="h-8 text-xs border-blue-100" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-blue-700">聯絡人電話</label>
                  <Input value={selectedCase.contactPhone} readOnly className="h-8 text-xs border-blue-100" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-blue-700">聯絡人電子郵件</label>
                  <Input value={selectedCase.contactEmail} readOnly className="h-8 text-xs border-blue-100" />
                </div>
              </div>
            </section>

            {/* 4. 系統資訊 */}
            <section className="space-y-4">
              <div className="flex items-center gap-2 border-l-4 border-blue-600 pl-3">
                <h3 className="text-sm font-bold text-blue-900">系統資訊</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-blue-700">建立者</label>
                  <div className="flex gap-2">
                    <Input 
                      value={selectedCase.creator} 
                      onChange={(e) => handleFieldChange('creator', e.target.value)}
                      className="h-8 text-xs border-blue-100 flex-1" 
                    />
                    <div className="relative w-32">
                      <Input 
                        value={selectedCase.createdAt} 
                        onChange={(e) => handleFieldChange('createdAt', e.target.value)}
                        className="h-8 text-[10px] border-blue-100 pr-7" 
                      />
                      <CalendarIcon className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-blue-400" />
                    </div>
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-blue-700">上次修改者</label>
                  <div className="flex gap-2">
                    <Input 
                      value={selectedCase.lastModifier} 
                      onChange={(e) => handleFieldChange('lastModifier', e.target.value)}
                      className="h-8 text-xs border-blue-100 flex-1" 
                    />
                    <div className="relative w-32">
                      <Input 
                        value={selectedCase.updatedAt} 
                        onChange={(e) => handleFieldChange('updatedAt', e.target.value)}
                        className="h-8 text-[10px] border-blue-100 pr-7" 
                      />
                      <CalendarIcon className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-blue-400" />
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
