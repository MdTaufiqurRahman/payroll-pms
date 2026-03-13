import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router';
import {
  DollarSign, Users, Clock, TrendingDown, TrendingUp,
  Calendar, ChevronRight, Eye, ChevronDown,
  Banknote, CheckCircle2, FileText,
  MoreHorizontal, Download, X, Briefcase, Timer,
  Printer, Settings2, Repeat, CalendarDays, CalendarClock,
  CircleDot, ArrowRight, Zap, ShieldCheck, Hash,
} from 'lucide-react';
import {
  ResponsiveContainer, BarChart, Bar, Cell, PieChart, Pie,
  XAxis, YAxis, CartesianGrid, Tooltip,
} from 'recharts';
import {
  payrollKPIs, departmentSalaries, payrollRuns, employeePayrolls,
  fiscalYears, payrollConfigs, quarterlyData,
  type PayrollRun, type EmployeePayroll, type PayFrequency, type PayrollConfig,
} from '../../data/payrollData';
import { useRole } from '../../context/RoleContext';

// ─── Status Config ──────────────────────────────
const statusConfig: Record<string, { label: string; bg: string; text: string; dot: string }> = {
  draft: { label: 'Draft', bg: 'bg-slate-100', text: 'text-slate-600', dot: 'bg-slate-400' },
  generated: { label: 'Generated', bg: 'bg-amber-50', text: 'text-amber-700', dot: 'bg-amber-400' },
  approved: { label: 'Approved', bg: 'bg-blue-50', text: 'text-blue-700', dot: 'bg-blue-400' },
  paid: { label: 'Paid', bg: 'bg-emerald-50', text: 'text-emerald-700', dot: 'bg-emerald-400' },
};

const freqConfig: Record<string, { label: string; icon: any; color: string; bg: string }> = {
  weekly: { label: 'Weekly', icon: Repeat, color: 'text-violet-600', bg: 'bg-violet-50' },
  'bi-weekly': { label: 'Bi-Weekly', icon: CalendarDays, color: 'text-blue-600', bg: 'bg-blue-50' },
  'semi-monthly': { label: 'Semi-Monthly', icon: CalendarClock, color: 'text-cyan-600', bg: 'bg-cyan-50' },
  monthly: { label: 'Monthly', icon: Calendar, color: 'text-indigo-600', bg: 'bg-indigo-50' },
  custom: { label: 'Custom', icon: Settings2, color: 'text-amber-600', bg: 'bg-amber-50' },
};

const quarterStatusConfig: Record<string, { bg: string; text: string; dot: string }> = {
  completed: { bg: 'bg-emerald-50', text: 'text-emerald-700', dot: 'bg-emerald-400' },
  'in-progress': { bg: 'bg-indigo-50', text: 'text-indigo-700', dot: 'bg-indigo-400' },
  upcoming: { bg: 'bg-slate-50', text: 'text-slate-500', dot: 'bg-slate-300' },
};

const kpiIcons = [DollarSign, Users, Clock, TrendingDown];
const kpiColors = ['#4F46E5', '#10B981', '#F59E0B', '#EF4444'];

function StatusBadge({ status }: { status: string }) {
  const cfg = statusConfig[status] || statusConfig.draft;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] ${cfg.bg} ${cfg.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
      {cfg.label}
    </span>
  );
}

