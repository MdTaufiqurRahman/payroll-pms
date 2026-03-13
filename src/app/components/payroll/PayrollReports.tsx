import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Download, Filter, ChevronDown, BarChart3, FileText,
  Users, DollarSign, TrendingDown, Gift, Printer,
  Building2, PieChart as PieChartIcon, ArrowUpRight,
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend,
  LineChart, Line,
} from 'recharts';
import { deptPayrollSummary, departmentSalaries, monthlyTrend, employeePayrolls } from '../../data/payrollData';
import { useRole } from '../../context/RoleContext';

type ReportType = 'department' | 'salary' | 'deduction' | 'bonus';

const reportTabs: { id: ReportType; label: string; icon: React.ElementType; color: string }[] = [
  { id: 'department', label: 'Department Summary', icon: Building2, color: '#4F46E5' },
  { id: 'salary', label: 'Employee Salary', icon: DollarSign, color: '#10B981' },
  { id: 'deduction', label: 'Deduction Report', icon: TrendingDown, color: '#EF4444' },
  { id: 'bonus', label: 'Bonus Report', icon: Gift, color: '#F59E0B' },
];

const deductionData = [
  { name: 'Income Tax', value: 98400, color: '#EF4444' },
  { name: 'Provident Fund', value: 52800, color: '#F59E0B' },
  { name: 'Loan Deductions', value: 24000, color: '#8B5CF6' },
  { name: 'Late Penalties', value: 11140, color: '#64748B' },
];

const bonusData = [
  { month: 'Sep', performance: 12000, festival: 0, special: 5000 },
  { month: 'Oct', performance: 8000, festival: 25000, special: 0 },
  { month: 'Nov', performance: 15000, festival: 0, special: 3000 },
  { month: 'Dec', performance: 22000, festival: 45000, special: 8000 },
  { month: 'Jan', performance: 10000, festival: 0, special: 4000 },
  { month: 'Feb', performance: 18000, festival: 0, special: 6000 },
];

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white/95 backdrop-blur-lg rounded-xl shadow-xl border border-slate-200/60 px-4 py-3">
      <p className="text-[11px] text-slate-400 mb-1.5">{label}</p>
      {payload.map((entry: any, i: number) => (
        <p key={i} className="text-[12px] text-slate-700 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
          {entry.name}: <span className="text-slate-900 tabular-nums">${(entry.value / 1000).toFixed(1)}K</span>
        </p>
      ))}
    </div>
  );
}

