import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Upload, Download, RefreshCw, Plus } from 'lucide-react';

export const ProductRegistration = () => {
  const [isSyncing, setIsSyncing] = useState(false);

  const handleSyncERP = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      alert('ERP 資料同步完成！共匯入 15 筆新註冊資料。');
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">產品註冊</h2>
          <p className="text-gray-500">管理客戶產品保固註冊資料，支援批次匯入與 ERP 介接。</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleSyncERP} disabled={isSyncing}>
            <RefreshCw className={`w-4 h-4 mr-2 ${isSyncing ? 'animate-spin' : ''}`} />
            {isSyncing ? '同步中...' : '從 ERP 同步'}
          </Button>
          <Button variant="outline">
            <Upload className="w-4 h-4 mr-2" />
            批次匯入
          </Button>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            匯出
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            新增註冊
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>註冊資料列表</CardTitle>
          <CardDescription>顯示所有已註冊的產品保固資訊。</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 mb-4">
            <Input placeholder="搜尋客戶名稱、產品序號..." className="max-w-sm" />
            <Button variant="secondary">搜尋</Button>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>註冊日期</TableHead>
                <TableHead>客戶名稱</TableHead>
                <TableHead>產品型號</TableHead>
                <TableHead>產品序號 (S/N)</TableHead>
                <TableHead>保固期限</TableHead>
                <TableHead>來源</TableHead>
                <TableHead>狀態</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                { date: '2023-10-25', name: '王大明', model: 'A-1000', sn: 'SN202310001', expiry: '2025-10-25', source: '前端網頁', status: '有效' },
                { date: '2023-10-24', name: '李小華', model: 'B-2000', sn: 'SN202310002', expiry: '2024-10-24', source: 'ERP 介接', status: '有效' },
                { date: '2023-10-22', name: '張三', model: 'A-1000', sn: 'SN202310003', expiry: '2025-10-22', source: '批次匯入', status: '有效' },
                { date: '2023-10-20', name: '陳四', model: 'C-3000', sn: 'SN202310004', expiry: '2026-10-20', source: '前端網頁', status: '有效' },
                { date: '2023-10-15', name: '林五', model: 'B-2000', sn: 'SN202310005', expiry: '2024-10-15', source: 'ERP 介接', status: '有效' },
              ].map((row, i) => (
                <TableRow key={i}>
                  <TableCell>{row.date}</TableCell>
                  <TableCell>{row.name}</TableCell>
                  <TableCell>{row.model}</TableCell>
                  <TableCell>{row.sn}</TableCell>
                  <TableCell>{row.expiry}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      row.source === 'ERP 介接' ? 'bg-blue-100 text-blue-800' :
                      row.source === '批次匯入' ? 'bg-purple-100 text-purple-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {row.source}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="text-green-600 font-medium">{row.status}</span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};
