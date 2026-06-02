
import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  PieChart, 
  Calendar, 
  Filter, 
  Download,
  AlertCircle,
  Package,
  Layers,
  History,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Cell,
} from 'recharts';

const data = [
  { name: '1月', value: 45 },
  { name: '2月', value: 52 },
  { name: '3月', value: 38 },
  { name: '4月', value: 65 },
  { name: '5月', value: 48 },
  { name: '6月', value: 59 },
];

const categoryData = [
  { name: '噴漆異常', value: 30, color: '#3b82f6' },
  { name: '組裝鬆動', value: 25, color: '#f59e0b' },
  { name: '漏油滲水', value: 20, color: '#ef4444' },
  { name: '功能失效', value: 15, color: '#10b981' },
  { name: '其他', value: 10, color: '#6366f1' },
];

const reportTypes = [
  { id: 'trend', name: '品質趨勢分析', icon: <TrendingUp className="w-4 h-4" /> },
  { id: 'stats', name: '異常統計分析', icon: <PieChart className="w-4 h-4" /> },
  { id: 'recurrence_half', name: '半年再發報表', icon: <History className="w-4 h-4" /> },
  { id: 'recurrence_year', name: '一年再發報表', icon: <Calendar className="w-4 h-4" /> },
  { id: 'inventory', name: '庫存車檢查結果報表', icon: <Package className="w-4 h-4" /> },
];

