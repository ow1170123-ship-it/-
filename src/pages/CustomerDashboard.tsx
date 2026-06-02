import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Search, ChevronRight } from 'lucide-react';

export const CustomerDashboard = () => {
  const reminders = [
    { task: '供應商文件', detail: '尚有(0)份文件需補件', action: '進入[公司資料維護]' },
    { task: '詢價單通知 - 請協助報價', detail: '尚有(0)份詢價單待處理', action: '進入[報價、投標登錄]' },
    { task: '議價通知 - 請協助報價', detail: '尚有(1)份議價單待處理', action: '進入[報價、投標登錄]>[議價作業]' },
    { task: '訂單決標通知', detail: '尚有(0)份訂單決標待回傳', action: '進入[訂單決標通知]>[回傳]' },
    { task: '訂單驗收交付文件', detail: '尚有(2)份訂單驗收文件待上傳', action: '進入[訂單決標通知]>[驗收文件]' },
    { task: '發票開立通知', detail: '尚有(4)份驗收完成待開立發票', action: '進入[發票登錄請款]' },
  ];

  const announcements = [
    { category: '供應商公告', id: 'A25030001', date: '2025/03/26', unit: '台豐運搬 - 總務部', author: '管理員' },
    { category: '供應商公告', id: 'A25040001', date: '2025/04/01', unit: '台豐運搬 - 品保部', author: '管理員' },
  ];

  return (
    <div className="space-y-10 pb-10">
      {/* 提醒事項 - 現代化設計 */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-1 h-5 bg-green-600 rounded-full" />
          <h2 className="text-lg font-bold text-gray-900">提醒事項</h2>
        </div>
        <div className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden">
          <Table>
            <TableHeader className="bg-gray-50/50">
              <TableRow>
                <TableHead className="w-1/4 font-bold text-gray-600 text-xs uppercase">提醒事項</TableHead>
                <TableHead className="font-bold text-gray-600 text-xs uppercase">說明</TableHead>
                <TableHead className="w-1/4 text-right"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reminders.map((item, i) => (
                <TableRow key={i} className="hover:bg-gray-50/30 transition-colors">
                  <TableCell className="text-sm font-semibold text-gray-800">{item.task}</TableCell>
                  <TableCell className="text-sm text-gray-500">{item.detail}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" className="text-xs font-bold text-blue-600 hover:text-blue-700 hover:bg-blue-50">
                      {item.action}
                      <ChevronRight className="w-3 h-3 ml-1" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>

      {/* 系統公告 - 現代化設計 */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-1 h-5 bg-blue-600 rounded-full" />
          <h2 className="text-lg font-bold text-gray-900">系統公告</h2>
        </div>
        
        {/* 搜尋欄位 - 簡約卡片 */}
        <div className="bg-white border border-gray-100 p-6 rounded-xl shadow-sm flex flex-wrap gap-6 items-end">
          <div className="space-y-2 flex-1 min-w-[200px]">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">公告單位</label>
            <select className="w-full h-10 border border-gray-200 rounded-lg px-3 text-sm bg-gray-50/50 focus:bg-white transition-all outline-none focus:ring-2 focus:ring-blue-500/20">
              <option>(請選擇)</option>
              <option>總務部</option>
              <option>品保部</option>
            </select>
          </div>
          <div className="space-y-2 flex-1 min-w-[200px]">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">公告主旨</label>
            <Input placeholder="關鍵字搜尋..." className="h-10 bg-gray-50/50 focus:bg-white border-gray-200" />
          </div>
          <div className="space-y-2 flex-1 min-w-[200px]">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">公告內容</label>
            <Input placeholder="內容搜尋..." className="h-10 bg-gray-50/50 focus:bg-white border-gray-200" />
          </div>
          <Button className="h-10 bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 shadow-lg shadow-blue-500/20 transition-all active:scale-95">
            <Search className="w-4 h-4 mr-2" />
            搜尋
          </Button>
        </div>

        {/* 公告列表 - 現代化表格 */}
        <div className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden">
          <Table>
            <TableHeader className="bg-gray-50/50">
              <TableRow>
                <TableHead className="w-20 text-center"></TableHead>
                <TableHead className="text-xs font-bold text-gray-500 uppercase">分類</TableHead>
                <TableHead className="text-xs font-bold text-gray-500 uppercase">公告ID</TableHead>
                <TableHead className="text-xs font-bold text-gray-500 uppercase">日期</TableHead>
                <TableHead className="text-xs font-bold text-gray-500 uppercase">單位</TableHead>
                <TableHead className="text-xs font-bold text-gray-500 uppercase">主旨</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {announcements.map((item, i) => (
                <TableRow key={i} className="hover:bg-gray-50/30 transition-colors">
                  <TableCell className="text-center">
                    <Button variant="outline" size="sm" className="text-[10px] h-7 px-3 font-bold border-gray-200 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200">
                      查看
                    </Button>
                  </TableCell>
                  <TableCell className="text-sm font-medium text-gray-600">{item.category}</TableCell>
                  <TableCell className="text-sm font-mono text-blue-600">{item.id}</TableCell>
                  <TableCell className="text-sm text-gray-500">{item.date}</TableCell>
                  <TableCell className="text-sm text-gray-500">{item.unit}</TableCell>
                  <TableCell className="text-sm font-bold text-gray-800">重要公告：系統維護通知</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>
    </div>
  );
};
