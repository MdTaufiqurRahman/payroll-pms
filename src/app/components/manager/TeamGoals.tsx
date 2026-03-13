import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search, Filter, Target, TrendingUp, AlertCircle, Award,
  Users, ClipboardCheck, CheckCircle2, Circle, X,
  ChevronDown, ChevronUp, Clock, Star,
  ArrowUpRight, MessageSquare,
} from 'lucide-react';
import { teamEmployees, goalApprovalRequests, teamPerformanceTrend, type GoalApprovalRequest } from '../../data/mockData';
import { StatusBadge } from '../shared/StatusBadge';
import { ProgressRing } from '../shared/ProgressRing';
import { StatCard } from '../shared/StatCard';
import { useNavigate } from 'react-router';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

type TabKey = 'team-goals' | 'approval';

const tabs: { key: TabKey; label: string; icon: typeof Users }[] = [
  { key: 'team-goals', label: 'Team Goals', icon: Users },
  { key: 'approval', label: 'Approvals', icon: ClipboardCheck },
];

export function TeamGoals() {
  const [activeTab, setActiveTab] = useState<TabKey>('team-goals');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const navigate = useNavigate();

  const [approvals, setApprovals] = useState<GoalApprovalRequest[]>(goalApprovalRequests);
  const [expandedApproval, setExpandedApproval] = useState<string | null>(null);
  const [approvalPoints, setApprovalPoints] = useState<Record<string, number>>({});
  const [approvalNotes, setApprovalNotes] = useState<Record<string, string>>({});
  const [approvalFilter, setApprovalFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');

  const filteredEmployees = teamEmployees.filter(emp => {
    const matchesSearch = emp.name.toLowerCase().includes(search.toLowerCase()) ||
      emp.goals.some(g => g.objective.toLowerCase().includes(search.toLowerCase()));
    const matchesStatus = statusFilter === 'all' || emp.goals.some(g => g.status === statusFilter);
    return matchesSearch && matchesStatus;
  });

  const totalTeamGoals = teamEmployees.reduce((s, e) => s + e.goals.length, 0);
  const onTrack = teamEmployees.reduce((s, e) => s + e.goals.filter(g => g.status === 'on-track').length, 0);
  const pendingApprovals = approvals.filter(a => a.status === 'pending').length;
  const avgRating = (teamEmployees.reduce((s, e) => s + (e.rating || 0), 0) / teamEmployees.length).toFixed(1);

  const handleApprove = (id: string) => {
    setApprovals(prev => prev.map(a =>
      a.id === id ? { ...a, status: 'approved' as const, points: approvalPoints[id] || 80, managerNotes: approvalNotes[id] || '' } : a
    ));
    setExpandedApproval(null);
  };

  const handleReject = (id: string) => {
    setApprovals(prev => prev.map(a =>
      a.id === id ? { ...a, status: 'rejected' as const, managerNotes: approvalNotes[id] || '' } : a
    ));
    setExpandedApproval(null);
  };

  const filteredApprovals = approvals.filter(a =>
    approvalFilter === 'all' ? true : a.status === approvalFilter
  );

  const priorityConfig = {
    high: { bg: 'bg-red-50', text: 'text-red-600', dot: 'bg-red-500' },
    medium: { bg: 'bg-amber-50', text: 'text-amber-600', dot: 'bg-amber-500' },
    low: { bg: 'bg-slate-100', text: 'text-slate-500', dot: 'bg-slate-400' },
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
          <span className="text-[11px] text-indigo-600 tracking-widest uppercase">Team Management</span>
        </div>
        <h1 className="text-slate-900 tracking-tight">Team Goals & Approvals</h1>
        <p className="text-[13px] text-slate-500 mt-0.5">Track team progress and manage goal submissions</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Team Goals" value={totalTeamGoals} change={`${teamEmployees.length} members`} changeType="neutral" icon={Target} iconBg="bg-indigo-50" iconColor="text-indigo-600" index={0} />
        <StatCard label="On Track" value={onTrack} change="+2 this week" changeType="positive" icon={TrendingUp} iconBg="bg-emerald-50" iconColor="text-emerald-600" index={1} />
        <StatCard label="Pending Approvals" value={pendingApprovals} change="Action needed" changeType="neutral" icon={AlertCircle} iconBg="bg-amber-50" iconColor="text-amber-500" index={2} />
        <StatCard label="Avg. Rating" value={avgRating} change="+0.3" changeType="positive" icon={Award} iconBg="bg-violet-50" iconColor="text-violet-600" index={3} />
      </div>

      {/* Team Performance Chart + Team Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Performance Trend */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/60 p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm text-slate-900">Team Progress</h3>
              <p className="text-[11px] text-slate-400 mt-0.5">Weekly goal progress trend</p>
            </div>
            <span className="text-[20px] text-indigo-600 tabular-nums">72%</span>
          </div>
          <ResponsiveContainer width="100%" height={140}>
            <LineChart data={teamPerformanceTrend} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="week" tick={{ fontSize: 10, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} tickLine={false} axisLine={false} domain={[0, 100]} />
              <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', fontSize: 11 }} />
              <Line type="monotone" dataKey="progress" stroke="#6366f1" strokeWidth={2} dot={{ r: 3, fill: '#6366f1', strokeWidth: 0 }} activeDot={{ r: 5, fill: '#6366f1', stroke: '#fff', strokeWidth: 2 }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Team Member Quick Overview */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="lg:col-span-3 bg-white rounded-2xl border border-slate-200/60 p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm text-slate-900">Team Overview</h3>
            <span className="text-[11px] text-slate-400">{teamEmployees.length} members</span>
          </div>
          <div className="space-y-2.5">
            {teamEmployees.map((emp) => {
              const empAvg = Math.round(emp.goals.reduce((s, g) => s + g.progress, 0) / Math.max(emp.goals.length, 1));
              return (
                <div key={emp.id} className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-md bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-[9px] text-white flex-shrink-0">
                    {emp.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-[12px] text-slate-700 truncate">{emp.name}</p>
                      <StatusBadge status={emp.status || 'good'} size="xs" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <div className="w-20 h-1 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${empAvg >= 70 ? 'bg-emerald-500' : empAvg >= 40 ? 'bg-indigo-500' : 'bg-amber-500'}`}
                        style={{ width: `${empAvg}%` }}
                      />
                    </div>
                    <span className="text-[10px] text-slate-500 tabular-nums w-7 text-right">{empAvg}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl border border-slate-200/60 shadow-[0_1px_3px_rgba(0,0,0,0.04)] overflow-hidden">
        <div className="flex border-b border-slate-100">
          {tabs.map(tab => {
            const isActive = activeTab === tab.key;
            const count = tab.key === 'team-goals' ? totalTeamGoals : pendingApprovals;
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
                {tab.key === 'approval' && pendingApprovals > 0 && (
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 absolute top-3 right-2" />
                )}
                {isActive && (
                  <motion.div
                    layoutId="managerTabIndicator"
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
            {activeTab === 'team-goals' && (
              <motion.div
                key="team-goals"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                {/* Filters */}
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 bg-slate-50/70 border border-slate-200/60 rounded-lg px-3 py-2 flex-1 max-w-sm transition-all focus-within:ring-2 focus-within:ring-indigo-500/20 focus-within:border-indigo-400 focus-within:bg-white">
                    <Search className="w-3.5 h-3.5 text-slate-400" />
                    <input type="text" placeholder="Search employees or goals..." value={search} onChange={e => setSearch(e.target.value)}
                      className="bg-transparent border-none outline-none text-[13px] text-slate-700 w-full" />
                  </div>
                  <div className="flex items-center gap-2 bg-slate-50/70 border border-slate-200/60 rounded-lg px-3 py-2">
                    <Filter className="w-3.5 h-3.5 text-slate-400" />
                    <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
                      className="bg-transparent border-none outline-none text-[13px] text-slate-600 cursor-pointer">
                      <option value="all">All Statuses</option>
                      <option value="on-track">On Track</option>
                      <option value="at-risk">At Risk</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>
                </div>

                {/* Employee Goal Cards */}
                {filteredEmployees.map((emp, ei) => (
                  <motion.div
                    key={emp.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: ei * 0.05, duration: 0.3 }}
                    className="bg-white rounded-xl border border-slate-200/60 overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.06)] transition-all duration-300"
                  >
                    <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100/80">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-[11px] text-white">
                          {emp.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <p className="text-[13px] text-slate-800">{emp.name}</p>
                          <p className="text-[11px] text-slate-400">{emp.role} · {emp.department}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <StatusBadge status={emp.status || 'good'} size="xs" />
                        <button
                          onClick={() => navigate(`/performance/employee-reviews?id=${emp.id}`)}
                          className="flex items-center gap-1 px-3 py-1.5 text-[11px] text-emerald-600 border border-emerald-200 rounded-lg hover:bg-emerald-50 transition-all"
                        >
                          Review <ArrowUpRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                    <div className="divide-y divide-slate-50">
                      {emp.goals.map(goal => (
                        <div key={goal.id} className="px-5 py-4 hover:bg-slate-50/30 transition-colors">
                          <div className="flex items-center gap-3">
                            <ProgressRing value={goal.progress} size={42} strokeWidth={3} />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2 mb-1">
                                <p className="text-[13px] text-slate-800">{goal.objective}</p>
                                <StatusBadge status={goal.status} size="xs" />
                              </div>
                              <div className="flex items-center gap-2 mt-1.5">
                                <div className="flex-1 h-1 bg-slate-100 rounded-full overflow-hidden">
                                  <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-500"
                                    style={{ width: `${goal.progress}%` }} />
                                </div>
                                <span className="text-[10px] text-slate-400 tabular-nums whitespace-nowrap">
                                  {goal.keyResults.filter(kr => kr.completed).length}/{goal.keyResults.length} KRs · Due {new Date(goal.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}

                {filteredEmployees.length === 0 && (
                  <div className="text-center py-12">
                    <p className="text-[13px] text-slate-400">No employees match your search criteria</p>
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === 'approval' && (
              <motion.div
                key="approval"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                {/* Filter pills */}
                <div className="flex items-center gap-1.5">
                  {(['all', 'pending', 'approved', 'rejected'] as const).map(f => (
                    <button
                      key={f}
                      onClick={() => setApprovalFilter(f)}
                      className={`px-3 py-1.5 rounded-lg text-[12px] transition-all ${
                        approvalFilter === f
                          ? 'bg-emerald-500 text-white shadow-sm'
                          : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                      }`}
                    >
                      {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
                      {f === 'pending' && pendingApprovals > 0 && (
                        <span className="ml-1 text-[9px] bg-white/20 px-1 py-0.5 rounded">{pendingApprovals}</span>
                      )}
                    </button>
                  ))}
                </div>

                {/* Approval Cards */}
                {filteredApprovals.map((req, ri) => {
                  const isExpanded = expandedApproval === req.id;
                  const isPending = req.status === 'pending';
                  const pc = priorityConfig[req.priority];

                  return (
                    <motion.div
                      key={req.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: ri * 0.05, duration: 0.3 }}
                      className={`rounded-xl border overflow-hidden transition-all duration-300 ${
                        isPending ? 'bg-white border-slate-200/60 shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.06)]'
                          : req.status === 'approved' ? 'bg-emerald-50/30 border-emerald-200/50'
                          : 'bg-red-50/30 border-red-200/50'
                      }`}
                    >
                      <div className="flex items-center gap-3 px-5 py-4 cursor-pointer" onClick={() => setExpandedApproval(isExpanded ? null : req.id)}>
                        <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-[10px] text-white flex-shrink-0 ${
                          isPending ? 'bg-gradient-to-br from-amber-400 to-orange-500'
                            : req.status === 'approved' ? 'bg-gradient-to-br from-emerald-400 to-teal-500'
                            : 'bg-gradient-to-br from-red-400 to-rose-500'
                        }`}>
                          {req.employeeName.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[13px] text-slate-800 mb-0.5">{req.goalObjective}</p>
                          <div className="flex items-center gap-2 text-[11px] text-slate-400">
                            <span>{req.employeeName}</span>
                            <span>·</span>
                            <span className="flex items-center gap-1"><Clock className="w-2.5 h-2.5" />{new Date(req.submittedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] ${pc.bg} ${pc.text}`}>
                            <span className={`w-1 h-1 rounded-full ${pc.dot}`} />
                            {req.priority.charAt(0).toUpperCase() + req.priority.slice(1)}
                          </span>
                          {req.status === 'approved' && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200/50">
                              <CheckCircle2 className="w-3 h-3" /> Approved
                            </span>
                          )}
                          {req.status === 'rejected' && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] bg-red-50 text-red-600 ring-1 ring-red-200/50">
                              <X className="w-3 h-3" /> Rejected
                            </span>
                          )}
                          {isPending && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] bg-amber-50 text-amber-600 ring-1 ring-amber-200/50">
                              <Circle className="w-3 h-3" /> Pending
                            </span>
                          )}
                          {isExpanded ? <ChevronUp className="w-3.5 h-3.5 text-slate-400" /> : <ChevronDown className="w-3.5 h-3.5 text-slate-400" />}
                        </div>
                      </div>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <div className="px-5 pb-5 border-t border-slate-100 pt-4">
                              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                                <div className="space-y-3">
                                  <div>
                                    <h4 className="text-[10px] text-slate-400 uppercase tracking-wider mb-2">Key Results</h4>
                                    <div className="space-y-1.5">
                                      {req.keyResults.map((kr, ki) => (
                                        <div key={kr.id} className="flex items-start gap-2 text-[13px]">
                                          <span className="w-4 h-4 rounded bg-slate-100 flex items-center justify-center text-[9px] text-slate-500 flex-shrink-0 mt-0.5">{ki + 1}</span>
                                          <span className="text-slate-600">{kr.title}</span>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-3 text-[11px] text-slate-400">
                                    <span>Dept: <span className="text-slate-600">{req.department}</span></span>
                                    <span>Deadline: <span className="text-slate-600">{new Date(req.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span></span>
                                  </div>

                                  {req.status !== 'pending' && req.managerNotes && (
                                    <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
                                      <div className="flex items-center gap-1.5 mb-1.5">
                                        <MessageSquare className="w-3 h-3 text-slate-400" />
                                        <span className="text-[10px] text-slate-400">Manager Notes</span>
                                      </div>
                                      <p className="text-[13px] text-slate-600">{req.managerNotes}</p>
                                    </div>
                                  )}
                                </div>

                                {isPending && (
                                  <div className="space-y-3">
                                    <div className="bg-slate-50/70 rounded-lg p-3.5 border border-slate-100">
                                      <div className="flex items-center justify-between mb-2">
                                        <label className="text-[13px] text-slate-700 flex items-center gap-1.5">
                                          <Star className="w-3.5 h-3.5 text-amber-400" /> Points
                                        </label>
                                        <span className="text-lg text-indigo-600 tabular-nums">{approvalPoints[req.id] || 80}</span>
                                      </div>
                                      <input type="range" min={0} max={100} value={approvalPoints[req.id] || 80}
                                        onChange={e => setApprovalPoints(prev => ({ ...prev, [req.id]: Number(e.target.value) }))}
                                        className="w-full h-1.5 bg-slate-200 rounded-full appearance-none cursor-pointer accent-indigo-600" />
                                    </div>

                                    <div>
                                      <label className="text-[13px] text-slate-700 mb-1.5 block">Notes</label>
                                      <textarea value={approvalNotes[req.id] || ''} onChange={e => setApprovalNotes(prev => ({ ...prev, [req.id]: e.target.value }))}
                                        placeholder="Add feedback..." rows={2}
                                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-[13px] focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 resize-none bg-white transition-all" />
                                    </div>

                                    <div className="flex items-center gap-2">
                                      <button onClick={() => handleApprove(req.id)}
                                        className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2 bg-emerald-600 text-white rounded-lg text-[13px] hover:bg-emerald-700 transition-all shadow-sm">
                                        <CheckCircle2 className="w-3.5 h-3.5" /> Approve
                                      </button>
                                      <button onClick={() => handleReject(req.id)}
                                        className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2 bg-white border border-red-200 text-red-600 rounded-lg text-[13px] hover:bg-red-50 transition-all">
                                        <X className="w-3.5 h-3.5" /> Reject
                                      </button>
                                    </div>
                                  </div>
                                )}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}

                {filteredApprovals.length === 0 && (
                  <div className="text-center py-12">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center mx-auto mb-2">
                      <ClipboardCheck className="w-5 h-5 text-slate-400" />
                    </div>
                    <p className="text-[13px] text-slate-400">No approval requests match this filter</p>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}