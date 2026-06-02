import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Search, Plus, Save, Trash2, Printer, ChevronLeft, ChevronRight, Calendar as CalendarIcon, MessageSquare } from 'lucide-react';
import { cn } from '../lib/utils';

interface ComplaintCase {
  id: string;
  complaintNumber: string;
  status: string;
  complaintType: string;
  assignee: string;
  source: string;
  subject: string;
  description: string;
  severity: '一般' | '重要' | '緊急';
  priority: '低' | '中' | '高';
  companyName: string;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  creator: string;
  createdAt: string;
  lastModifier: string;
  updatedAt: string;
  currentStep: number;
  imageUrl?: string;
}

const workflowStages = [
  { title: '案件受理', next: '調查分析' },
  { title: '調查分析', next: '對策擬定' },
  { title: '對策擬定', next: '執行驗證' },
  { title: '執行驗證', next: '結案確認' },
  { title: '結案確認', next: '流程結束' }
];

const mockData: ComplaintCase[] = [
  {
    id: '1',
    complaintNumber: 'CP25041201',
    status: '處理中',
    complaintType: '產品品質',
    assignee: '陳大文',
    source: '電話',
    subject: '機台漏油問題',
    description: '客戶反應 A-1000 機型在使用 100 小時後出現液壓油滲漏現象。',
    severity: '重要',
    priority: '高',
    companyName: '台豐物流',
    contactName: '張經理',
    contactPhone: '0912-345-678',
    contactEmail: 'zhang@taifeng.com',
    creator: '陳曉明',
    createdAt: '2025-04-12',
    lastModifier: '陳大文',
    updatedAt: '2025-04-13',
    currentStep: 1,
    imageUrl: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: '2',
    complaintNumber: 'CP25041102',
    status: '已結案',
    complaintType: '售後服務',
    assignee: '林小華',
    source: '電子郵件',
    subject: '維修進度查詢',
    description: '客戶詢問 WC25041001 案件的零件到貨時間。',
    severity: '一般',
    priority: '中',
    companyName: '大榮貨運',
    contactName: '林小姐',
    contactPhone: '0922-111-222',
    contactEmail: 'lin@darong.com',
    creator: '陳曉明',
    createdAt: '2025-04-11',
    lastModifier: '林小華',
    updatedAt: '2025-04-12',
    currentStep: 4,
    imageUrl: 'https://images.unsplash.com/photo-1580674285054-bed31e145f59?q=80&w=1000&auto=format&fit=crop',
  }
];

export const ComplaintManagement = () => {
  const [selectedCase, setSelectedCase] = useState<ComplaintCase>(mockData[0]);

  const handleFieldChange = (field: keyof ComplaintCase, value: any) => {
    setSelectedCase(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="flex flex-col h-full bg-[#f0f7ff] -m-8 min-h-screen font-sans">
      {/* Header */}
      <header className="bg-[#1e40af] px-6 py-3 border-b border-blue-800 flex justify-between items-center shadow-md">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold text-white tracking-widest">客訴單管理系統</h1>
        </div>
        <nav className="text-sm font-bold text-blue-100 flex items-center gap-1">
          <button className="hover:text-white transition-colors px-2 py-1 rounded hover:bg-blue-700/30">客訴管理</button>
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
            <h2 className="text-xs font-bold text-blue-900">客訴案件列表</h2>
          </div>
          <div className="flex-1 overflow-auto">
            <Table className="border-collapse">
              <TableHeader className="bg-blue-50/50 sticky top-0 z-10">
                <TableRow className="h-10">
                  <TableHead className="border-b border-blue-100 text-center font-bold text-blue-800 text-xs">客訴單號</TableHead>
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
                    <TableCell className="text-xs font-mono text-center">{item.complaintNumber}</TableCell>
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
                <h3 className="text-sm font-bold text-blue-900">客訴處理流程</h3>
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
                  <label className="text-xs font-bold text-blue-700">客訴單號</label>
                  <Input value={selectedCase.complaintNumber} readOnly className="h-8 text-xs border-blue-100 bg-blue-50/30" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-blue-700">案件狀態</label>
                  <select className="w-full h-8 text-xs border border-blue-100 rounded px-2 bg-white outline-none focus:border-blue-500" value={selectedCase.status} onChange={() => {}}>
                    <option>{selectedCase.status}</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-blue-700">客訴類別</label>
                  <select className="w-full h-8 text-xs border border-blue-100 rounded px-2 bg-white outline-none focus:border-blue-500" value={selectedCase.complaintType} onChange={() => {}}>
                    <option>{selectedCase.complaintType}</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-blue-700">案件負責人</label>
                  <Input value={selectedCase.assignee} readOnly className="h-8 text-xs border-blue-100" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-blue-700">客訴來源</label>
                  <Input value={selectedCase.source} readOnly className="h-8 text-xs border-blue-100" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-blue-700">圖片檢視 (客戶上傳)</label>
                  <div className="border border-blue-100 rounded-lg overflow-hidden bg-blue-50/30 h-24 flex items-center justify-center group relative cursor-zoom-in">
                    {selectedCase.imageUrl ? (
                      <>
                        <img 
                          src={selectedCase.imageUrl} 
                          alt="Customer Upload" 
                          className="max-w-full max-h-full object-contain transition-transform duration-300 group-hover:scale-110"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                          <Search className="text-white w-4 h-4" />
                        </div>
                      </>
                    ) : (
                      <div className="text-[10px] text-blue-400 font-bold italic">未提供圖片</div>
                    )}
                  </div>
                </div>
              </div>
            </section>

            {/* 2. 客訴內容 */}
            <section className="space-y-4">
              <div className="flex items-center gap-2 border-l-4 border-blue-600 pl-3">
                <h3 className="text-sm font-bold text-blue-900">客訴內容</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 space-y-1">
                  <label className="text-xs font-bold text-blue-700">主旨</label>
                  <Input value={selectedCase.subject} readOnly className="h-8 text-xs border-blue-100" />
                </div>
                <div className="col-span-2 space-y-1">
                  <label className="text-xs font-bold text-blue-700">問題描述</label>
                  <textarea 
                    className="w-full min-h-[80px] p-2 text-xs border border-blue-100 rounded outline-none focus:border-blue-500"
                    value={selectedCase.description}
                    readOnly
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-blue-700">嚴重程度</label>
                  <select className="w-full h-8 text-xs border border-blue-100 rounded px-2 bg-white outline-none focus:border-blue-500" value={selectedCase.severity} onChange={() => {}}>
                    <option>{selectedCase.severity}</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-blue-700">優先順序</label>
                  <select className="w-full h-8 text-xs border border-blue-100 rounded px-2 bg-white outline-none focus:border-blue-500" value={selectedCase.priority} onChange={() => {}}>
                    <option>{selectedCase.priority}</option>
                  </select>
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
