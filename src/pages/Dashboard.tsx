import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { BarChart2, Users, FileText, Settings, ShieldCheck, ClipboardCheck, AlertTriangle, FileSearch, BarChart3, Database, ShieldAlert, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';

export const DashboardHome = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-black tracking-tight text-slate-900 uppercase">儀表板 <span className="text-xs font-normal text-slate-400">Dashboard Overivew</span></h2>
          <p className="text-slate-500 font-medium">歡迎回到台端內部客服系統。</p>
        </div>
        <div className="bg-emerald-50 px-4 py-1.5 rounded-full border border-emerald-100 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest leading-none">System Live</span>
        </div>
      </div>

      {/* 快速統計指標 */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* ... (Existing stats cards) */}
        <Card className="border-none shadow-sm bg-white rounded-3xl overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-[10px] font-black uppercase text-slate-400 tracking-widest">
              本月客訴單
            </CardTitle>
            <FileText className="h-4 w-4 text-slate-300" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-slate-900">142</div>
            <p className="text-[10px] font-bold text-emerald-500 mt-1">
              較上個月 +20.1%
            </p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm bg-white rounded-3xl overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-[10px] font-black uppercase text-slate-400 tracking-widest">
              待保固註冊
            </CardTitle>
            <Users className="h-4 w-4 text-slate-300" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-slate-900">+2,350</div>
            <p className="text-[10px] font-bold text-blue-500 mt-1">
              +180 來自 ERP 介接
            </p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm bg-white rounded-3xl overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-[10px] font-black uppercase text-slate-400 tracking-widest">AQ 平均分數</CardTitle>
            <BarChart2 className="h-4 w-4 text-slate-300" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-slate-900">4.6</div>
            <p className="text-[10px] font-bold text-slate-400 mt-1">
              滿分 5.0
            </p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm bg-white rounded-3xl overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 text-blue-600">
            <CardTitle className="text-[10px] font-black uppercase text-blue-400 tracking-widest">
              ERP API Status
            </CardTitle>
            <Database className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-blue-600">CONNECTED</div>
            <p className="text-[10px] font-bold text-blue-400 mt-1">
              Latency: 45ms
            </p>
          </CardContent>
        </Card>
      </div>

      {/* 品質管理入口 */}
      <div className="space-y-4">
        <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] flex items-center gap-2">
          <ShieldCheck className="w-4 h-4" /> 品質管理系統快速導航
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <DashboardLinkCard 
            to="/quality/inspection" 
            title="品質檢驗作業" 
            subtitle="Tablet-based finished vehicle inspection with ERP sync"
            icon={<ClipboardCheck className="w-5 h-5" />}
            color="blue"
            featured
          />
          <DashboardLinkCard 
            to="/quality/complaint-determination" 
            title="客訴單判定" 
            subtitle="Judge service complaints and trigger correction"
            icon={<ShieldAlert className="w-5 h-5" />}
            color="rose"
          />
          <DashboardLinkCard 
            to="/quality/processing" 
            title="異常處理" 
            subtitle="Task processing and QA re-inspection workflow"
            icon={<AlertTriangle className="w-5 h-5" />}
            color="rose"
          />
          <DashboardLinkCard 
            to="/quality/confirmation" 
            title="主管確認" 
            subtitle="Final approval for vehicle inspection reports"
            icon={<FileSearch className="w-5 h-5" />}
            color="amber"
          />
          <DashboardLinkCard 
            to="/reports" 
            title="品質分析" 
            subtitle="Statistical reports and trend analysis charts"
            icon={<BarChart3 className="w-5 h-5" />}
            color="emerald"
          />
          <DashboardLinkCard 
            to="/quality/settings" 
            title="表格設定" 
            subtitle="Configure inspection sheet templates and SOPs"
            icon={<Settings className="w-5 h-5" />}
            color="slate"
          />
           <DashboardLinkCard 
            to="/quality/handling-methods" 
            title="處理方式" 
            subtitle="Standardize anomaly handling operation codes"
            icon={<Wrench className="w-5 h-5" />}
            color="emerald"
          />
           <DashboardLinkCard 
            to="/quality/codes" 
            title="異常代碼" 
            subtitle="Maintain standardized error codes and taxonomies"
            icon={<FileText className="w-5 h-5" />}
            color="violet"
          />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 border-none shadow-sm rounded-3xl overflow-hidden">
          <CardHeader className="bg-slate-50/50">
            <CardTitle className="text-lg font-black text-slate-800">近期品質異常案件</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center group cursor-pointer">
                  <div className={`w-10 h-10 rounded-2xl flex items-center justify-center font-black ${i === 1 ? 'bg-rose-100 text-rose-600' : 'bg-amber-100 text-amber-600'}`}>
                    0{i}
                  </div>
                  <div className="ml-4 space-y-0.5">
                    <p className="text-sm font-black text-slate-800 leading-none group-hover:text-blue-600 transition-colors">機號 #SN2026052{i}</p>
                    <p className="text-xs text-slate-400 font-bold">
                      {i === 1 ? '液壓系統滲漏 - 處理中' : '外觀塗裝刮傷 - 待指派'}
                    </p>
                  </div>
                  <div className="ml-auto flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-slate-200" />
                    <div className="font-bold text-[10px] text-slate-400 uppercase tracking-widest">
                        {i === 1 ? '30 mins ago' : '2 hours ago'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/quality/traceability" className="mt-8 block text-center py-3 border-2 border-dashed border-slate-100 rounded-2xl text-xs font-black text-slate-400 hover:border-blue-200 hover:text-blue-500 transition-all">
                VIEW ALL RECORDS
            </Link>
          </CardContent>
        </Card>
        
        <Card className="col-span-3 border-none shadow-sm rounded-3xl overflow-hidden">
          <CardHeader className="bg-slate-50/50">
            <CardTitle className="text-lg font-black text-slate-800">ERP 介接活動</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              <div className="flex flex-col space-y-2 p-4 bg-blue-50/50 rounded-2xl border border-blue-100/50">
                <div className="flex justify-between items-center">
                    <span className="text-xs font-black text-blue-600 uppercase tracking-widest">Production Sync</span>
                    <span className="text-[10px] font-bold text-blue-400">09:12 AM</span>
                </div>
                <span className="text-xs font-bold text-slate-600">已同步 15 筆新機型檢查表 v1.5 至本系統。</span>
              </div>
              <div className="flex flex-col space-y-2 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="flex justify-between items-center border-b border-slate-100 pb-2 mb-2">
                    <span className="text-xs font-black text-slate-800 uppercase tracking-widest">Inbound Scan</span>
                    <span className="text-[10px] font-bold text-slate-400">11:05 AM</span>
                </div>
                <span className="text-xs font-bold text-slate-600 font-mono">SN20260520: 資料已於 ERP 建立 EQC 關聯。</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

const DashboardLinkCard = ({ to, title, subtitle, icon, color, featured }: any) => {
  const getGradient = () => {
    switch (color) {
      case 'indigo': return 'from-indigo-600 to-indigo-700 hover:shadow-indigo-500/20';
      case 'rose': return 'from-rose-500 to-rose-600 hover:shadow-rose-500/20';
      case 'amber': return 'from-amber-500 to-amber-600 hover:shadow-amber-500/20';
      case 'emerald': return 'from-emerald-500 to-emerald-600 hover:shadow-emerald-500/20';
      case 'blue': return 'from-blue-600 to-blue-700 hover:shadow-blue-500/20';
      case 'violet': return 'from-violet-600 to-violet-700 hover:shadow-violet-500/20';
      case 'cyan': return 'from-cyan-500 to-cyan-600 hover:shadow-cyan-500/20';
      default: return 'from-slate-700 to-slate-800 hover:shadow-slate-500/20';
    }
  };

  return (
    <Link to={to} className={`group relative p-6 bg-white rounded-[32px] border transition-all overflow-hidden ${
      featured 
        ? 'ring-2 ring-blue-500/20 border-blue-100 shadow-xl shadow-blue-500/5' 
        : 'border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-1'
    }`}>
      <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${getGradient()} opacity-0 group-hover:opacity-10 transition-opacity rounded-bl-[100px]`} />
      <div className={`w-12 h-12 mb-4 rounded-2xl flex items-center justify-center text-white bg-gradient-to-br ${getGradient()} shadow-lg group-hover:scale-110 transition-transform`}>
        {icon}
      </div>
      <div className="flex items-center gap-2 mb-1">
        <h4 className="text-lg font-black text-slate-800 leading-tight">{title}</h4>
        {featured && <div className="px-1.5 py-0.5 bg-blue-100 text-[8px] font-black text-blue-600 rounded-full uppercase tracking-widest">Core</div>}
      </div>
      <p className="text-xs font-medium text-slate-400 line-clamp-2">{subtitle}</p>
    </Link>
  );
};

const NetworkIcon = ({ className }: { className: string }) => <div className={className}><ShieldCheck className="w-full h-full" /></div>;