export const QualityReports = () => {
  const [activeTab, setActiveTab] = useState('trend');

  return (
    <div className="flex h-screen bg-[#f8f9fc] overflow-hidden">
      {/* 報表導覽側欄 */}
      <aside className="w-64 bg-white border-r border-slate-200 p-6 flex flex-col gap-8 shadow-sm">
        <div>
          <div className="flex items-center gap-2 text-blue-600 font-black text-[10px] uppercase tracking-widest mb-2">
            <BarChart3 className="w-4 h-4" /> Reports Center
          </div>
          <h2 className="text-xl font-black text-slate-800">報表分類</h2>
        </div>

        <nav className="flex-1 space-y-2">
          {reportTypes.map(type => (
            <button
              key={type.id}
              onClick={() => setActiveTab(type.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-all ${
                activeTab === type.id 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' 
                  : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              {type.icon}
              {type.name}
            </button>
          ))}
        </nav>

        <div className="p-4 bg-slate-900 rounded-2xl text-white space-y-2">
           <p className="text-[10px] font-bold text-slate-400 uppercase">Data Source</p>
           <p className="text-xs font-black">EQC Real-time Master DB</p>
           <div className="flex items-center gap-2 mt-2">
             <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
             <span className="text-[10px] font-medium text-emerald-400">Synced 1 min ago</span>
           </div>
        </div>
      </aside>

      {/* 主內容區 */}
      <div className="flex-1 overflow-auto p-8">
        <div className="max-w-6xl mx-auto space-y-8 pb-20">
          {/* Header */}
          <header className="flex justify-between items-end">
            <div className="space-y-1">
              <h1 className="text-4xl font-black text-slate-900 tracking-tight">
                {reportTypes.find(t => t.id === activeTab)?.name}
              </h1>
              <p className="text-slate-500 font-medium">
                {activeTab === 'trend' && '即時掌握成車檢驗數據與品質趨勢分析'}
                {activeTab === 'stats' && '異常項目的統計與分類佔比分析'}
                {activeTab === 'recurrence_half' && '過去六個月內重複發生的異常項目追蹤'}
                {activeTab === 'recurrence_year' && '年度再發問題統計與改善成效評估'}
                {activeTab === 'inventory' && '在庫車輛的定期檢查狀態與結果報表'}
              </p>
            </div>
            <div className="flex gap-3">
               <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm">
                 <Calendar className="w-4 h-4 text-blue-500" />
                 <span className="text-sm font-bold text-slate-700">2026-01-01 ~ 2026-06-30</span>
               </div>
               <button className="flex items-center gap-2 bg-slate-900 text-white px-6 py-2 rounded-xl font-bold hover:bg-black shadow-lg transition-all">
                 <Download className="w-4 h-4" /> 匯出報表
               </button>
            </div>
          </header>

          {/* 快速指標 (視報表類型變換) */}
          <div className="grid grid-cols-4 gap-6">
            <StatCard title="累積檢驗輛數" value="1,280" change="+12%" icon={<Layers className="w-6 h-6" />} up />
            <StatCard title="平均合格率" value="94.2%" change="-0.5%" icon={<CheckCircle2 className="w-6 h-6" />} />
            <StatCard title="異常件數" value="156" change="+8%" icon={<AlertCircle className="w-6 h-6" />} color="rose" />
            <StatCard title="在庫車待檢" value="24" valueSuffix="台" icon={<Package className="w-6 h-6" />} color="amber" />
          </div>

          {/* 內容視圖 */}
          {activeTab === 'trend' && (
            <div className="grid grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
               <div className="col-span-3 bg-white p-8 rounded-[40px] shadow-sm border border-slate-200 h-96">
                <div className="flex justify-between items-center mb-10">
                   <div>
                    <h3 className="text-xl font-black text-slate-800">品質趨勢分析 (月度)</h3>
                    <p className="text-slate-400 text-xs font-bold uppercase">Monthly Quality Trend</p>
                   </div>
                   <TrendingUp className="text-blue-500 w-8 h-8 opacity-20" />
                </div>
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} />
                      <Tooltip 
                        contentStyle={{borderRadius: '20px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                        itemStyle={{fontWeight: 900, color: '#1e293b'}}
                      />
                      <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={5} dot={{ r: 6, fill: '#3b82f6', strokeWidth: 3, stroke: '#fff' }} activeDot={{ r: 8, strokeWidth: 0 }} />
                    </LineChart>
                  </ResponsiveContainer>
              </div>
            </div>
          )}

          {activeTab === 'stats' && (
            <div className="grid grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="bg-white p-8 rounded-[40px] shadow-sm border border-slate-200">
                <h3 className="text-xl font-black text-slate-800 mb-8">異常類別分佈</h3>
                <div className="h-64">
                   <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={categoryData} layout="vertical">
                      <XAxis type="number" hide />
                      <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} width={80} tick={{fontSize: 12, fontWeight: 700}} />
                      <Tooltip cursor={{fill: 'transparent'}} />
                      <Bar dataKey="value" radius={[0, 10, 10, 0]} barSize={20}>
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="bg-white p-8 rounded-[40px] shadow-sm border border-slate-200 flex flex-col justify-center">
                 <div className="space-y-6">
                    {categoryData.map(item => (
                      <div key={item.name} className="flex justify-between items-center pb-4 border-b border-slate-50">
                        <div className="flex items-center gap-3">
                          <div className="w-3 h-3 rounded-full" style={{backgroundColor: item.color}} />
                          <span className="font-bold text-slate-700">{item.name}</span>
                        </div>
                        <div className="text-right">
                           <span className="text-lg font-black text-slate-900">{item.value}%</span>
                           <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{Math.round(156 * item.value / 100)} Cases</p>
                        </div>
                      </div>
                    ))}
                 </div>
              </div>
            </div>
          )}

          {(activeTab === 'recurrence_half' || activeTab === 'recurrence_year') && (
            <div className="bg-white rounded-[40px] shadow-sm border border-slate-200 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
               <table className="w-full text-left">
                 <thead>
                   <tr className="bg-slate-50 border-b border-slate-200">
                     <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">異常項目</th>
                     <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">再發次數</th>
                     <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">嚴重程度</th>
                     <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">改善狀態</th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-100">
                    {[
                      { item: '軟管接頭滲油', count: 8, severity: 'High', status: '持續監控' },
                      { item: '顯示器通訊模組失效', count: 5, severity: 'Medium', status: '零件設計變更中' },
                      { item: '外蓋烤漆刮傷', count: 4, severity: 'Low', status: '包裝流程強化' },
                    ].map((row, i) => (
                      <tr key={i} className="hover:bg-slate-50 transition-colors">
                        <td className="px-8 py-6">
                           <p className="font-bold text-slate-800">{row.item}</p>
                           <p className="text-xs text-slate-400">Last Occurred: 2026-05-20</p>
                        </td>
                        <td className="px-8 py-6">
                           <span className="text-xl font-black text-rose-600">{row.count}</span>
                           <span className="text-xs font-bold text-slate-400 ml-1">次</span>
                        </td>
                        <td className="px-8 py-6">
                           <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                             row.severity === 'High' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'
                           }`}>{row.severity}</span>
                        </td>
                        <td className="px-8 py-6">
                           <div className="flex items-center gap-2">
                             <div className="h-2 w-24 bg-slate-100 rounded-full overflow-hidden">
                                <div className="h-full bg-blue-500 w-3/4" />
                             </div>
                             <span className="text-xs font-bold text-slate-600">{row.status}</span>
                           </div>
                        </td>
                      </tr>
                    ))}
                 </tbody>
               </table>
            </div>
          )}

          {activeTab === 'inventory' && (
             <div className="grid grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <ReportListCard 
                  title="在庫待檢車輛 (Top 10)" 
                  subtitle="目前在庫天數最高之各機型待檢狀態"
                  items={[
                    { label: '機號 SN20260401 (在庫 50 天 - 已通過)', color: 'emerald' },
                    { label: '機號 SN20260405 (在庫 45 天 - 待複驗)', color: 'amber' },
                    { label: '機號 SN20260410 (在庫 40 天 - 發現異象)', color: 'rose' },
                  ]}
                />
                <div className="bg-slate-900 rounded-[40px] p-8 text-white flex flex-col justify-between shadow-2xl">
                   <div className="space-y-2">
                     <h3 className="text-2xl font-black">庫存週轉品質預警</h3>
                     <p className="text-slate-400 text-sm font-medium">系統偵測到下列機型在庫時間過長，建議重新進行功能複檢。</p>
                   </div>
                   <div className="space-y-4 my-8">
                      <div className="flex justify-between items-center bg-white/5 p-4 rounded-2xl border border-white/10">
                        <span className="font-bold">AX-5000 Series</span>
                        <span className="text-rose-400 font-black">5 台超期</span>
                      </div>
                      <div className="flex justify-between items-center bg-white/5 p-4 rounded-2xl border border-white/10">
                        <span className="font-bold">BX-2000 Series</span>
                        <span className="text-amber-400 font-black">2 台超期</span>
                      </div>
                   </div>
                   <button className="w-full py-4 bg-blue-600 rounded-2xl font-black hover:bg-blue-500 transition-all shadow-lg active:scale-95">發送重新檢驗任務</button>
                </div>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, change, valueSuffix, icon, up, color = "blue" }: any) => (
  <div className="bg-white p-6 rounded-[32px] shadow-sm border border-slate-200">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-2xl ${color === 'rose' ? 'bg-rose-50 text-rose-600' : color === 'amber' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'}`}>
        {icon}
      </div>
      {change && (
        <div className={`flex items-center gap-1 text-[10px] font-black px-2 py-0.5 rounded-full ${up ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
          {up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
          {change}
        </div>
      )}
    </div>
    <div className="space-y-0.5">
      <h4 className="text-[10px] font-black font-mono text-slate-400 uppercase tracking-widest">{title}</h4>
      <div className="flex items-baseline gap-1">
        <span className="text-3xl font-black text-slate-900 leading-none">{value}</span>
        {valueSuffix && <span className="text-xs font-bold text-slate-400">{valueSuffix}</span>}
      </div>
    </div>
  </div>
);

const FilterSelect = ({ label, options }: any) => (
  <div className="space-y-1">
    <div className="text-[10px] font-black text-slate-400 uppercase tracking-tighter pl-1">{label}</div>
    <select className="bg-slate-100 border-none rounded-xl px-4 py-2 text-xs font-bold text-slate-700 outline-none focus:ring-1 focus:ring-blue-500">
      <option>不限</option>
      {options.map((o: any) => <option key={o}>{o}</option>)}
    </select>
  </div>
);

const ReportListCard = ({ title, subtitle, items }: any) => (
  <div className="bg-white p-8 rounded-[40px] shadow-sm border border-slate-200">
     <div className="mb-6">
        <h3 className="text-xl font-black text-slate-800">{title}</h3>
        <p className="text-slate-400 text-xs font-medium">{subtitle}</p>
     </div>
     <div className="space-y-4">
        {items.map((item: any, i: number) => (
          <div key={i} className="flex items-center gap-4 group">
            <span className="text-xl font-black text-slate-100 group-hover:text-slate-200 transition-colors">0{i+1}</span>
            <div className={`h-1.5 w-1.5 rounded-full ${item.color === 'rose' ? 'bg-rose-500' : item.color === 'amber' ? 'bg-amber-400' : 'bg-emerald-400'}`} />
            <span className="text-sm font-bold text-slate-600">{item.label}</span>
          </div>
        ))}
     </div>
  </div>
);

const CheckCircle2 = ({ className }: { className: string }) => <div className={className}><BarChart3 className="w-full h-full" /></div>;
