import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { adminKPIs, goalProgressData, departmentPerformanceData, reviewCycles, teamEmployees } from '../../data/mockData';
import { KPICard } from '../shared/KPICard';
import { StatusBadge } from '../shared/StatusBadge';
import { Calendar, Users, ArrowRight, Trophy, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router';
import { useId } from 'react';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload) return null;
  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-xl border border-slate-200/60 p-3 shadow-xl shadow-slate-200/30">
      <p className="text-xs text-slate-500 mb-1.5">{label}</p>
      {payload.map((entry: any) => (
        <div key={entry.name} className="flex items-center gap-2 text-sm">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="text-slate-600">{entry.name}:</span>
          <span className="text-slate-900">{entry.value}</span>
        </div>
      ))}
    </div>
  );
};

export function AdminPerformanceDashboard() {
  const navigate = useNavigate();
  const upcomingCycles = reviewCycles.filter(c => c.status !== 'completed');
  const chartId = useId();
  const topPerformers = teamEmployees.filter(e => e.status === 'excellent').sort((a, b) => (b.rating || 0) - (a.rating || 0));

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-indigo-500" />
            <span className="text-xs text-indigo-600 tracking-wide uppercase">Admin Overview</span>
          </div>
          <h1 className="text-slate-900 tracking-tight">Performance Dashboard</h1>
          <p className="text-sm text-slate-500 mt-1">Company-wide performance overview and analytics</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-400 bg-white rounded-xl px-4 py-2.5 border border-slate-200/60 shadow-sm">
          <Calendar className="w-3.5 h-3.5" />
          Q2 2026 Review Cycle
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {adminKPIs.map(kpi => (
          <KPICard key={kpi.label} kpi={kpi} />
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Goal Progress Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/60 p-6 shadow-sm shadow-slate-100/50">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-slate-900">Goal Progress</h3>
              <p className="text-xs text-slate-400 mt-0.5">Monthly goal completion trends</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-1 rounded-full bg-emerald-500" /> Completed</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-1 rounded-full bg-indigo-500" /> In Progress</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-1 rounded-full bg-amber-500" /> At Risk</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={goalProgressData}>
              <defs>
                <linearGradient id={`gCompleted-${chartId}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.12} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id={`gProgress-${chartId}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.12} />
                  <stop offset="95%" stopColor="#4F46E5" stopOpacity={0} />
                </linearGradient>
                <linearGradient id={`gAtRisk-${chartId}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.12} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} allowDuplicatedCategory={false} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} allowDuplicatedCategory={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="completed" stroke="#10b981" fillOpacity={1} fill={`url(#gCompleted-${chartId})`} strokeWidth={2.5} name="Completed" dot={false} />
              <Area type="monotone" dataKey="inProgress" stroke="#4F46E5" fillOpacity={1} fill={`url(#gProgress-${chartId})`} strokeWidth={2.5} name="In Progress" dot={false} />
              <Area type="monotone" dataKey="atRisk" stroke="#f59e0b" fillOpacity={1} fill={`url(#gAtRisk-${chartId})`} strokeWidth={2.5} name="At Risk" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Top Performers */}
        <div className="bg-white rounded-2xl border border-slate-200/60 p-6 shadow-sm shadow-slate-100/50">
          <div className="flex items-center gap-2.5 mb-6">
            <div className="p-2 rounded-xl bg-amber-50">
              <Trophy className="w-4 h-4 text-amber-500" />
            </div>
            <div>
              <h3 className="text-slate-900">Top Performers</h3>
              <p className="text-xs text-slate-400 mt-0.5">This quarter</p>
            </div>
          </div>
          <div className="space-y-3">
            {topPerformers.map((emp, i) => (
              <div key={emp.id} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50/70 hover:bg-slate-100/70 transition-colors">
                <div className="relative">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-xs text-white shadow-sm">
                    {emp.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  {i < 3 && (
                    <div className={`absolute -top-1 -right-1 w-5 h-5 rounded-md flex items-center justify-center text-[10px] shadow-sm ${
                      i === 0 ? 'bg-amber-400 text-white' : i === 1 ? 'bg-slate-300 text-white' : 'bg-amber-600 text-white'
                    }`}>
                      {i + 1}
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-slate-800 truncate">{emp.name}</p>
                  <p className="text-xs text-slate-400">{emp.role}</p>
                </div>
                <div className="flex items-center gap-1 text-xs bg-white rounded-lg px-2.5 py-1 border border-slate-200/60">
                  <TrendingUp className="w-3 h-3 text-emerald-500" />
                  <span className="text-slate-700 tabular-nums">{emp.rating?.toFixed(1)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Department Performance */}
      <div className="bg-white rounded-2xl border border-slate-200/60 p-6 shadow-sm shadow-slate-100/50">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-slate-900">Department Performance</h3>
            <p className="text-xs text-slate-400 mt-0.5">Performance scores by department</p>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={departmentPerformanceData} layout="vertical" barCategoryGap="20%">
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
            <XAxis type="number" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[0, 100]} allowDuplicatedCategory={false} />
            <YAxis dataKey="department" type="category" tick={{ fontSize: 13, fill: '#475569' }} axisLine={false} tickLine={false} width={90} allowDuplicatedCategory={false} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="score" fill="#4F46E5" radius={[0, 8, 8, 0]} name="Performance Score" barSize={18} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Review Cycles Table */}
      <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm shadow-slate-100/50 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
          <div>
            <h3 className="text-slate-900">Upcoming Review Cycles</h3>
            <p className="text-xs text-slate-400 mt-0.5">Manage and track review periods</p>
          </div>
          <button
            onClick={() => navigate('/performance/reviews')}
            className="flex items-center gap-1.5 text-sm text-indigo-600 hover:text-indigo-700 transition-colors group"
          >
            View all <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50">
                <th className="text-left text-[11px] text-slate-500 uppercase tracking-wider px-6 py-3">Cycle Name</th>
                <th className="text-left text-[11px] text-slate-500 uppercase tracking-wider px-6 py-3">Period</th>
                <th className="text-left text-[11px] text-slate-500 uppercase tracking-wider px-6 py-3">Participants</th>
                <th className="text-left text-[11px] text-slate-500 uppercase tracking-wider px-6 py-3">Review Type</th>
                <th className="text-left text-[11px] text-slate-500 uppercase tracking-wider px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {upcomingCycles.map(cycle => (
                <tr key={cycle.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 text-sm text-slate-800">{cycle.name}</td>
                  <td className="px-6 py-4 text-sm text-slate-500">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      {new Date(cycle.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} — {new Date(cycle.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">
                    <div className="flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-slate-400" />
                      {cycle.participants}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-1.5">
                      {cycle.reviewType.map(t => (
                        <span key={t} className="text-[11px] bg-slate-100 text-slate-600 px-2.5 py-1 rounded-lg capitalize">{t}</span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={cycle.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