export function PayrollReports() {
  const { role } = useRole();
  const [activeReport, setActiveReport] = useState<ReportType>('department');
  const [selectedPeriod, setSelectedPeriod] = useState('march-2026');

  // Manager only sees team data
  const isManager = role === 'manager';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-indigo-500" />
            <span className="text-[11px] text-indigo-600 tracking-wider uppercase">Payroll &middot; Analytics</span>
          </div>
          <h1 className="text-slate-900 tracking-tight">Payroll Reports</h1>
          <p className="text-[13px] text-slate-500 mt-0.5">
            {isManager ? 'View team payroll summary and reports' : 'Comprehensive payroll analytics and reporting'}
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <div className="relative">
            <select
              value={selectedPeriod}
              onChange={e => setSelectedPeriod(e.target.value)}
              className="pl-3.5 pr-9 py-2.5 bg-white border border-slate-200/80 rounded-xl text-[13px] text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 appearance-none cursor-pointer shadow-sm"
            >
              <option value="march-2026">March 2026</option>
              <option value="february-2026">February 2026</option>
              <option value="q1-2026">Q1 2026</option>
              <option value="2025">Year 2025</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white text-slate-600 border border-slate-200/80 rounded-xl text-[13px] hover:bg-slate-50 transition-all shadow-sm">
            <Printer className="w-3.5 h-3.5" /> Print
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white rounded-xl text-[13px] hover:bg-indigo-700 transition-all shadow-md shadow-indigo-200/50">
            <Download className="w-3.5 h-3.5" /> Export
          </button>
        </div>
      </div>

      {/* Report Type Tabs */}
      <div className="flex items-center gap-2">
        {reportTabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveReport(tab.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-[13px] transition-all border ${
              activeReport === tab.id
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-200/50'
                : 'bg-white text-slate-600 border-slate-200/80 hover:bg-slate-50 shadow-sm'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Report Content */}
      {activeReport === 'department' && (
        <div className="space-y-6">
          {/* Chart */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-slate-100">
              <h3 className="text-[15px] text-slate-800">Department Payroll Distribution</h3>
              <p className="text-[12px] text-slate-400 mt-0.5">Gross vs Net salary by department</p>
            </div>
            <div className="p-6">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={deptPayrollSummary} barGap={4}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="department" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v / 1000).toFixed(0)}K`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="grossTotal" name="Gross" fill="#4F46E5" radius={[4, 4, 0, 0]} barSize={24} />
                  <Bar dataKey="netTotal" name="Net" fill="#10B981" radius={[4, 4, 0, 0]} barSize={24} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Table */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-[15px] text-slate-800">Department Summary Table</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-50/80">
                    <th className="text-left text-[11px] text-slate-500 uppercase tracking-wider px-6 py-3">Department</th>
                    <th className="text-center text-[11px] text-slate-500 uppercase tracking-wider px-6 py-3">Employees</th>
                    <th className="text-right text-[11px] text-slate-500 uppercase tracking-wider px-6 py-3">Gross Total</th>
                    <th className="text-right text-[11px] text-slate-500 uppercase tracking-wider px-6 py-3">Deductions</th>
                    <th className="text-right text-[11px] text-slate-500 uppercase tracking-wider px-6 py-3">Net Total</th>
                    <th className="text-right text-[11px] text-slate-500 uppercase tracking-wider px-6 py-3">Avg. Salary</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {deptPayrollSummary.map(dept => (
                    <tr key={dept.department} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-3.5">
                        <span className="text-[13px] text-slate-800">{dept.department}</span>
                      </td>
                      <td className="px-6 py-3.5 text-center text-[13px] text-slate-600 tabular-nums">{dept.employees}</td>
                      <td className="px-6 py-3.5 text-right text-[13px] text-slate-800 tabular-nums">${dept.grossTotal.toLocaleString()}</td>
                      <td className="px-6 py-3.5 text-right text-[13px] text-red-600 tabular-nums">-${dept.deductionsTotal.toLocaleString()}</td>
                      <td className="px-6 py-3.5 text-right text-[13px] text-emerald-700 tabular-nums">${dept.netTotal.toLocaleString()}</td>
                      <td className="px-6 py-3.5 text-right text-[13px] text-slate-600 tabular-nums">${dept.avgSalary.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="bg-slate-50/80 border-t-2 border-slate-200">
                    <td className="px-6 py-3.5 text-[13px] text-slate-900">Total</td>
                    <td className="px-6 py-3.5 text-center text-[13px] text-slate-900 tabular-nums">
                      {deptPayrollSummary.reduce((s, d) => s + d.employees, 0)}
                    </td>
                    <td className="px-6 py-3.5 text-right text-[13px] text-slate-900 tabular-nums">
                      ${deptPayrollSummary.reduce((s, d) => s + d.grossTotal, 0).toLocaleString()}
                    </td>
                    <td className="px-6 py-3.5 text-right text-[13px] text-red-700 tabular-nums">
                      -${deptPayrollSummary.reduce((s, d) => s + d.deductionsTotal, 0).toLocaleString()}
                    </td>
                    <td className="px-6 py-3.5 text-right text-[13px] text-emerald-700 tabular-nums">
                      ${deptPayrollSummary.reduce((s, d) => s + d.netTotal, 0).toLocaleString()}
                    </td>
                    <td className="px-6 py-3.5 text-right text-[13px] text-slate-600">—</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </motion.div>
        </div>
      )}

      {activeReport === 'salary' && (
        <div className="space-y-6">
          {/* Trend Chart */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-slate-100">
              <h3 className="text-[15px] text-slate-800">Salary Trend Over Time</h3>
              <p className="text-[12px] text-slate-400 mt-0.5">Monthly payroll amount progression</p>
            </div>
            <div className="p-6">
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={monthlyTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v / 1000).toFixed(0)}K`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line type="monotone" dataKey="amount" stroke="#4F46E5" strokeWidth={2.5} dot={{ fill: '#4F46E5', r: 4 }} activeDot={{ r: 6 }} name="Payroll" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Employee Salary Table */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-slate-100">
              <h3 className="text-[15px] text-slate-800">Employee Salary Report</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-50/80">
                    <th className="text-left text-[11px] text-slate-500 uppercase tracking-wider px-6 py-3">Employee</th>
                    <th className="text-left text-[11px] text-slate-500 uppercase tracking-wider px-6 py-3">Department</th>
                    <th className="text-right text-[11px] text-slate-500 uppercase tracking-wider px-6 py-3">Basic</th>
                    <th className="text-right text-[11px] text-slate-500 uppercase tracking-wider px-6 py-3">Allowances</th>
                    <th className="text-right text-[11px] text-slate-500 uppercase tracking-wider px-6 py-3">Gross</th>
                    <th className="text-right text-[11px] text-slate-500 uppercase tracking-wider px-6 py-3">Net Pay</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {employeePayrolls.map(emp => (
                    <tr key={emp.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-3.5 text-[13px] text-slate-800">{emp.name}</td>
                      <td className="px-6 py-3.5 text-[12px] text-slate-500">{emp.department}</td>
                      <td className="px-6 py-3.5 text-right text-[13px] text-slate-600 tabular-nums">${emp.basicSalary.toLocaleString()}</td>
                      <td className="px-6 py-3.5 text-right text-[13px] text-slate-600 tabular-nums">
                        ${(emp.houseRent + emp.medical + emp.transport + emp.specialAllowance).toLocaleString()}
                      </td>
                      <td className="px-6 py-3.5 text-right text-[13px] text-slate-800 tabular-nums">${emp.grossSalary.toLocaleString()}</td>
                      <td className="px-6 py-3.5 text-right text-[13px] text-emerald-700 tabular-nums">${emp.netPay.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      )}

      {activeReport === 'deduction' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Pie Chart */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden"
            >
              <div className="px-6 py-4 border-b border-slate-100">
                <h3 className="text-[15px] text-slate-800">Deduction Breakdown</h3>
                <p className="text-[12px] text-slate-400 mt-0.5">Distribution of deduction types</p>
              </div>
              <div className="p-6">
                <ResponsiveContainer width="100%" height={240}>
                  <PieChart>
                    <Pie
                      data={deductionData}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={90}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {deductionData.map((entry, i) => (
                        <Cell key={i} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value: number) => `$${value.toLocaleString()}`} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-2.5 mt-4">
                  {deductionData.map(item => (
                    <div key={item.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: item.color }} />
                        <span className="text-[12px] text-slate-600">{item.name}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-[12px] text-slate-800 tabular-nums">${item.value.toLocaleString()}</span>
                        <span className="text-[11px] text-slate-400 tabular-nums w-10 text-right">
                          {Math.round((item.value / deductionData.reduce((s, d) => s + d.value, 0)) * 100)}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Deductions Table */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden"
            >
              <div className="px-6 py-4 border-b border-slate-100">
                <h3 className="text-[15px] text-slate-800">Employee Deduction Details</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-slate-50/80">
                      <th className="text-left text-[11px] text-slate-500 uppercase tracking-wider px-6 py-3">Employee</th>
                      <th className="text-right text-[11px] text-slate-500 uppercase tracking-wider px-5 py-3">Tax</th>
                      <th className="text-right text-[11px] text-slate-500 uppercase tracking-wider px-5 py-3">PF</th>
                      <th className="text-right text-[11px] text-slate-500 uppercase tracking-wider px-5 py-3">Loan</th>
                      <th className="text-right text-[11px] text-slate-500 uppercase tracking-wider px-5 py-3">Penalty</th>
                      <th className="text-right text-[11px] text-slate-500 uppercase tracking-wider px-6 py-3">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {employeePayrolls.map(emp => (
                      <tr key={emp.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-6 py-3 text-[13px] text-slate-800">{emp.name}</td>
                        <td className="px-5 py-3 text-right text-[12px] text-slate-600 tabular-nums">${emp.tax.toLocaleString()}</td>
                        <td className="px-5 py-3 text-right text-[12px] text-slate-600 tabular-nums">${emp.providentFund.toLocaleString()}</td>
                        <td className="px-5 py-3 text-right text-[12px] text-slate-600 tabular-nums">
                          {emp.loanDeduction > 0 ? `$${emp.loanDeduction.toLocaleString()}` : '—'}
                        </td>
                        <td className="px-5 py-3 text-right text-[12px] text-slate-600 tabular-nums">
                          {emp.latePenalty > 0 ? `$${emp.latePenalty.toLocaleString()}` : '—'}
                        </td>
                        <td className="px-6 py-3 text-right text-[13px] text-red-600 tabular-nums">${emp.totalDeductions.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        </div>
      )}

      {activeReport === 'bonus' && (
        <div className="space-y-6">
          {/* Stacked Bar Chart */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-slate-100">
              <h3 className="text-[15px] text-slate-800">Bonus Distribution Over Time</h3>
              <p className="text-[12px] text-slate-400 mt-0.5">Performance, festival, and special bonuses</p>
            </div>
            <div className="p-6">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={bonusData} barGap={2}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v / 1000).toFixed(0)}K`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="performance" name="Performance" fill="#4F46E5" radius={[4, 4, 0, 0]} barSize={20} />
                  <Bar dataKey="festival" name="Festival" fill="#F59E0B" radius={[4, 4, 0, 0]} barSize={20} />
                  <Bar dataKey="special" name="Special" fill="#10B981" radius={[4, 4, 0, 0]} barSize={20} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Bonus Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { label: 'Performance Bonus', total: '$85,000', count: '42 employees', color: '#4F46E5', bg: 'bg-indigo-50' },
              { label: 'Festival Bonus', total: '$70,000', count: '156 employees', color: '#F59E0B', bg: 'bg-amber-50' },
              { label: 'Special Bonus', total: '$26,000', count: '18 employees', color: '#10B981', bg: 'bg-emerald-50' },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.05 }}
                className="bg-white rounded-2xl border border-slate-200/60 shadow-sm p-5"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center`}>
                    <Gift className="w-5 h-5" style={{ color: item.color }} />
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-300" />
                </div>
                <p className="text-[20px] text-slate-900 tabular-nums">{item.total}</p>
                <div className="flex items-center justify-between mt-1">
                  <p className="text-[12px] text-slate-500">{item.label}</p>
                  <p className="text-[11px] text-slate-400">{item.count}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
