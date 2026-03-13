import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { teamKPIs, teamEmployees, teamPerformanceTrend } from '../../data/mockData';
import { KPICard } from '../shared/KPICard';
import { StatusBadge } from '../shared/StatusBadge';
import { ProgressBar } from '../shared/ProgressBar';
import { RatingStars } from '../shared/RatingStars';
import { ArrowRight, TrendingUp, AlertCircle, Trophy, Users } from 'lucide-react';
import { useNavigate } from 'react-router';
import { useId } from 'react';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload) return null;
  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-xl border border-slate-200/60 p-3 shadow-xl shadow-slate-200/30">
      <p className="text-xs text-slate-500 mb-1">{label}</p>
      {payload.map((entry: any) => (
        <div key={entry.name} className="flex items-center gap-2 text-sm">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="text-slate-600">{entry.name}:</span>
          <span className="text-slate-900 tabular-nums">{entry.value}%</span>
        </div>
      ))}
    </div>
  );
};

export function TeamDashboard() {
  const navigate = useNavigate();
  const chartId = useId();
  const topPerformers = teamEmployees.filter(e => e.status === 'excellent').sort((a, b) => (b.rating || 0) - (a.rating || 0));
  const needsAttention = teamEmployees.filter(e => e.status === 'needs-attention');

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-indigo-500" />
            <span className="text-xs text-indigo-600 tracking-wide uppercase">Manager View</span>
          </div>
          <h1 className="text-slate-900 tracking-tight">Team Performance</h1>
          <p className="text-sm text-slate-500 mt-1">Monitor and manage your team's performance goals</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500 bg-white rounded-xl px-4 py-2.5 border border-slate-200/60 shadow-sm">
          <Users className="w-3.5 h-3.5" />
          {teamEmployees.length} team members
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {teamKPIs.map(kpi => (
          <KPICard key={kpi.label} kpi={kpi} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Progress Trend */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/60 p-6 shadow-sm shadow-slate-100/50">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-slate-900">Goal Progress Trend</h3>
              <p className="text-xs text-slate-400 mt-0.5">Weekly team progress</p>
            </div>
            <div className="flex items-center gap-2 text-xs bg-emerald-50 text-emerald-600 px-3 py-1.5 rounded-lg">
              <TrendingUp className="w-3 h-3" />
              +27% this quarter
            </div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={teamPerformanceTrend}>
              <defs>
                <linearGradient id={`teamGrad-${chartId}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.1} />
                  <stop offset="95%" stopColor="#4F46E5" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="week" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} allowDuplicatedCategory={false} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[0, 100]} allowDuplicatedCategory={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="progress" stroke="#4F46E5" strokeWidth={2.5} fill={`url(#teamGrad-${chartId})`} dot={{ fill: '#4F46E5', strokeWidth: 0, r: 4 }} activeDot={{ r: 6, strokeWidth: 2, stroke: '#fff' }} name="Progress" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Top Performers */}
        <div className="bg-white rounded-2xl border border-slate-200/60 p-6 shadow-sm shadow-slate-100/50">
          <div className="flex items-center gap-2.5 mb-5">
            <div className="p-2 rounded-xl bg-amber-50">
              <Trophy className="w-4 h-4 text-amber-500" />
            </div>
            <div>
              <h3 className="text-slate-900">Top Performers</h3>
              <p className="text-xs text-slate-400 mt-0.5">Highest rated team members</p>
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
                <RatingStars rating={emp.rating || 0} size="sm" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team Members Table */}
      <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm shadow-slate-100/50 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
          <div>
            <h3 className="text-slate-900">Team Members</h3>
            <p className="text-xs text-slate-400 mt-0.5">Performance overview of all team members</p>
          </div>
          <button
            onClick={() => navigate('/performance/team-goals')}
            className="flex items-center gap-1.5 text-sm text-indigo-600 hover:text-indigo-700 transition-colors group"
          >
            View goals <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50">
                <th className="text-left text-[11px] text-slate-500 uppercase tracking-wider px-6 py-3">Employee</th>
                <th className="text-left text-[11px] text-slate-500 uppercase tracking-wider px-6 py-3">Role</th>
                <th className="text-left text-[11px] text-slate-500 uppercase tracking-wider px-6 py-3">Goal Progress</th>
                <th className="text-left text-[11px] text-slate-500 uppercase tracking-wider px-6 py-3">Rating</th>
                <th className="text-left text-[11px] text-slate-500 uppercase tracking-wider px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {teamEmployees.map(emp => (
                <tr key={emp.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-xs text-white shadow-sm">
                        {emp.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="text-sm text-slate-800">{emp.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">{emp.role}</td>
                  <td className="px-6 py-4 w-48">
                    <ProgressBar value={emp.goals[0]?.progress || 0} size="sm" />
                  </td>
                  <td className="px-6 py-4">
                    <RatingStars rating={emp.rating || 0} size="sm" />
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={emp.status || 'good'} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Needs Attention */}
      {needsAttention.length > 0 && (
        <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl border border-red-200/60 p-6">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="p-2 rounded-xl bg-red-100">
              <AlertCircle className="w-4 h-4 text-red-500" />
            </div>
            <div>
              <h3 className="text-red-900">Needs Attention</h3>
              <p className="text-xs text-red-400 mt-0.5">Team members requiring immediate support</p>
            </div>
          </div>
          <div className="space-y-3">
            {needsAttention.map(emp => (
              <div key={emp.id} className="bg-white rounded-xl p-5 border border-red-200/40 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center text-xs text-red-600">
                      {emp.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-sm text-slate-800">{emp.name}</p>
                      <p className="text-xs text-slate-400">{emp.goals[0]?.objective}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-32">
                      <ProgressBar value={emp.goals[0]?.progress || 0} size="sm" />
                    </div>
                    <button
                      onClick={() => navigate(`/performance/employee-reviews?id=${emp.id}`)}
                      className="px-4 py-2 text-sm text-indigo-600 border border-indigo-200 rounded-xl hover:bg-indigo-50 transition-all whitespace-nowrap"
                    >
                      Review
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}