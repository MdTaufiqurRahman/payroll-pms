import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronDown, Search, Eye, CheckCircle2, Lock,
  Play, DollarSign, Users, Clock, Download,
  Banknote, Check, X, FileText, Send, AlertTriangle,
  Loader2, Timer, ArrowRight, Briefcase,
} from 'lucide-react';
import { employeePayrolls as initialEmployeePayrolls, type EmployeePayroll } from '../../data/payrollData';
import { useRole } from '../../context/RoleContext';
import { toast, Toaster } from 'sonner';

// ─── Status config ──────────────────────────────────────
const statusConfig: Record<string, { label: string; bg: string; text: string; dot: string }> = {
  draft: { label: 'Draft', bg: 'bg-slate-100', text: 'text-slate-600', dot: 'bg-slate-400' },
  generated: { label: 'Generated', bg: 'bg-amber-50', text: 'text-amber-700', dot: 'bg-amber-400' },
  approved: { label: 'Approved', bg: 'bg-blue-50', text: 'text-blue-700', dot: 'bg-blue-400' },
  paid: { label: 'Paid', bg: 'bg-emerald-50', text: 'text-emerald-700', dot: 'bg-emerald-400' },
};

const payTypeBadge: Record<string, { label: string; bg: string; text: string; icon: React.ElementType }> = {
  monthly: { label: 'Monthly', bg: 'bg-indigo-50', text: 'text-indigo-600', icon: Briefcase },
  hourly: { label: 'Hourly', bg: 'bg-violet-50', text: 'text-violet-600', icon: Timer },
};

function StatusBadge({ status }: { status: string }) {
  const cfg = statusConfig[status] || statusConfig.draft;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] ${cfg.bg} ${cfg.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
      {cfg.label}
    </span>
  );
}

