import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router';
import {
  Building2, Briefcase, User, Plus, Filter, Target, TrendingUp, AlertTriangle, CheckCircle2, BarChart3,
} from 'lucide-react';
import { companyGoals, departmentGoals, employeeGoals, goalProgressData, departmentPerformanceData } from '../../data/mockData';
import { GoalCard } from '../shared/GoalCard';
import { ProgressRing } from '../shared/ProgressRing';
import { StatusBadge } from '../shared/StatusBadge';
import { StatCard } from '../shared/StatCard';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, CartesianGrid } from 'recharts';

type TabKey = 'company' | 'department' | 'individual';

const tabs: { key: TabKey; label: string; icon: typeof Building2 }[] = [
  { key: 'company', label: 'Company', icon: Building2 },
  { key: 'department', label: 'Department', icon: Briefcase },
  { key: 'individual', label: 'Individual', icon: User },
];

export function CompanyGoals() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabKey>('company');

  const allGoals = [...companyGoals, ...departmentGoals, ...employeeGoals];
  const totalGoals = allGoals.length;
  const onTrackGoals = allGoals.filter(g => g.status === 'on-track').length;
  const atRiskGoals = allGoals.filter(g => g.status === 'at-risk').length;
  const avgProgress = Math.round(allGoals.reduce((s, g) => s + g.progress, 0) / allGoals.length);

  const deptGrouped = departmentGoals.reduce<Record<string, typeof departmentGoals>>((acc, dg) => {
    const dept = dg.department || 'Other';
    if (!acc[dept]) acc[dept] = [];
    acc[dept].push(dg);
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
            <span className="text-[11px] text-indigo-600 tracking-widest uppercase">OKR Management</span>
          </div>
          <h1 className="text-slate-900 tracking-tight">Company Goals</h1>
          <p className="text-[13px] text-slate-500 mt-0.5">Track objectives across all levels of the organization</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-3.5 py-2 bg-white border border-slate-200/60 rounded-xl text-[13px] text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm">
            <Filter className="w-3.5 h-3.5" /> Filter
          </button>
          <button
            className="flex items-center gap-2 px-3.5 py-2 bg-emerald-500 text-white rounded-xl text-[13px] hover:bg-emerald-600 transition-all shadow-md shadow-emerald-200/50"
            onClick={() => navigate('/performance/goals/create')}
          >
            <Plus className="w-3.5 h-3.5" /> New Goal
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Goals" value={totalGoals} change="+12%" changeType="positive" icon={Target} iconBg="bg-indigo-50" iconColor="text-indigo-600" index={0} />
        <StatCard label="On Track" value={onTrackGoals} change="+8%" changeType="positive" icon={TrendingUp} iconBg="bg-emerald-50" iconColor="text-emerald-600" index={1} />
        <StatCard label="At Risk" value={atRiskGoals} change="2 goals" changeType="neutral" icon={AlertTriangle} iconBg="bg-amber-50" iconColor="text-amber-500" index={2} />
        <StatCard label="Avg. Progress" value={`${avgProgress}%`} change="+5%" changeType="positive" icon={CheckCircle2} iconBg="bg-violet-50" iconColor="text-violet-600" index={3} />
      </div>

      {/* Analytics Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Goal Progress Chart */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="bg-white rounded-2xl border border-slate-200/60 p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
        >
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-slate-900 text-sm">Goal Completion Trend</h3>
              <p className="text-[11px] text-slate-400 mt-0.5">Monthly goal progress overview</p>
            </div>
            <div className="flex items-center gap-4 text-[11px]">
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-indigo-500" />Completed</span>
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-indigo-200" />In Progress</span>
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-amber-400" />At Risk</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={goalProgressData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="completedGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity={0.15}/>
                  <stop offset="100%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', fontSize: 12 }}
              />
              <Area type="monotone" dataKey="completed" stroke="#6366f1" fill="url(#completedGrad)" strokeWidth={2} />
              <Area type="monotone" dataKey="inProgress" stroke="#a5b4fc" fill="transparent" strokeWidth={1.5} strokeDasharray="4 4" />
              <Area type="monotone" dataKey="atRisk" stroke="#f59e0b" fill="transparent" strokeWidth={1.5} strokeDasharray="4 4" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Department Performance */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.4 }}
          className="bg-white rounded-2xl border border-slate-200/60 p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
        >
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-slate-900 text-sm">Department Performance</h3>
              <p className="text-[11px] text-slate-400 mt-0.5">Performance scores by department</p>
            </div>
            <BarChart3 className="w-4 h-4 text-slate-300" />
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={departmentPerformanceData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="department" tick={{ fontSize: 10, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} domain={[0, 100]} />
              <Tooltip
                contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', fontSize: 12 }}
              />
              <Bar dataKey="score" radius={[6, 6, 0, 0]} fill="#6366f1" fillOpacity={0.8} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Goal Tabs */}
      <div className="bg-white rounded-2xl border border-slate-200/60 shadow-[0_1px_3px_rgba(0,0,0,0.04)] overflow-hidden">
        <div className="flex border-b border-slate-100">
          {tabs.map(tab => {
            const isActive = activeTab === tab.key;
            const count = tab.key === 'company' ? companyGoals.length : tab.key === 'department' ? departmentGoals.length : employeeGoals.length;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`relative flex items-center gap-2 px-5 py-3.5 text-[13px] transition-colors ${
                  isActive ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50/50'
                }`}
              >
                <tab.icon className="w-3.5 h-3.5" />
                {tab.label}
                <span className={`text-[10px] px-1.5 py-0.5 rounded-md tabular-nums ${
                  isActive ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-100 text-slate-400'
                }`}>
                  {count}
                </span>
                {isActive && (
                  <motion.div
                    layoutId="goalTabIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-emerald-500"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="p-5">
          <AnimatePresence mode="wait">
            {activeTab === 'company' && (
              <motion.div
                key="company"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-4"
              >
                {companyGoals.map((cg, ci) => (
                  <motion.div
                    key={cg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: ci * 0.06, duration: 0.3 }}
                  >
                    <GoalCard goal={cg} />
                  </motion.div>
                ))}
              </motion.div>
            )}

            {activeTab === 'department' && (
              <motion.div
                key="department"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="space-y-5"
              >
                {Object.entries(deptGrouped).map(([dept, goals], di) => {
                  const deptAvg = Math.round(goals.reduce((s, g) => s + g.progress, 0) / goals.length);
                  const deptColors: Record<string, string> = {
                    Engineering: 'from-indigo-500 to-violet-600',
                    Marketing: 'from-pink-500 to-rose-600',
                    Sales: 'from-emerald-500 to-teal-600',
                    Design: 'from-amber-500 to-orange-600',
                    Product: 'from-cyan-500 to-blue-600',
                  };
                  const gradient = deptColors[dept] || 'from-slate-500 to-slate-600';
                  const deptEmployeeGoals = employeeGoals.filter(eg => goals.some(dg => dg.id === eg.parentId));

                  return (
                    <motion.div
                      key={dept}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: di * 0.06, duration: 0.3 }}
                      className="rounded-xl border border-slate-100 p-4 hover:bg-slate-50/30 transition-colors"
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${gradient} flex items-center justify-center`}>
                          <Briefcase className="w-4 h-4 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h3 className="text-sm text-slate-900">{dept}</h3>
                            <span className="text-[10px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded">{goals.length} goals</span>
                          </div>
                          <p className="text-[11px] text-slate-400">{deptEmployeeGoals.length} individual goals linked</p>
                        </div>
                        <ProgressRing value={deptAvg} size={42} strokeWidth={3.5} />
                      </div>

                      <div className="space-y-2">
                        {goals.map(g => (
                          <div key={g.id} className="bg-white rounded-lg border border-slate-200/60 p-3.5">
                            <div className="flex items-start gap-3">
                              <ProgressRing value={g.progress} size={36} strokeWidth={3} />
                              <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between gap-2">
                                  <p className="text-[13px] text-slate-800">{g.objective}</p>
                                  <StatusBadge status={g.status} size="xs" />
                                </div>
                                <p className="text-[11px] text-slate-400 mt-1">
                                  {g.owner} · Due {new Date(g.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                </p>
                                <div className="flex items-center gap-2 mt-2">
                                  <div className="flex-1 h-1 bg-slate-100 rounded-full overflow-hidden">
                                    <div
                                      className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-500"
                                      style={{ width: `${g.progress}%` }}
                                    />
                                  </div>
                                  <span className="text-[10px] text-slate-400 tabular-nums">{g.keyResults.filter(kr => kr.completed).length}/{g.keyResults.length} KRs</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}

            {activeTab === 'individual' && (
              <motion.div
                key="individual"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="space-y-3"
              >
                {(() => {
                  const byOwner = employeeGoals.reduce<Record<string, typeof employeeGoals>>((acc, eg) => {
                    if (!acc[eg.owner]) acc[eg.owner] = [];
                    acc[eg.owner].push(eg);
                    return acc;
                  }, {});

                  return Object.entries(byOwner).map(([owner, goals], oi) => {
                    const ownerAvg = Math.round(goals.reduce((s, g) => s + g.progress, 0) / goals.length);
                    const initials = owner.split(' ').map(n => n[0]).join('');
                    const dept = goals[0]?.department || '';

                    return (
                      <motion.div
                        key={owner}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: oi * 0.05, duration: 0.3 }}
                        className="bg-white rounded-xl border border-slate-200/60 p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.06)] transition-all duration-300"
                      >
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-[11px] text-white flex-shrink-0">
                            {initials}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <p className="text-[13px] text-slate-900">{owner}</p>
                              <span className="text-[10px] text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">{dept}</span>
                            </div>
                            <p className="text-[11px] text-slate-400">{goals.length} active goal{goals.length > 1 ? 's' : ''}</p>
                          </div>
                          <ProgressRing value={ownerAvg} size={40} strokeWidth={3} />
                        </div>

                        <div className="space-y-2">
                          {goals.map(g => {
                            const parentGoal = departmentGoals.find(dg => dg.id === g.parentId);
                            return (
                              <div key={g.id} className="flex items-center gap-3 p-3 rounded-lg bg-slate-50/70 border border-slate-100">
                                <ProgressRing value={g.progress} size={34} strokeWidth={2.5} />
                                <div className="flex-1 min-w-0">
                                  <p className="text-[13px] text-slate-700 truncate">{g.objective}</p>
                                  <div className="flex items-center gap-2 mt-0.5">
                                    {parentGoal && (
                                      <span className="text-[9px] text-violet-500 bg-violet-50 px-1.5 py-0.5 rounded">
                                        {parentGoal.objective.substring(0, 28)}...
                                      </span>
                                    )}
                                    <span className="text-[10px] text-slate-400">
                                      Due {new Date(g.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                    </span>
                                  </div>
                                </div>
                                <StatusBadge status={g.status} size="xs" />
                              </div>
                            );
                          })}
                        </div>
                      </motion.div>
                    );
                  });
                })()}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