function FrequencyBadge({ freq }: { freq?: PayFrequency }) {
  const f = freqConfig[freq || 'monthly'] || freqConfig.monthly;
  const Icon = f.icon;
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] ${f.bg} ${f.color}`}>
      <Icon className="w-3 h-3" />
      {f.label}
    </span>
  );
}

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white/95 backdrop-blur-lg rounded-xl shadow-xl border border-slate-200/60 px-4 py-3">
      <p className="text-[11px] text-slate-400 mb-1">{label}</p>
      {payload.map((entry: any, i: number) => (
        <p key={i} className="text-[13px] text-slate-800">
          <span className="inline-block w-2 h-2 rounded-full mr-2" style={{ backgroundColor: entry.color }} />
          ${(entry.value / 1000).toFixed(0)}K
        </p>
      ))}
    </div>
  );
}

// ═══════════════════════════════════════════════════
// MAIN DASHBOARD
// ═══════════════════════════════════════════════════
export function PayrollDashboard() {
  const navigate = useNavigate();
  const { role } = useRole();
  const [selectedFY, setSelectedFY] = useState('fy-2026');
  const [fyDropdownOpen, setFyDropdownOpen] = useState(false);
  const [selectedRun, setSelectedRun] = useState<PayrollRun | null>(null);
  const [runFreqFilter, setRunFreqFilter] = useState<'all' | PayFrequency>('all');
  const [showConfigPanel, setShowConfigPanel] = useState(false);
  const [activeConfig, setActiveConfig] = useState<PayrollConfig>(payrollConfigs[0]);

  const activeFY = fiscalYears.find(fy => fy.id === selectedFY) || fiscalYears[0];

  // Filter runs by FY
  const fyRuns = useMemo(() => {
    let runs = payrollRuns.filter(r => r.fiscalYearId === selectedFY);
    if (runFreqFilter !== 'all') runs = runs.filter(r => r.frequency === runFreqFilter);
    return runs;
  }, [selectedFY, runFreqFilter]);

  // FY progress
  const fyStart = new Date(activeFY.startDate);
  const fyEnd = new Date(activeFY.endDate);
  const now = new Date();
  const fyProgress = Math.min(100, Math.max(0, ((now.getTime() - fyStart.getTime()) / (fyEnd.getTime() - fyStart.getTime())) * 100));
  const fyTotalPaid = fyRuns.filter(r => r.status === 'paid').reduce((s, r) => s + r.totalAmount, 0);
  const fyTotalRuns = fyRuns.length;
  const fyPaidRuns = fyRuns.filter(r => r.status === 'paid').length;

  // Employee role: limited view
  if (role === 'employee') {
    const myPayroll = employeePayrolls[0];
    return (
      <div className="space-y-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-indigo-500" />
            <span className="text-[11px] text-indigo-600 tracking-wider uppercase">Payroll</span>
          </div>
          <h1 className="text-slate-900 tracking-tight">My Payroll</h1>
          <p className="text-[13px] text-slate-500 mt-0.5">View your salary details and payslip history</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: 'Net Salary', value: `$${myPayroll.netPay.toLocaleString()}`, icon: DollarSign, color: '#4F46E5' },
            { label: 'Gross Salary', value: `$${myPayroll.grossSalary.toLocaleString()}`, icon: Banknote, color: '#10B981' },
            { label: 'Deductions', value: `$${myPayroll.totalDeductions.toLocaleString()}`, icon: TrendingDown, color: '#EF4444' },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="bg-white rounded-2xl border border-slate-200/60 p-5 shadow-sm"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${item.color}10` }}>
                  <item.icon className="w-5 h-5" style={{ color: item.color }} />
                </div>
              </div>
              <p className="text-[22px] text-slate-900 tracking-tight">{item.value}</p>
              <p className="text-[12px] text-slate-500 mt-1">{item.label}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden"
        >
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-[15px] text-slate-800">Recent Payslips</h3>
            <button
              onClick={() => navigate('/payroll/payslips')}
              className="text-[12px] text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
            >
              View All <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          <div className="divide-y divide-slate-100">
            {['February 2026', 'January 2026', 'December 2025'].map((period, i) => (
              <div key={i} className="flex items-center justify-between px-6 py-3.5 hover:bg-slate-50/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-indigo-50 flex items-center justify-center">
                    <FileText className="w-4 h-4 text-indigo-600" />
                  </div>
                  <div>
                    <p className="text-[13px] text-slate-700">{period}</p>
                    <p className="text-[11px] text-slate-400">Paid on 25th</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-[13px] text-slate-800 tabular-nums">${myPayroll.netPay.toLocaleString()}</span>
                  <StatusBadge status="paid" />
                  <button className="p-1.5 rounded-lg hover:bg-indigo-50 text-slate-400 hover:text-indigo-600 transition-colors">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    );
  }

  // ═══════════════════════════════════════════════
  // ADMIN / MANAGER VIEW
  // ═══════════════════════════════════════════════
  return (
    <div className="space-y-6">
      {/* ── Header with FY Selector ── */}
      <div className="flex items-end justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-indigo-500" />
            <span className="text-[11px] text-indigo-600 tracking-wider uppercase">Payroll Management</span>
          </div>
          <div className="flex items-center gap-3">
            <h1 className="text-slate-900 tracking-tight">Payroll Dashboard</h1>
            {/* FY Selector */}
            <div className="relative">
              <button
                onClick={() => setFyDropdownOpen(!fyDropdownOpen)}
                className="flex items-center gap-2 px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded-lg text-[12px] hover:bg-indigo-100 transition-colors border border-indigo-100"
              >
                <CalendarDays className="w-3.5 h-3.5" />
                {activeFY.label}
                <ChevronDown className={`w-3 h-3 transition-transform ${fyDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {fyDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="absolute top-full mt-1 left-0 z-30 bg-white rounded-xl shadow-xl border border-slate-200/60 py-1.5 min-w-[200px]"
                  >
                    {fiscalYears.map(fy => (
                      <button
                        key={fy.id}
                        onClick={() => { setSelectedFY(fy.id); setFyDropdownOpen(false); }}
                        className={`w-full flex items-center justify-between px-4 py-2.5 text-[12px] hover:bg-slate-50 transition-colors ${
                          selectedFY === fy.id ? 'bg-indigo-50/50 text-indigo-700' : 'text-slate-600'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <CalendarDays className="w-3.5 h-3.5" />
                          <span>{fy.label}</span>
                        </div>
                        <span className={`px-1.5 py-0.5 rounded text-[9px] ${
                          fy.status === 'active' ? 'bg-emerald-50 text-emerald-600' :
                          fy.status === 'upcoming' ? 'bg-blue-50 text-blue-600' :
                          'bg-slate-100 text-slate-500'
                        }`}>
                          {fy.status}
                        </span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
          <p className="text-[13px] text-slate-500 mt-0.5">
            {new Date(activeFY.startDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })} — {new Date(activeFY.endDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
          </p>
        </div>
        {role === 'admin' && (
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setShowConfigPanel(!showConfigPanel)}
              className="flex items-center gap-2 px-4 py-2.5 bg-white text-slate-600 border border-slate-200/80 rounded-xl text-[13px] hover:bg-slate-50 transition-all shadow-sm"
            >
              <Settings2 className="w-3.5 h-3.5" /> Payroll Config
            </button>
            <button
              onClick={() => navigate('/payroll/generate')}
              className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white rounded-xl text-[13px] hover:bg-indigo-700 transition-all shadow-md shadow-indigo-200/50"
            >
              <Banknote className="w-3.5 h-3.5" /> Run Payroll
            </button>
          </div>
        )}
      </div>

      {/* ── Payroll Configuration Panel ── */}
      <AnimatePresence>
        {showConfigPanel && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden">
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-gradient-to-r from-indigo-50/50 to-violet-50/50">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-indigo-100 flex items-center justify-center">
                    <Settings2 className="w-4.5 h-4.5 text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="text-[15px] text-slate-800">Payroll Run Configuration</h3>
                    <p className="text-[11px] text-slate-400">Configure frequency, pay day, and automation for {activeFY.label}</p>
                  </div>
                </div>
                <button onClick={() => setShowConfigPanel(false)} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {payrollConfigs.filter(c => c.fiscalYearId === selectedFY).map(cfg => {
                    const fc = freqConfig[cfg.frequency] || freqConfig.monthly;
                    const Icon = fc.icon;
                    const isActive = activeConfig.id === cfg.id;
                    return (
                      <button
                        key={cfg.id}
                        onClick={() => setActiveConfig(cfg)}
                        className={`relative text-left p-4 rounded-xl border-2 transition-all ${
                          isActive
                            ? 'border-indigo-400 bg-indigo-50/30 shadow-sm shadow-indigo-100/50'
                            : 'border-slate-200/60 bg-white hover:border-slate-300 hover:shadow-sm'
                        }`}
                      >
                        {isActive && (
                          <div className="absolute top-2.5 right-2.5">
                            <CheckCircle2 className="w-4 h-4 text-indigo-500" />
                          </div>
                        )}
                        <div className={`w-9 h-9 rounded-lg ${fc.bg} flex items-center justify-center mb-3`}>
                          <Icon className={`w-4 h-4 ${fc.color}`} />
                        </div>
                        <p className="text-[13px] text-slate-800 mb-0.5">{cfg.frequency.charAt(0).toUpperCase() + cfg.frequency.slice(1)}</p>
                        <p className="text-[11px] text-slate-400">{cfg.label}</p>
                        <div className="flex items-center gap-3 mt-3 pt-3 border-t border-slate-100">
                          <div className="flex items-center gap-1 text-[10px]">
                            <CircleDot className="w-3 h-3 text-slate-400" />
                            <span className="text-slate-500">Cutoff: {cfg.cutoffDaysBefore}d before</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2.5 mt-2">
                          {cfg.autoGenerate && (
                            <span className="inline-flex items-center gap-0.5 text-[9px] px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-600">
                              <Zap className="w-2.5 h-2.5" /> Auto
                            </span>
                          )}
                          {cfg.approvalRequired && (
                            <span className="inline-flex items-center gap-0.5 text-[9px] px-1.5 py-0.5 rounded bg-amber-50 text-amber-600">
                              <ShieldCheck className="w-2.5 h-2.5" /> Approval
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── FY Progress + KPIs ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* FY Progress Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-4 bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-700 rounded-2xl p-5 text-white shadow-lg shadow-indigo-200/40 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
          <div className="relative">
            <div className="flex items-center gap-2 mb-4">
              <CalendarDays className="w-4 h-4 text-indigo-200" />
              <span className="text-[11px] text-indigo-200 uppercase tracking-wider">{activeFY.label}</span>
            </div>
            <div className="flex items-end justify-between mb-4">
              <div>
                <p className="text-[11px] text-indigo-200 mb-0.5">YTD Disbursed</p>
                <p className="text-[26px] tabular-nums tracking-tight">${(fyTotalPaid / 1_000_000).toFixed(2)}M</p>
              </div>
              <div className="text-right">
                <p className="text-[11px] text-indigo-200 mb-0.5">Runs</p>
                <p className="text-[20px] tabular-nums">{fyPaidRuns}/{fyTotalRuns}</p>
              </div>
            </div>
            {/* Progress bar */}
            <div className="mb-2">
              <div className="flex items-center justify-between text-[10px] text-indigo-200 mb-1.5">
                <span>FY Progress</span>
                <span>{Math.round(fyProgress)}%</span>
              </div>
              <div className="h-2 bg-white/15 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${fyProgress}%` }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                  className="h-full bg-gradient-to-r from-white/60 to-white rounded-full"
                />
              </div>
            </div>
            <div className="flex items-center justify-between text-[10px] text-indigo-300 mt-1">
              <span>{new Date(activeFY.startDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span>
              <span>{new Date(activeFY.endDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span>
            </div>
          </div>
        </motion.div>

        {/* KPI Cards */}
        <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          {payrollKPIs.map((kpi, i) => {
            const Icon = kpiIcons[i];
            return (
              <motion.div
                key={kpi.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
                className="bg-white rounded-2xl border border-slate-200/60 p-4 shadow-sm shadow-slate-100/50 hover:shadow-md transition-all duration-300 group"
              >
                <div className="flex items-center justify-between mb-3">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: `${kpiColors[i]}10` }}
                  >
                    <Icon className="w-4 h-4" style={{ color: kpiColors[i] }} />
                  </div>
                  <div className={`flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded-full ${
                    kpi.changeType === 'positive' ? 'bg-emerald-50 text-emerald-600' :
                    kpi.changeType === 'negative' ? 'bg-red-50 text-red-600' :
                    'bg-slate-50 text-slate-500'
                  }`}>
                    {kpi.changeType === 'positive' && <TrendingUp className="w-2.5 h-2.5" />}
                    {kpi.changeType === 'negative' && <TrendingDown className="w-2.5 h-2.5" />}
                    {kpi.change}
                  </div>
                </div>
                <p className="text-[20px] text-slate-900 tracking-tight tabular-nums">{kpi.value}</p>
                <p className="text-[11px] text-slate-500 mt-0.5">{kpi.label}</p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* ── Quarterly Breakdown ── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-slate-100">
          <h3 className="text-[15px] text-slate-800">Quarterly Breakdown — {activeFY.label}</h3>
          <p className="text-[12px] text-slate-400 mt-0.5">Payroll disbursement by fiscal quarter</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-slate-100">
          {quarterlyData.map(q => {
            const qs = quarterStatusConfig[q.status];
            return (
              <div key={q.quarter} className="p-5 hover:bg-slate-50/30 transition-colors">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[14px] text-slate-800">{q.quarter}</span>
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] ${qs.bg} ${qs.text}`}>
                      <span className={`w-1 h-1 rounded-full ${qs.dot}`} />
                      {q.status === 'in-progress' ? 'In Progress' : q.status.charAt(0).toUpperCase() + q.status.slice(1)}
                    </span>
                  </div>
                </div>
                <p className="text-[11px] text-slate-400 mb-2">{q.label}</p>
                <p className="text-[18px] text-slate-900 tabular-nums tracking-tight">
                  {q.totalPaid > 0 ? `$${(q.totalPaid / 1_000_000).toFixed(2)}M` : '—'}
                </p>
                <div className="flex items-center gap-3 mt-2 text-[11px] text-slate-400">
                  <span className="flex items-center gap-1"><Hash className="w-3 h-3" />{q.totalRuns} runs</span>
                  <span className="flex items-center gap-1"><Users className="w-3 h-3" />{q.employees || '—'}</span>
                </div>
                {/* Mini progress for in-progress quarter */}
                {q.status === 'in-progress' && (
                  <div className="mt-3">
                    <div className="h-1.5 bg-indigo-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-indigo-500 rounded-full"
                        style={{ width: `${(q.totalRuns / 3) * 100}%` }}
                      />
                    </div>
                    <p className="text-[10px] text-indigo-500 mt-1">{q.totalRuns}/3 months completed</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* ── Department Charts Row ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Bar Chart */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden"
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
            <div>
              <h3 className="text-[15px] text-slate-800">Department Payroll Distribution</h3>
              <p className="text-[12px] text-slate-400 mt-0.5">Salary allocation across departments — {activeFY.label}</p>
            </div>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={departmentSalaries} barSize={36}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="department" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v / 1000).toFixed(0)}K`} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="totalSalary" radius={[6, 6, 0, 0]}>
                  {departmentSalaries.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Pie Chart */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden"
        >
          <div className="px-6 py-4 border-b border-slate-100">
            <h3 className="text-[15px] text-slate-800">Department Split</h3>
            <p className="text-[12px] text-slate-400 mt-0.5">Proportional salary allocation</p>
          </div>
          <div className="p-4">
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie
                  data={departmentSalaries}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={70}
                  paddingAngle={3}
                  dataKey="totalSalary"
                >
                  {departmentSalaries.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-2 px-2">
              {departmentSalaries.map(dept => (
                <div key={dept.department} className="flex items-center justify-between text-[12px]">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: dept.color }} />
                    <span className="text-slate-600">{dept.department}</span>
                  </div>
                  <span className="text-slate-800 tabular-nums">${(dept.totalSalary / 1000).toFixed(0)}K</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* ── Payroll Runs Table ── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <div>
            <h3 className="text-[15px] text-slate-800">Payroll Runs — {activeFY.label}</h3>
            <p className="text-[12px] text-slate-400 mt-0.5">{fyRuns.length} runs · Filter by frequency</p>
          </div>
          <div className="flex items-center gap-2">
            {/* Frequency Filter Tabs */}
            <div className="flex items-center gap-0.5 bg-slate-100/80 rounded-lg p-0.5">
              {(['all', 'monthly', 'weekly', 'bi-weekly', 'custom'] as const).map(f => (
                <button
                  key={f}
                  onClick={() => setRunFreqFilter(f)}
                  className={`px-2.5 py-1.5 rounded-md text-[11px] transition-all ${
                    runFreqFilter === f ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
            <button
              onClick={() => navigate('/payroll/generate')}
              className="text-[12px] text-indigo-600 hover:text-indigo-700 flex items-center gap-1 ml-2"
            >
              View All <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50/80">
                <th className="text-left text-[11px] text-slate-500 uppercase tracking-wider px-6 py-3">Period</th>
                <th className="text-left text-[11px] text-slate-500 uppercase tracking-wider px-4 py-3">Frequency</th>
                <th className="text-left text-[11px] text-slate-500 uppercase tracking-wider px-4 py-3">Run Date</th>
                <th className="text-left text-[11px] text-slate-500 uppercase tracking-wider px-4 py-3">Employees</th>
                <th className="text-left text-[11px] text-slate-500 uppercase tracking-wider px-4 py-3">Amount</th>
                <th className="text-left text-[11px] text-slate-500 uppercase tracking-wider px-4 py-3">Status</th>
                <th className="text-right text-[11px] text-slate-500 uppercase tracking-wider px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {fyRuns.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center">
                    <Calendar className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    <p className="text-[13px] text-slate-400">No payroll runs found for this filter</p>
                  </td>
                </tr>
              ) : fyRuns.map(run => (
                <tr key={run.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center">
                        <Calendar className="w-4 h-4 text-indigo-600" />
                      </div>
                      <span className="text-[13px] text-slate-800">{run.period}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5"><FrequencyBadge freq={run.frequency} /></td>
                  <td className="px-4 py-3.5 text-[13px] text-slate-500">
                    {new Date(run.runDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-slate-600 tabular-nums">{run.employeeCount}</td>
                  <td className="px-4 py-3.5 text-[13px] text-slate-800 tabular-nums">${run.totalAmount.toLocaleString()}</td>
                  <td className="px-4 py-3.5"><StatusBadge status={run.status} /></td>
                  <td className="px-6 py-3.5 text-right">
                    <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => setSelectedRun(run)}
                        className="p-1.5 rounded-lg hover:bg-indigo-50 text-slate-400 hover:text-indigo-600 transition-colors"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* ═══ Payroll Run Detail Modal ═══ */}
      <AnimatePresence>
        {selectedRun && <PayrollRunDetailModal run={selectedRun} onClose={() => setSelectedRun(null)} />}
      </AnimatePresence>
    </div>
  );
}

// ─────────────────────────────────────────────────
// Payroll Run Detail Modal (unchanged from last implementation)
// ─────────────────────────────────────────────────
const avatarColors = [
  'from-indigo-400 to-indigo-600', 'from-emerald-400 to-emerald-600',
  'from-amber-400 to-amber-600', 'from-pink-400 to-pink-600',
  'from-violet-400 to-violet-600', 'from-cyan-400 to-cyan-600',
  'from-rose-400 to-rose-600', 'from-teal-400 to-teal-600',
  'from-blue-400 to-blue-600', 'from-orange-400 to-orange-600',
];

function PayrollRunDetailModal({ run, onClose }: { run: PayrollRun; onClose: () => void }) {
  const [expandedEmp, setExpandedEmp] = useState<string | null>(null);

  const runEmployees = employeePayrolls;
  const totalGross = runEmployees.reduce((s, e) => s + e.grossSalary, 0);
  const totalDeductions = runEmployees.reduce((s, e) => s + e.totalDeductions, 0);
  const totalNet = runEmployees.reduce((s, e) => s + e.netPay, 0);
  const monthlyCount = runEmployees.filter(e => e.payType === 'monthly').length;
  const hourlyCount = runEmployees.filter(e => e.payType === 'hourly').length;

  const deptBreakdown = runEmployees.reduce<Record<string, { count: number; gross: number; net: number }>>((acc, emp) => {
    if (!acc[emp.department]) acc[emp.department] = { count: 0, gross: 0, net: 0 };
    acc[emp.department].count++;
    acc[emp.department].gross += emp.grossSalary;
    acc[emp.department].net += emp.netPay;
    return acc;
  }, {});

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-start justify-center overflow-y-auto py-8"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 20 }}
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        className="bg-slate-50 rounded-2xl shadow-2xl border border-slate-200/60 w-full max-w-[900px] overflow-hidden my-4"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-white border-b border-slate-200/60 px-6 py-5">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-200/50">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-3">
                  <h2 className="text-[18px] text-slate-900">{run.period}</h2>
                  <StatusBadge status={run.status} />
                  <FrequencyBadge freq={run.frequency} />
                </div>
                <p className="text-[13px] text-slate-400 mt-0.5">
                  Run Date: {new Date(run.runDate).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1.5 px-3.5 py-2 text-[12px] text-slate-600 bg-white border border-slate-200/80 rounded-xl hover:bg-slate-50 transition-all shadow-sm">
                <Download className="w-3.5 h-3.5" /> Export
              </button>
              <button className="flex items-center gap-1.5 px-3.5 py-2 text-[12px] text-slate-600 bg-white border border-slate-200/80 rounded-xl hover:bg-slate-50 transition-all shadow-sm">
                <Printer className="w-3.5 h-3.5" /> Print
              </button>
              <button
                onClick={onClose}
                className="p-2 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Summary KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 px-6 py-5">
          {[
            { label: 'Employees', value: run.employeeCount.toString(), icon: Users, color: '#4F46E5', bg: 'bg-indigo-50' },
            { label: 'Monthly', value: monthlyCount.toString(), icon: Briefcase, color: '#4F46E5', bg: 'bg-indigo-50' },
            { label: 'Hourly', value: hourlyCount.toString(), icon: Timer, color: '#7C3AED', bg: 'bg-violet-50' },
            { label: 'Total Gross', value: `$${totalGross.toLocaleString()}`, icon: DollarSign, color: '#10B981', bg: 'bg-emerald-50' },
            { label: 'Total Net', value: `$${totalNet.toLocaleString()}`, icon: Banknote, color: '#3B82F6', bg: 'bg-blue-50' },
          ].map(item => (
            <div key={item.label} className="bg-white rounded-xl border border-slate-200/60 px-3.5 py-3 shadow-sm">
              <div className="flex items-center gap-2 mb-1.5">
                <div className={`w-7 h-7 rounded-lg ${item.bg} flex items-center justify-center`}>
                  <item.icon className="w-3.5 h-3.5" style={{ color: item.color }} />
                </div>
              </div>
              <p className="text-[16px] text-slate-900 tabular-nums">{item.value}</p>
              <p className="text-[10px] text-slate-400 uppercase tracking-wider">{item.label}</p>
            </div>
          ))}
        </div>

        {/* Department Breakdown */}
        <div className="px-6 pb-4">
          <div className="bg-white rounded-xl border border-slate-200/60 shadow-sm overflow-hidden">
            <div className="px-5 py-3 border-b border-slate-100 bg-slate-50/50">
              <h4 className="text-[13px] text-slate-700">Department Breakdown</h4>
            </div>
            <div className="divide-y divide-slate-100">
              {Object.entries(deptBreakdown).map(([dept, data]) => (
                <div key={dept} className="flex items-center justify-between px-5 py-2.5 text-[12px]">
                  <span className="text-slate-600">{dept}</span>
                  <div className="flex items-center gap-6">
                    <span className="text-slate-400">{data.count} employees</span>
                    <span className="text-slate-700 tabular-nums w-24 text-right">Gross: ${data.gross.toLocaleString()}</span>
                    <span className="text-emerald-700 tabular-nums w-24 text-right">Net: ${data.net.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Employee List */}
        <div className="px-6 pb-6">
          <div className="bg-white rounded-xl border border-slate-200/60 shadow-sm overflow-hidden">
            <div className="px-5 py-3 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
              <h4 className="text-[13px] text-slate-700">Employee Payroll Details</h4>
              <span className="text-[11px] text-slate-400">{runEmployees.length} employees</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-50/60">
                    <th className="text-left text-[10px] text-slate-400 uppercase tracking-wider px-4 py-2.5">Employee</th>
                    <th className="text-left text-[10px] text-slate-400 uppercase tracking-wider px-3 py-2.5">Type</th>
                    <th className="text-right text-[10px] text-slate-400 uppercase tracking-wider px-3 py-2.5">Gross</th>
                    <th className="text-right text-[10px] text-slate-400 uppercase tracking-wider px-3 py-2.5">Deductions</th>
                    <th className="text-right text-[10px] text-slate-400 uppercase tracking-wider px-3 py-2.5">Net Pay</th>
                    <th className="text-center text-[10px] text-slate-400 uppercase tracking-wider px-3 py-2.5">Status</th>
                    <th className="text-right text-[10px] text-slate-400 uppercase tracking-wider px-4 py-2.5 w-8"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {runEmployees.map((emp, i) => (
                    <EmployeeRunRow
                      key={emp.id}
                      emp={emp}
                      colorIdx={i}
                      isExpanded={expandedEmp === emp.id}
                      onToggle={() => setExpandedEmp(expandedEmp === emp.id ? null : emp.id)}
                    />
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex items-center justify-between px-5 py-3 bg-gradient-to-r from-indigo-50 to-violet-50 border-t border-indigo-100">
              <span className="text-[12px] text-indigo-700">Grand Total</span>
              <div className="flex items-center gap-8 text-[12px]">
                <span className="text-slate-600 tabular-nums">Gross: <strong className="text-slate-800">${totalGross.toLocaleString()}</strong></span>
                <span className="text-red-600 tabular-nums">Deductions: <strong>-${totalDeductions.toLocaleString()}</strong></span>
                <span className="text-emerald-700 tabular-nums">Net: <strong>${totalNet.toLocaleString()}</strong></span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Employee Row in Run Detail ─────────────────────────────
function EmployeeRunRow({
  emp,
  colorIdx,
  isExpanded,
  onToggle,
}: {
  emp: EmployeePayroll;
  colorIdx: number;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  return (
    <>
      <tr className={`transition-colors cursor-pointer ${isExpanded ? 'bg-indigo-50/30' : 'hover:bg-slate-50/50'}`} onClick={onToggle}>
        <td className="px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className={`w-7 h-7 rounded-lg bg-gradient-to-br ${avatarColors[colorIdx % avatarColors.length]} flex items-center justify-center shadow-sm`}>
              <span className="text-white text-[9px]">{emp.avatar}</span>
            </div>
            <div>
              <p className="text-[12px] text-slate-800">{emp.name}</p>
              <p className="text-[10px] text-slate-400">{emp.department}</p>
            </div>
          </div>
        </td>
        <td className="px-3 py-3">
          <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] ${
            emp.payType === 'hourly' ? 'bg-violet-50 text-violet-600' : 'bg-indigo-50 text-indigo-600'
          }`}>
            {emp.payType === 'hourly' ? <Timer className="w-2.5 h-2.5" /> : <Briefcase className="w-2.5 h-2.5" />}
            {emp.payType === 'hourly' ? 'Hourly' : 'Monthly'}
          </span>
        </td>
        <td className="px-3 py-3 text-right text-[12px] text-slate-800 tabular-nums">${emp.grossSalary.toLocaleString()}</td>
        <td className="px-3 py-3 text-right text-[12px] text-red-600 tabular-nums">-${emp.totalDeductions.toLocaleString()}</td>
        <td className="px-3 py-3 text-right text-[12px] text-emerald-700 tabular-nums">${emp.netPay.toLocaleString()}</td>
        <td className="px-3 py-3 text-center">
          <StatusBadge status={emp.status} />
        </td>
        <td className="px-4 py-3 text-right">
          <ChevronRight className={`w-3.5 h-3.5 text-slate-400 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
        </td>
      </tr>

      <AnimatePresence>
        {isExpanded && (
          <tr>
            <td colSpan={7} className="p-0">
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="px-6 py-4 bg-slate-50/80 border-y border-slate-100">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <h5 className="text-[11px] text-emerald-600 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                        <span className="w-1 h-3 rounded-full bg-emerald-400" />
                        Earnings
                      </h5>
                      <div className="space-y-1">
                        {emp.payType === 'hourly' ? (
                          <>
                            <div className="flex justify-between text-[12px]">
                              <span className="text-slate-500">Hourly Rate</span>
                              <span className="text-slate-700 tabular-nums">${emp.hourlyRate}/hr</span>
                            </div>
                            <div className="flex justify-between text-[12px]">
                              <span className="text-slate-500">Regular ({emp.hoursWorked}h)</span>
                              <span className="text-slate-700 tabular-nums">${(emp.hoursWorked * emp.hourlyRate).toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-[12px]">
                              <span className="text-slate-500">Overtime ({emp.overtimeHours}h × {emp.overtimeRate}x)</span>
                              <span className="text-slate-700 tabular-nums">${(emp.overtimeHours * emp.hourlyRate * emp.overtimeRate).toLocaleString()}</span>
                            </div>
                          </>
                        ) : (
                          <>
                            {[
                              { l: 'Basic Salary', v: emp.basicSalary },
                              { l: 'House Rent', v: emp.houseRent },
                              { l: 'Medical', v: emp.medical },
                              { l: 'Transport', v: emp.transport },
                              { l: 'Special Allowance', v: emp.specialAllowance },
                            ].filter(x => x.v > 0).map(x => (
                              <div key={x.l} className="flex justify-between text-[12px]">
                                <span className="text-slate-500">{x.l}</span>
                                <span className="text-slate-700 tabular-nums">${x.v.toLocaleString()}</span>
                              </div>
                            ))}
                          </>
                        )}
                        <div className="flex justify-between text-[12px] pt-1.5 mt-1.5 border-t border-slate-200">
                          <span className="text-emerald-700">Gross</span>
                          <span className="text-emerald-700 tabular-nums">${emp.grossSalary.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h5 className="text-[11px] text-red-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                        <span className="w-1 h-3 rounded-full bg-red-400" />
                        Deductions
                      </h5>
                      <div className="space-y-1">
                        {[
                          { l: 'Income Tax', v: emp.tax },
                          { l: 'Provident Fund', v: emp.providentFund },
                          { l: 'Loan Deduction', v: emp.loanDeduction },
                          { l: 'Late Penalty', v: emp.latePenalty },
                        ].filter(x => x.v > 0).map(x => (
                          <div key={x.l} className="flex justify-between text-[12px]">
                            <span className="text-slate-500">{x.l}</span>
                            <span className="text-red-600 tabular-nums">-${x.v.toLocaleString()}</span>
                          </div>
                        ))}
                        <div className="flex justify-between text-[12px] pt-1.5 mt-1.5 border-t border-slate-200">
                          <span className="text-red-600">Total Deductions</span>
                          <span className="text-red-600 tabular-nums">-${emp.totalDeductions.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 p-3 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-lg flex items-center justify-between">
                    <span className="text-[12px] text-white/80">Net Salary</span>
                    <span className="text-[18px] text-white tabular-nums">${emp.netPay.toLocaleString()}</span>
                  </div>

                  <div className="flex items-center gap-4 mt-3 text-[11px] text-slate-400">
                    <span>Bank: {emp.bankAccount}</span>
                    <span>Designation: {emp.designation}</span>
                    {emp.payType === 'hourly' && <span>Rate: ${emp.hourlyRate}/hr · OT: {emp.overtimeRate}x</span>}
                  </div>
                </div>
              </motion.div>
            </td>
          </tr>
        )}
      </AnimatePresence>
    </>
  );
}