function PayTypeBadge({ type }: { type: string }) {
  const cfg = payTypeBadge[type] || payTypeBadge.monthly;
  const Icon = cfg.icon;
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] ${cfg.bg} ${cfg.text}`}>
      <Icon className="w-3 h-3" />
      {cfg.label}
    </span>
  );
}

const avatarColors = [
  'from-indigo-400 to-indigo-600', 'from-emerald-400 to-emerald-600',
  'from-amber-400 to-amber-600', 'from-pink-400 to-pink-600',
  'from-violet-400 to-violet-600', 'from-cyan-400 to-cyan-600',
  'from-rose-400 to-rose-600', 'from-teal-400 to-teal-600',
  'from-blue-400 to-blue-600', 'from-orange-400 to-orange-600',
];

// ─── Stepper steps ──────────────────────────────────────
const workflowSteps = [
  { id: 'draft', label: 'Draft', icon: FileText },
  { id: 'generated', label: 'Generated', icon: Play },
  { id: 'approved', label: 'Approved', icon: CheckCircle2 },
  { id: 'paid', label: 'Paid', icon: DollarSign },
];

const stepOrder = ['draft', 'generated', 'approved', 'paid'] as const;
type StepStatus = typeof stepOrder[number];

function getNextStatus(current: StepStatus): StepStatus | null {
  const idx = stepOrder.indexOf(current);
  return idx < stepOrder.length - 1 ? stepOrder[idx + 1] : null;
}

function getActionForStatus(current: StepStatus): { label: string; icon: React.ElementType; color: string } | null {
  switch (current) {
    case 'draft': return { label: 'Generate Payroll', icon: Play, color: 'bg-amber-500 hover:bg-amber-600 shadow-amber-200/50' };
    case 'generated': return { label: 'Approve Payroll', icon: CheckCircle2, color: 'bg-blue-600 hover:bg-blue-700 shadow-blue-200/50' };
    case 'approved': return { label: 'Mark as Paid', icon: Send, color: 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-200/50' };
    default: return null;
  }
}

// ─── Confirmation Modal ─────────────────────────────────
function ConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  actionLabel,
  employeeCount,
  totalAmount,
  isProcessing,
}: {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  actionLabel: string;
  employeeCount: number;
  totalAmount: number;
  isProcessing: boolean;
}) {
  if (!isOpen) return null;
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          className="bg-white rounded-2xl shadow-2xl border border-slate-200/60 w-[440px] overflow-hidden"
          onClick={e => e.stopPropagation()}
        >
          {/* Header */}
          <div className="p-6 pb-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center mb-4">
              <AlertTriangle className="w-6 h-6 text-indigo-600" />
            </div>
            <h3 className="text-[16px] text-slate-900">Confirm: {actionLabel}</h3>
            <p className="text-[13px] text-slate-500 mt-1.5">
              Are you sure you want to proceed? This action will affect the selected employees' payroll status.
            </p>
          </div>

          {/* Summary */}
          <div className="mx-6 p-4 bg-slate-50 rounded-xl space-y-2">
            <div className="flex items-center justify-between text-[13px]">
              <span className="text-slate-500">Employees affected</span>
              <span className="text-slate-800 tabular-nums">{employeeCount}</span>
            </div>
            <div className="flex items-center justify-between text-[13px]">
              <span className="text-slate-500">Total amount</span>
              <span className="text-slate-800 tabular-nums">${totalAmount.toLocaleString()}</span>
            </div>
          </div>

          {/* Actions */}
          <div className="p-6 pt-5 flex items-center justify-end gap-2.5">
            <button
              onClick={onClose}
              disabled={isProcessing}
              className="px-4 py-2.5 text-[13px] text-slate-600 border border-slate-200/80 rounded-xl hover:bg-slate-50 transition-all disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              disabled={isProcessing}
              className="flex items-center gap-2 px-5 py-2.5 text-[13px] text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-all shadow-md shadow-indigo-200/50 disabled:opacity-70"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Check className="w-3.5 h-3.5" />
                  Confirm
                </>
              )}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ─── Main Component ─────────────────────────────────────
export function GeneratePayroll() {
  const { role } = useRole();
  const [employees, setEmployees] = useState<EmployeePayroll[]>(initialEmployeePayrolls);
  const [selectedPeriod, setSelectedPeriod] = useState('march-2026');
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [payTypeFilter, setPayTypeFilter] = useState<'all' | 'monthly' | 'hourly'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEmployees, setSelectedEmployees] = useState<string[]>([]);
  const [showPreview, setShowPreview] = useState<string | null>(null);

  // Workflow modal state
  const [confirmModal, setConfirmModal] = useState<{
    open: boolean;
    action: string;
    targetStatus: StepStatus;
    empIds: string[];
  }>({ open: false, action: '', targetStatus: 'draft', empIds: [] });
  const [isProcessing, setIsProcessing] = useState(false);

  const filteredEmployees = employees.filter(emp => {
    const matchesDept = selectedDepartment === 'all' || emp.department.toLowerCase() === selectedDepartment;
    const matchesPayType = payTypeFilter === 'all' || emp.payType === payTypeFilter;
    const matchesSearch = emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.department.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDept && matchesSearch && matchesPayType;
  });

  const toggleSelect = (id: string) => {
    setSelectedEmployees(prev =>
      prev.includes(id) ? prev.filter(e => e !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    if (selectedEmployees.length === filteredEmployees.length) {
      setSelectedEmployees([]);
    } else {
      setSelectedEmployees(filteredEmployees.map(e => e.id));
    }
  };

  const totalGross = filteredEmployees.reduce((s, e) => s + e.grossSalary, 0);
  const totalDeductions = filteredEmployees.reduce((s, e) => s + e.totalDeductions, 0);
  const totalNet = filteredEmployees.reduce((s, e) => s + e.netPay, 0);

  const draftCount = filteredEmployees.filter(e => e.status === 'draft').length;
  const generatedCount = filteredEmployees.filter(e => e.status === 'generated').length;
  const approvedCount = filteredEmployees.filter(e => e.status === 'approved').length;
  const paidCount = filteredEmployees.filter(e => e.status === 'paid').length;

  const monthlyCount = filteredEmployees.filter(e => e.payType === 'monthly').length;
  const hourlyCount = filteredEmployees.filter(e => e.payType === 'hourly').length;

  // ─── Workflow actions ────
  const openConfirmModal = useCallback((action: string, targetStatus: StepStatus, empIds: string[]) => {
    setConfirmModal({ open: true, action, targetStatus, empIds });
  }, []);

  const executeAction = useCallback(() => {
    setIsProcessing(true);
    // Simulate processing delay
    setTimeout(() => {
      setEmployees(prev => prev.map(emp => {
        if (confirmModal.empIds.includes(emp.id)) {
          return { ...emp, status: confirmModal.targetStatus };
        }
        return emp;
      }));
      setIsProcessing(false);
      setConfirmModal({ open: false, action: '', targetStatus: 'draft', empIds: [] });
      setSelectedEmployees([]);

      const statusLabels: Record<string, string> = {
        generated: 'Payroll generated',
        approved: 'Payroll approved',
        paid: 'Marked as paid',
      };
      toast.success(statusLabels[confirmModal.targetStatus] || 'Done', {
        description: `${confirmModal.empIds.length} employee(s) updated successfully.`,
      });
    }, 1200);
  }, [confirmModal]);

  // Bulk action: move selected employees to next status
  const handleBulkAction = useCallback((targetStatus: StepStatus) => {
    const eligibleIds = selectedEmployees.filter(id => {
      const emp = employees.find(e => e.id === id);
      if (!emp) return false;
      const next = getNextStatus(emp.status);
      return next === targetStatus;
    });
    if (eligibleIds.length === 0) {
      toast.error('No eligible employees', {
        description: `None of the selected employees can be moved to "${targetStatus}" status.`,
      });
      return;
    }
    const actionLabels: Record<string, string> = {
      generated: 'Generate Payroll',
      approved: 'Approve Payroll',
      paid: 'Mark as Paid',
    };
    openConfirmModal(actionLabels[targetStatus] || targetStatus, targetStatus, eligibleIds);
  }, [selectedEmployees, employees, openConfirmModal]);

  // Single row action
  const handleRowAction = useCallback((emp: EmployeePayroll) => {
    const next = getNextStatus(emp.status);
    if (!next) return;
    const action = getActionForStatus(emp.status);
    if (!action) return;
    openConfirmModal(action.label, next, [emp.id]);
  }, [openConfirmModal]);

  // "Generate Payroll" main button → moves ALL draft to generated
  const handleMainGenerate = useCallback(() => {
    const draftIds = employees.filter(e => e.status === 'draft').map(e => e.id);
    if (draftIds.length === 0) {
      toast.info('Nothing to generate', { description: 'No employees are currently in Draft status.' });
      return;
    }
    openConfirmModal('Generate Payroll', 'generated', draftIds);
  }, [employees, openConfirmModal]);

  return (
    <div className="space-y-6">
      <Toaster position="top-right" richColors />

      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-indigo-500" />
            <span className="text-[11px] text-indigo-600 tracking-wider uppercase">Payroll &middot; Processing</span>
          </div>
          <h1 className="text-slate-900 tracking-tight">Generate Payroll</h1>
          <p className="text-[13px] text-slate-500 mt-0.5">Process and manage payroll for employees</p>
        </div>
        {role === 'admin' && (
          <div className="flex items-center gap-2.5">
            <button className="flex items-center gap-2 px-4 py-2.5 bg-white text-slate-600 border border-slate-200/80 rounded-xl text-[13px] hover:bg-slate-50 transition-all shadow-sm">
              <Download className="w-3.5 h-3.5" /> Export
            </button>
            <button
              onClick={handleMainGenerate}
              className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white rounded-xl text-[13px] hover:bg-indigo-700 transition-all shadow-md shadow-indigo-200/50"
            >
              <Play className="w-3.5 h-3.5" /> Generate Payroll
            </button>
          </div>
        )}
      </div>

      {/* Workflow Stepper */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl border border-slate-200/60 shadow-sm p-5"
      >
        <div className="flex items-center justify-between">
          {workflowSteps.map((step, i) => {
            const count = [draftCount, generatedCount, approvedCount, paidCount][i];
            const isLast = i === workflowSteps.length - 1;
            return (
              <div key={step.id} className="flex items-center flex-1">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    count > 0
                      ? i === 0 ? 'bg-slate-100' : i === 1 ? 'bg-amber-50' : i === 2 ? 'bg-blue-50' : 'bg-emerald-50'
                      : 'bg-slate-50'
                  }`}>
                    <step.icon className={`w-5 h-5 ${
                      count > 0
                        ? i === 0 ? 'text-slate-500' : i === 1 ? 'text-amber-600' : i === 2 ? 'text-blue-600' : 'text-emerald-600'
                        : 'text-slate-300'
                    }`} />
                  </div>
                  <div>
                    <p className={`text-[13px] ${count > 0 ? 'text-slate-800' : 'text-slate-400'}`}>{step.label}</p>
                    <p className="text-[20px] text-slate-900 tabular-nums">{count}</p>
                  </div>
                </div>
                {!isLast && (
                  <div className="flex-1 flex items-center justify-center px-4">
                    <ArrowRight className="w-4 h-4 text-slate-300" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Summary Row: Pay Type breakdown */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Monthly Employees', count: monthlyCount, icon: Briefcase, color: '#4F46E5', bg: 'bg-indigo-50' },
          { label: 'Hourly Employees', count: hourlyCount, icon: Timer, color: '#7C3AED', bg: 'bg-violet-50' },
          { label: 'Total Gross', count: `$${totalGross.toLocaleString()}`, icon: DollarSign, color: '#10B981', bg: 'bg-emerald-50', isValue: true },
          { label: 'Total Net Pay', count: `$${totalNet.toLocaleString()}`, icon: Banknote, color: '#3B82F6', bg: 'bg-blue-50', isValue: true },
        ].map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 + i * 0.04 }}
            className="bg-white rounded-xl border border-slate-200/60 px-4 py-3.5 shadow-sm flex items-center gap-3"
          >
            <div className={`w-9 h-9 rounded-lg ${item.bg} flex items-center justify-center`}>
              <item.icon className="w-4 h-4" style={{ color: item.color }} />
            </div>
            <div>
              <p className="text-[18px] text-slate-900 tabular-nums">{item.count}</p>
              <p className="text-[11px] text-slate-500">{item.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Filters Bar */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl border border-slate-200/60 shadow-sm p-4"
      >
        <div className="flex items-center gap-3 flex-wrap">
          {/* Period */}
          <div className="relative">
            <select
              value={selectedPeriod}
              onChange={e => setSelectedPeriod(e.target.value)}
              className="pl-3.5 pr-9 py-2.5 bg-slate-50/70 border border-slate-200/80 rounded-xl text-[13px] text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 appearance-none cursor-pointer"
            >
              <option value="march-2026">March 2026</option>
              <option value="february-2026">February 2026</option>
              <option value="january-2026">January 2026</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          </div>

          {/* Department */}
          <div className="relative">
            <select
              value={selectedDepartment}
              onChange={e => setSelectedDepartment(e.target.value)}
              className="pl-3.5 pr-9 py-2.5 bg-slate-50/70 border border-slate-200/80 rounded-xl text-[13px] text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 appearance-none cursor-pointer"
            >
              <option value="all">All Departments</option>
              <option value="engineering">Engineering</option>
              <option value="sales">Sales</option>
              <option value="marketing">Marketing</option>
              <option value="finance">Finance</option>
              <option value="hr">HR</option>
              <option value="operations">Operations</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          </div>

          {/* Pay Type Filter */}
          <div className="flex items-center gap-1 bg-slate-100/80 rounded-lg p-0.5">
            {(['all', 'monthly', 'hourly'] as const).map(type => (
              <button
                key={type}
                onClick={() => setPayTypeFilter(type)}
                className={`px-3 py-1.5 rounded-md text-[11px] transition-all capitalize ${
                  payTypeFilter === type ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="flex-1 relative min-w-[180px]">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search employees..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50/70 border border-slate-200/80 rounded-xl text-[13px] text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400"
            />
          </div>
        </div>
      </motion.div>

      {/* Bulk Action Bar */}
      <AnimatePresence>
        {selectedEmployees.length > 0 && role === 'admin' && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="bg-indigo-600 rounded-xl px-5 py-3 flex items-center justify-between"
          >
            <div className="flex items-center gap-3 text-white">
              <span className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center text-[12px] tabular-nums">
                {selectedEmployees.length}
              </span>
              <span className="text-[13px]">employees selected</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleBulkAction('generated')}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-white/15 hover:bg-white/25 text-white rounded-lg text-[12px] transition-colors"
              >
                <Play className="w-3.5 h-3.5" /> Generate
              </button>
              <button
                onClick={() => handleBulkAction('approved')}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-white/15 hover:bg-white/25 text-white rounded-lg text-[12px] transition-colors"
              >
                <CheckCircle2 className="w-3.5 h-3.5" /> Approve
              </button>
              <button
                onClick={() => handleBulkAction('paid')}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-white/15 hover:bg-white/25 text-white rounded-lg text-[12px] transition-colors"
              >
                <Send className="w-3.5 h-3.5" /> Mark Paid
              </button>
              <div className="w-px h-5 bg-white/20 mx-1" />
              <button
                onClick={() => setSelectedEmployees([])}
                className="flex items-center gap-1 px-2 py-1.5 bg-white/10 hover:bg-white/20 text-white/70 rounded-lg text-[11px] transition-colors"
              >
                <X className="w-3 h-3" /> Clear
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Employee Table */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-100">
                <th className="text-left px-5 py-3 w-10">
                  <button
                    onClick={toggleAll}
                    className={`w-[18px] h-[18px] rounded border-2 flex items-center justify-center transition-colors ${
                      selectedEmployees.length === filteredEmployees.length && filteredEmployees.length > 0
                        ? 'bg-indigo-600 border-indigo-600' : 'border-slate-300 hover:border-indigo-400'
                    }`}
                  >
                    {selectedEmployees.length === filteredEmployees.length && filteredEmployees.length > 0 && (
                      <Check className="w-3 h-3 text-white" />
                    )}
                  </button>
                </th>
                <th className="text-left text-[11px] text-slate-500 uppercase tracking-wider px-4 py-3">Employee</th>
                <th className="text-left text-[11px] text-slate-500 uppercase tracking-wider px-4 py-3">Pay Type</th>
                <th className="text-right text-[11px] text-slate-500 uppercase tracking-wider px-4 py-3">Rate / Hours</th>
                <th className="text-right text-[11px] text-slate-500 uppercase tracking-wider px-4 py-3">Gross</th>
                <th className="text-right text-[11px] text-slate-500 uppercase tracking-wider px-4 py-3">Deductions</th>
                <th className="text-right text-[11px] text-slate-500 uppercase tracking-wider px-4 py-3">Net Pay</th>
                <th className="text-center text-[11px] text-slate-500 uppercase tracking-wider px-4 py-3">Status</th>
                <th className="text-right text-[11px] text-slate-500 uppercase tracking-wider px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredEmployees.map((emp, i) => {
                const isSelected = selectedEmployees.includes(emp.id);
                const nextAction = getActionForStatus(emp.status);
                return (
                  <tr
                    key={emp.id}
                    className={`transition-colors group ${isSelected ? 'bg-indigo-50/30' : 'hover:bg-slate-50/50'}`}
                  >
                    <td className="px-5 py-3.5">
                      <button
                        onClick={() => toggleSelect(emp.id)}
                        className={`w-[18px] h-[18px] rounded border-2 flex items-center justify-center transition-colors ${
                          isSelected ? 'bg-indigo-600 border-indigo-600' : 'border-slate-300 hover:border-indigo-400'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3 text-white" />}
                      </button>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${avatarColors[i % avatarColors.length]} flex items-center justify-center shadow-sm`}>
                          <span className="text-white text-[10px]">{emp.avatar}</span>
                        </div>
                        <div>
                          <p className="text-[13px] text-slate-800">{emp.name}</p>
                          <p className="text-[11px] text-slate-400">{emp.department} &middot; {emp.designation}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <PayTypeBadge type={emp.payType} />
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      {emp.payType === 'hourly' ? (
                        <div>
                          <p className="text-[13px] text-slate-800 tabular-nums">${emp.hourlyRate}/hr</p>
                          <p className="text-[10px] text-slate-400">
                            {emp.hoursWorked}h + {emp.overtimeHours}h OT ({emp.overtimeRate}x)
                          </p>
                        </div>
                      ) : (
                        <span className="text-[12px] text-slate-400">Fixed monthly</span>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-right text-[13px] text-slate-800 tabular-nums">
                      ${emp.grossSalary.toLocaleString()}
                    </td>
                    <td className="px-4 py-3.5 text-right text-[13px] text-red-600 tabular-nums">
                      -${emp.totalDeductions.toLocaleString()}
                    </td>
                    <td className="px-4 py-3.5 text-right text-[13px] text-emerald-700 tabular-nums">
                      ${emp.netPay.toLocaleString()}
                    </td>
                    <td className="px-4 py-3.5 text-center">
                      <StatusBadge status={emp.status} />
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => setShowPreview(showPreview === emp.id ? null : emp.id)}
                          className="p-1.5 rounded-lg hover:bg-indigo-50 text-slate-400 hover:text-indigo-600 transition-colors"
                          title="Preview"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        {role === 'admin' && nextAction && (
                          <button
                            onClick={() => handleRowAction(emp)}
                            className={`p-1.5 rounded-lg transition-colors ${
                              emp.status === 'draft' ? 'hover:bg-amber-50 text-slate-400 hover:text-amber-600' :
                              emp.status === 'generated' ? 'hover:bg-blue-50 text-slate-400 hover:text-blue-600' :
                              'hover:bg-emerald-50 text-slate-400 hover:text-emerald-600'
                            }`}
                            title={nextAction.label}
                          >
                            <nextAction.icon className="w-4 h-4" />
                          </button>
                        )}
                        {emp.status === 'paid' && (
                          <span className="p-1.5 text-emerald-400" title="Completed">
                            <Lock className="w-4 h-4" />
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="flex items-center justify-between px-6 py-3 bg-slate-50/80 border-t border-slate-100">
          <span className="text-[12px] text-slate-500">
            Showing {filteredEmployees.length} of {employees.length} employees
            {payTypeFilter !== 'all' && ` (${payTypeFilter})`}
          </span>
          <div className="flex items-center gap-6 text-[12px]">
            <div className="flex items-center gap-2">
              <span className="text-slate-400">Gross:</span>
              <span className="text-slate-700 tabular-nums">${totalGross.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-slate-400">Deductions:</span>
              <span className="text-red-600 tabular-nums">-${totalDeductions.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-slate-400">Net:</span>
              <span className="text-emerald-700 tabular-nums">${totalNet.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Preview Panel */}
      <AnimatePresence>
        {showPreview && (() => {
          const emp = employees.find(e => e.id === showPreview);
          if (!emp) return null;
          return (
            <motion.div
              key={emp.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-indigo-50">
                    <Eye className="w-4 h-4 text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="text-[15px] text-slate-800">
                      Payroll Preview — {emp.name}
                      <PayTypeBadge type={emp.payType} />
                    </h3>
                    <p className="text-[12px] text-slate-400">March 2026</p>
                  </div>
                </div>
                <button onClick={() => setShowPreview(null)} className="p-2 rounded-lg hover:bg-slate-100 text-slate-400">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-6 p-6">
                <div>
                  <h4 className="text-[12px] text-emerald-600 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <span className="w-1.5 h-4 rounded-full bg-emerald-400" />
                    Earnings
                  </h4>
                  <div className="space-y-2">
                    {emp.payType === 'hourly' ? (
                      <>
                        <div className="flex items-center justify-between text-[13px] py-1.5">
                          <span className="text-slate-500">Hourly Rate</span>
                          <span className="text-slate-800 tabular-nums">${emp.hourlyRate}/hr</span>
                        </div>
                        <div className="flex items-center justify-between text-[13px] py-1.5">
                          <span className="text-slate-500">Regular Hours</span>
                          <span className="text-slate-800 tabular-nums">{emp.hoursWorked}h &times; ${emp.hourlyRate} = ${(emp.hoursWorked * emp.hourlyRate).toLocaleString()}</span>
                        </div>
                        <div className="flex items-center justify-between text-[13px] py-1.5">
                          <span className="text-slate-500">Overtime ({emp.overtimeRate}x)</span>
                          <span className="text-slate-800 tabular-nums">{emp.overtimeHours}h &times; ${(emp.hourlyRate * emp.overtimeRate).toFixed(0)} = ${(emp.overtimeHours * emp.hourlyRate * emp.overtimeRate).toLocaleString()}</span>
                        </div>
                      </>
                    ) : (
                      <>
                        {[
                          { label: 'Basic Salary', value: emp.basicSalary },
                          { label: 'House Rent Allowance', value: emp.houseRent },
                          { label: 'Medical Allowance', value: emp.medical },
                          { label: 'Transport Allowance', value: emp.transport },
                          { label: 'Special Allowance', value: emp.specialAllowance },
                        ].map(item => (
                          <div key={item.label} className="flex items-center justify-between text-[13px] py-1.5">
                            <span className="text-slate-500">{item.label}</span>
                            <span className="text-slate-800 tabular-nums">${item.value.toLocaleString()}</span>
                          </div>
                        ))}
                      </>
                    )}
                    <div className="flex items-center justify-between text-[13px] pt-2 mt-2 border-t border-slate-200">
                      <span className="text-slate-800">Gross Salary</span>
                      <span className="text-slate-900 tabular-nums">${emp.grossSalary.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="text-[12px] text-red-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <span className="w-1.5 h-4 rounded-full bg-red-400" />
                    Deductions
                  </h4>
                  <div className="space-y-2">
                    {[
                      { label: 'Income Tax', value: emp.tax },
                      { label: 'Provident Fund', value: emp.providentFund },
                      { label: 'Loan Deduction', value: emp.loanDeduction },
                      { label: 'Late Penalty', value: emp.latePenalty },
                    ].filter(item => item.value > 0).map(item => (
                      <div key={item.label} className="flex items-center justify-between text-[13px] py-1.5">
                        <span className="text-slate-500">{item.label}</span>
                        <span className="text-red-600 tabular-nums">-${item.value.toLocaleString()}</span>
                      </div>
                    ))}
                    <div className="flex items-center justify-between text-[13px] pt-2 mt-2 border-t border-slate-200">
                      <span className="text-slate-800">Total Deductions</span>
                      <span className="text-red-600 tabular-nums">-${emp.totalDeductions.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mx-6 mb-6 p-4 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-xl">
                <div className="flex items-center justify-between text-white">
                  <span className="text-[14px]">Net Salary</span>
                  <span className="text-[22px] tabular-nums tracking-tight">${emp.netPay.toLocaleString()}</span>
                </div>
              </div>
            </motion.div>
          );
        })()}
      </AnimatePresence>

      {/* Confirmation Modal */}
      <ConfirmationModal
        isOpen={confirmModal.open}
        onClose={() => setConfirmModal({ open: false, action: '', targetStatus: 'draft', empIds: [] })}
        onConfirm={executeAction}
        actionLabel={confirmModal.action}
        employeeCount={confirmModal.empIds.length}
        totalAmount={
          confirmModal.empIds.reduce((s, id) => {
            const emp = employees.find(e => e.id === id);
            return s + (emp?.netPay || 0);
          }, 0)
        }
        isProcessing={isProcessing}
      />
    </div>
  );
}
