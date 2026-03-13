import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Download, Printer, ChevronDown, ChevronLeft, ChevronRight,
  Building2, User, Calendar, CreditCard, FileText,
  CheckCircle2, DollarSign, Briefcase, Mail, Phone, Hash,
  Timer,
} from 'lucide-react';
import { employeePayrolls, type EmployeePayroll } from '../../data/payrollData';
import { useRole } from '../../context/RoleContext';

export function Payslips() {
  const { role } = useRole();
  const [selectedEmployee, setSelectedEmployee] = useState(employeePayrolls[0]);
  const [selectedMonth, setSelectedMonth] = useState('March 2026');

  const months = ['March 2026', 'February 2026', 'January 2026', 'December 2025', 'November 2025'];

  const isEmployeeView = role === 'employee';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-indigo-500" />
            <span className="text-[11px] text-indigo-600 tracking-wider uppercase">
              Payroll &middot; {isEmployeeView ? 'My Payslips' : 'Payslips'}
            </span>
          </div>
          <h1 className="text-slate-900 tracking-tight">
            {isEmployeeView ? 'My Payslips' : 'Employee Payslips'}
          </h1>
          <p className="text-[13px] text-slate-500 mt-0.5">
            {isEmployeeView ? 'View and download your payslip history' : 'View and manage employee payslips'}
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white text-slate-600 border border-slate-200/80 rounded-xl text-[13px] hover:bg-slate-50 transition-all shadow-sm">
            <Printer className="w-3.5 h-3.5" /> Print
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white rounded-xl text-[13px] hover:bg-indigo-700 transition-all shadow-md shadow-indigo-200/50">
            <Download className="w-3.5 h-3.5" /> Download PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left: Employee/Period Selector */}
        <div className="xl:col-span-4 space-y-5">
          {/* Period Selector */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-slate-100">
              <h3 className="text-[15px] text-slate-800 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-indigo-600" />
                Pay Period
              </h3>
            </div>
            <div className="p-3">
              {months.map(month => (
                <button
                  key={month}
                  onClick={() => setSelectedMonth(month)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-[13px] transition-all ${
                    selectedMonth === month
                      ? 'bg-indigo-50 text-indigo-700'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span>{month}</span>
                  {selectedMonth === month && (
                    <CheckCircle2 className="w-4 h-4 text-indigo-600" />
                  )}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Employee Selector (Admin/Manager only) */}
          {!isEmployeeView && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden"
            >
              <div className="px-5 py-4 border-b border-slate-100">
                <h3 className="text-[15px] text-slate-800 flex items-center gap-2">
                  <User className="w-4 h-4 text-indigo-600" />
                  Select Employee
                </h3>
              </div>
              <div className="p-3 max-h-[360px] overflow-y-auto">
                {employeePayrolls.map((emp, i) => (
                  <button
                    key={emp.id}
                    onClick={() => setSelectedEmployee(emp)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all ${
                      selectedEmployee.id === emp.id
                        ? 'bg-indigo-50'
                        : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${
                      ['from-indigo-400 to-indigo-600', 'from-emerald-400 to-emerald-600', 'from-amber-400 to-amber-600', 'from-pink-400 to-pink-600', 'from-violet-400 to-violet-600'][i % 5]
                    } flex items-center justify-center shadow-sm`}>
                      <span className="text-white text-[10px]">{emp.avatar}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-[13px] truncate ${selectedEmployee.id === emp.id ? 'text-indigo-700' : 'text-slate-700'}`}>
                        {emp.name}
                      </p>
                      <p className="text-[11px] text-slate-400 truncate">{emp.department}</p>
                    </div>
                    {selectedEmployee.id === emp.id && (
                      <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                    )}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </div>

        {/* Right: Payslip */}
        <div className="xl:col-span-8">
          <motion.div
            key={`${selectedEmployee.id}-${selectedMonth}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden"
          >
            {/* Payslip Header */}
            <div className="bg-gradient-to-r from-indigo-600 via-indigo-700 to-violet-700 px-8 py-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4" />
              <div className="absolute bottom-0 left-1/3 w-32 h-32 bg-white/5 rounded-full translate-y-1/2" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                      <Building2 className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h2 className="text-white text-[16px]">PeopleOS Inc.</h2>
                      <p className="text-white/60 text-[12px]">123 Business Ave, San Francisco, CA 94105</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-white/60 text-[10px] uppercase tracking-wider">Payslip</p>
                    <p className="text-white text-[16px]">{selectedMonth}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Employee Info */}
            <div className="px-8 py-5 border-b border-slate-100 bg-slate-50/50">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Employee Name', value: selectedEmployee.name, icon: User },
                  { label: 'Pay Type', value: selectedEmployee.payType === 'hourly' ? `Hourly ($${selectedEmployee.hourlyRate}/hr)` : 'Monthly (Fixed)', icon: selectedEmployee.payType === 'hourly' ? Timer : Briefcase },
                  { label: 'Designation', value: selectedEmployee.designation, icon: Hash },
                  { label: 'Bank Account', value: selectedEmployee.bankAccount, icon: CreditCard },
                ].map(item => (
                  <div key={item.label} className="flex items-start gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-white border border-slate-200/60 flex items-center justify-center mt-0.5">
                      <item.icon className="w-3.5 h-3.5 text-slate-400" />
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase tracking-wider">{item.label}</p>
                      <p className="text-[13px] text-slate-800 mt-0.5">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Salary Breakdown */}
            <div className="px-8 py-6">
              <div className="grid grid-cols-2 gap-8">
                {/* Earnings */}
                <div>
                  <h4 className="text-[12px] text-emerald-600 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <span className="w-1.5 h-5 rounded-full bg-emerald-400" />
                    Earnings
                  </h4>
                  <div className="space-y-0">
                    {selectedEmployee.payType === 'hourly' ? (
                      <>
                        {[
                          { label: 'Hourly Rate', value: `$${selectedEmployee.hourlyRate}/hr` },
                          { label: `Regular Hours (${selectedEmployee.hoursWorked}h)`, value: `$${(selectedEmployee.hoursWorked * selectedEmployee.hourlyRate).toLocaleString()}` },
                          { label: `Overtime ${selectedEmployee.overtimeHours}h (${selectedEmployee.overtimeRate}x)`, value: `$${(selectedEmployee.overtimeHours * selectedEmployee.hourlyRate * selectedEmployee.overtimeRate).toLocaleString()}` },
                        ].map((item, i) => (
                          <div
                            key={item.label}
                            className={`flex items-center justify-between py-3 ${i < 2 ? 'border-b border-slate-100' : ''}`}
                          >
                            <span className="text-[13px] text-slate-600">{item.label}</span>
                            <span className="text-[13px] text-slate-800 tabular-nums">{item.value}</span>
                          </div>
                        ))}
                      </>
                    ) : (
                      <>
                        {[
                          { label: 'Basic Salary', value: selectedEmployee.basicSalary },
                          { label: 'House Rent Allowance', value: selectedEmployee.houseRent },
                          { label: 'Medical Allowance', value: selectedEmployee.medical },
                          { label: 'Transport Allowance', value: selectedEmployee.transport },
                          { label: 'Special Allowance', value: selectedEmployee.specialAllowance },
                        ].map((item, i) => (
                          <div
                            key={item.label}
                            className={`flex items-center justify-between py-3 ${i < 4 ? 'border-b border-slate-100' : ''}`}
                          >
                            <span className="text-[13px] text-slate-600">{item.label}</span>
                            <span className="text-[13px] text-slate-800 tabular-nums">${item.value.toLocaleString()}</span>
                          </div>
                        ))}
                      </>
                    )}
                    <div className="flex items-center justify-between py-3 mt-2 border-t-2 border-emerald-100">
                      <span className="text-[13px] text-emerald-700">Total Earnings</span>
                      <span className="text-[14px] text-emerald-700 tabular-nums">${selectedEmployee.grossSalary.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {/* Deductions */}
                <div>
                  <h4 className="text-[12px] text-red-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <span className="w-1.5 h-5 rounded-full bg-red-400" />
                    Deductions
                  </h4>
                  <div className="space-y-0">
                    {[
                      { label: 'Income Tax', value: selectedEmployee.tax },
                      { label: 'Provident Fund', value: selectedEmployee.providentFund },
                      { label: 'Loan Deduction', value: selectedEmployee.loanDeduction },
                      { label: 'Late Penalty', value: selectedEmployee.latePenalty },
                    ].map((item, i) => (
                      <div
                        key={item.label}
                        className={`flex items-center justify-between py-3 ${
                          i < 3 ? 'border-b border-slate-100' : ''
                        }`}
                      >
                        <span className="text-[13px] text-slate-600">{item.label}</span>
                        <span className={`text-[13px] tabular-nums ${item.value > 0 ? 'text-red-600' : 'text-slate-400'}`}>
                          {item.value > 0 ? `-$${item.value.toLocaleString()}` : '$0'}
                        </span>
                      </div>
                    ))}
                    <div className="flex items-center justify-between py-3 mt-2 border-t-2 border-red-100">
                      <span className="text-[13px] text-red-600">Total Deductions</span>
                      <span className="text-[14px] text-red-600 tabular-nums">-${selectedEmployee.totalDeductions.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Net Pay */}
            <div className="mx-8 mb-6 p-5 bg-gradient-to-r from-indigo-600 via-indigo-700 to-violet-700 rounded-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3" />
              <div className="relative z-10 flex items-center justify-between text-white">
                <div>
                  <p className="text-white/60 text-[11px] uppercase tracking-wider">Net Salary Payable</p>
                  <p className="text-[28px] tracking-tight tabular-nums mt-1">${selectedEmployee.netPay.toLocaleString()}</p>
                </div>
                <div className="text-right">
                  <p className="text-white/60 text-[11px]">Payment Date</p>
                  <p className="text-white text-[13px] mt-0.5">25th {selectedMonth}</p>
                  <p className="text-white/60 text-[11px] mt-1">Via Bank Transfer</p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-8 py-4 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between">
              <p className="text-[11px] text-slate-400">
                This is a computer-generated payslip and does not require a signature.
              </p>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-1.5 px-3 py-1.5 text-[12px] text-slate-500 hover:bg-white rounded-lg border border-slate-200/60 transition-colors">
                  <Printer className="w-3.5 h-3.5" /> Print
                </button>
                <button className="flex items-center gap-1.5 px-3 py-1.5 text-[12px] text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors shadow-sm">
                  <Download className="w-3.5 h-3.5" /> PDF
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}