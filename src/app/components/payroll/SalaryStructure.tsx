import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Plus, Trash2, ChevronDown, CheckCircle2, XCircle,
  DollarSign, Percent, Edit3, Copy, Users, Calendar,
  TrendingUp, TrendingDown, Save, X, Eye,
  Layers, FileText, ChevronRight, Building2, Briefcase,
  Clock, UserCheck, GraduationCap, Shield, Tag, Hash,
  ArrowLeft, Sparkles,
} from 'lucide-react';
import { salaryStructures, type SalaryComponent, type SalaryStructure as SalaryStructureType } from '../../data/payrollData';

// ─── Constants ──────────────────────────────
const ALL_DEPARTMENTS = ['Engineering', 'Sales', 'Marketing', 'Operations', 'Finance', 'HR'];
const ALL_LEVELS = ['Intern', 'Trainee', 'Junior', 'Mid', 'Senior', 'Lead', 'Manager', 'Director', 'C-Level'];
const ALL_EMPLOYMENT_TYPES = ['full-time', 'part-time', 'contract', 'intern'];
const PAY_FREQUENCIES = ['monthly', 'bi-weekly', 'weekly', 'hourly'] as const;

const statusConfig: Record<string, { label: string; bg: string; text: string; dot: string }> = {
  active: { label: 'Active', bg: 'bg-emerald-50', text: 'text-emerald-700', dot: 'bg-emerald-400' },
  inactive: { label: 'Inactive', bg: 'bg-slate-100', text: 'text-slate-600', dot: 'bg-slate-400' },
  draft: { label: 'Draft', bg: 'bg-amber-50', text: 'text-amber-700', dot: 'bg-amber-400' },
};

const empTypeLabels: Record<string, string> = {
  'full-time': 'Full-Time',
  'part-time': 'Part-Time',
  'contract': 'Contract',
  'intern': 'Intern',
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

// ─── Multi-select Chip Selector ─────────────
function ChipSelector({
  label,
  options,
  selected,
  onChange,
  labelMap,
}: {
  label: string;
  options: string[];
  selected: string[];
  onChange: (selected: string[]) => void;
  labelMap?: Record<string, string>;
}) {
  const toggle = (opt: string) => {
    if (selected.includes(opt)) {
      onChange(selected.filter(s => s !== opt));
    } else {
      onChange([...selected, opt]);
    }
  };
  const allSelected = selected.length === 0; // empty = all
  return (
    <div>
      <label className="text-[11px] text-slate-500 uppercase tracking-wider mb-2 block">{label}</label>
      <div className="flex flex-wrap gap-1.5">
        <button
          onClick={() => onChange([])}
          className={`px-2.5 py-1.5 rounded-lg text-[11px] border transition-all ${
            allSelected
              ? 'bg-indigo-50 border-indigo-200 text-indigo-700'
              : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300'
          }`}
        >
          All
        </button>
        {options.map(opt => {
          const isSelected = selected.includes(opt);
          return (
            <button
              key={opt}
              onClick={() => toggle(opt)}
              className={`px-2.5 py-1.5 rounded-lg text-[11px] border transition-all ${
                isSelected
                  ? 'bg-indigo-50 border-indigo-200 text-indigo-700'
                  : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300'
              }`}
            >
              {labelMap?.[opt] || opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─── Component Row ──────────────────────────
function ComponentRow({
  component,
  onUpdate,
  onDelete,
  isEditing,
}: {
  component: SalaryComponent;
  onUpdate: (id: string, field: keyof SalaryComponent, value: any) => void;
  onDelete: (id: string) => void;
  isEditing: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, height: 0 }}
      className={`grid grid-cols-12 gap-3 items-center px-5 py-3.5 border-b border-slate-100/80 last:border-b-0 transition-colors ${
        !component.active ? 'opacity-50' : ''
      } ${isEditing ? 'hover:bg-slate-50/50' : ''}`}
    >
      <div className="col-span-3">
        {isEditing ? (
          <input
            type="text"
            value={component.name}
            onChange={e => onUpdate(component.id, 'name', e.target.value)}
            className="w-full px-3 py-2 bg-slate-50/70 border border-slate-200/80 rounded-lg text-[13px] text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400"
          />
        ) : (
          <div className="flex items-center gap-2.5">
            <div className={`w-1.5 h-8 rounded-full ${component.type === 'earning' ? 'bg-emerald-400' : 'bg-red-400'}`} />
            <span className="text-[13px] text-slate-800">{component.name}</span>
          </div>
        )}
      </div>
      <div className="col-span-2">
        {isEditing ? (
          <select
            value={component.calculationType}
            onChange={e => onUpdate(component.id, 'calculationType', e.target.value)}
            className="w-full px-3 py-2 bg-slate-50/70 border border-slate-200/80 rounded-lg text-[13px] text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 appearance-none"
          >
            <option value="fixed">Fixed Amount</option>
            <option value="percentage">Percentage</option>
          </select>
        ) : (
          <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] ${
            component.calculationType === 'fixed' ? 'bg-blue-50 text-blue-600' : 'bg-violet-50 text-violet-600'
          }`}>
            {component.calculationType === 'fixed' ? <DollarSign className="w-3 h-3" /> : <Percent className="w-3 h-3" />}
            {component.calculationType === 'fixed' ? 'Fixed' : 'Percentage'}
          </span>
        )}
      </div>
      <div className="col-span-2">
        {isEditing ? (
          <div className="relative">
            <input
              type="number"
              value={component.value}
              onChange={e => onUpdate(component.id, 'value', Number(e.target.value))}
              className="w-full px-3 py-2 bg-slate-50/70 border border-slate-200/80 rounded-lg text-[13px] text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] text-slate-400">
              {component.calculationType === 'fixed' ? '$' : '%'}
            </span>
          </div>
        ) : (
          <span className="text-[13px] text-slate-800 tabular-nums">
            {component.calculationType === 'fixed' ? `$${component.value.toLocaleString()}` : `${component.value}%`}
          </span>
        )}
      </div>
      <div className="col-span-2">
        {isEditing && component.calculationType === 'percentage' ? (
          <select
            value={component.basedOn || ''}
            onChange={e => onUpdate(component.id, 'basedOn', e.target.value)}
            className="w-full px-3 py-2 bg-slate-50/70 border border-slate-200/80 rounded-lg text-[13px] text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 appearance-none"
          >
            <option value="CTC">CTC</option>
            <option value="Basic">Basic Salary</option>
            <option value="Gross">Gross Salary</option>
          </select>
        ) : (
          <span className="text-[12px] text-slate-500">{component.basedOn || '—'}</span>
        )}
      </div>
      <div className="col-span-1 flex justify-center">
        {isEditing ? (
          <button
            onClick={() => onUpdate(component.id, 'taxable', !component.taxable)}
            className={`w-8 h-5 rounded-full transition-colors relative ${component.taxable ? 'bg-indigo-500' : 'bg-slate-300'}`}
          >
            <motion.div
              className="absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm"
              animate={{ left: component.taxable ? 15 : 1 }}
              transition={{ type: 'spring', stiffness: 500, damping: 35 }}
            />
          </button>
        ) : (
          component.taxable ? (
            <CheckCircle2 className="w-4 h-4 text-amber-500" />
          ) : (
            <XCircle className="w-4 h-4 text-slate-300" />
          )
        )}
      </div>
      <div className="col-span-2 flex items-center justify-end gap-2">
        {isEditing ? (
          <>
            <button
              onClick={() => onUpdate(component.id, 'active', !component.active)}
              className={`px-2.5 py-1 rounded-md text-[11px] border transition-all ${
                component.active
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                  : 'bg-slate-50 border-slate-200 text-slate-500'
              }`}
            >
              {component.active ? 'Active' : 'Inactive'}
            </button>
            <button
              onClick={() => onDelete(component.id)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </>
        ) : (
          <span className={`px-2.5 py-1 rounded-md text-[11px] ${
            component.active ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-400'
          }`}>
            {component.active ? 'Active' : 'Inactive'}
          </span>
        )}
      </div>
    </motion.div>
  );
}

// ─── Eligibility Criteria Display ───────────
function EligibilityCriteriaCard({ eligibility, compact = false }: { eligibility: SalaryStructureType['eligibility']; compact?: boolean }) {
  if (compact) {
    return (
      <p className="text-[10px] text-slate-400 mt-1.5 line-clamp-2">{eligibility.description}</p>
    );
  }

  return (
    <div className="space-y-3">
      {/* Departments */}
      <div className="flex items-start gap-2.5">
        <div className="w-6 h-6 rounded-md bg-indigo-50 flex items-center justify-center shrink-0 mt-0.5">
          <Building2 className="w-3 h-3 text-indigo-500" />
        </div>
        <div>
          <p className="text-[11px] text-slate-400 mb-0.5">Departments</p>
          <div className="flex flex-wrap gap-1">
            {eligibility.departments.length === 0 ? (
              <span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-600 text-[10px]">All Departments</span>
            ) : (
              eligibility.departments.map(d => (
                <span key={d} className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px]">{d}</span>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Designation Levels */}
      <div className="flex items-start gap-2.5">
        <div className="w-6 h-6 rounded-md bg-violet-50 flex items-center justify-center shrink-0 mt-0.5">
          <GraduationCap className="w-3 h-3 text-violet-500" />
        </div>
        <div>
          <p className="text-[11px] text-slate-400 mb-0.5">Designation Levels</p>
          <div className="flex flex-wrap gap-1">
            {eligibility.designationLevels.map(l => (
              <span key={l} className="px-2 py-0.5 rounded bg-violet-50 text-violet-600 text-[10px]">{l}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Employment Types */}
      <div className="flex items-start gap-2.5">
        <div className="w-6 h-6 rounded-md bg-emerald-50 flex items-center justify-center shrink-0 mt-0.5">
          <Briefcase className="w-3 h-3 text-emerald-500" />
        </div>
        <div>
          <p className="text-[11px] text-slate-400 mb-0.5">Employment Types</p>
          <div className="flex flex-wrap gap-1">
            {eligibility.employmentTypes.map(t => (
              <span key={t} className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-600 text-[10px] capitalize">
                {empTypeLabels[t] || t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Experience */}
      {(eligibility.minExperienceYears !== undefined || eligibility.maxExperienceYears !== undefined) && (
        <div className="flex items-start gap-2.5">
          <div className="w-6 h-6 rounded-md bg-amber-50 flex items-center justify-center shrink-0 mt-0.5">
            <Clock className="w-3 h-3 text-amber-500" />
          </div>
          <div>
            <p className="text-[11px] text-slate-400 mb-0.5">Experience</p>
            <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-600 text-[10px]">
              {eligibility.minExperienceYears !== undefined && eligibility.maxExperienceYears !== undefined
                ? `${eligibility.minExperienceYears}–${eligibility.maxExperienceYears} years`
                : eligibility.minExperienceYears !== undefined
                ? `${eligibility.minExperienceYears}+ years`
                : `Up to ${eligibility.maxExperienceYears} year${(eligibility.maxExperienceYears || 0) > 1 ? 's' : ''}`
              }
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════
// NEW STRUCTURE CREATION FORM
// ═══════════════════════════════════════════════════
interface NewStructureForm {
  name: string;
  effectiveDate: string;
  payFrequency: 'monthly' | 'bi-weekly' | 'weekly' | 'hourly';
  status: 'active' | 'inactive' | 'draft';
  departments: string[];
  designationLevels: string[];
  employmentTypes: string[];
  minExperience: string;
  maxExperience: string;
  earnings: SalaryComponent[];
  deductions: SalaryComponent[];
}

const defaultForm: NewStructureForm = {
  name: '',
  effectiveDate: '2026-04-01',
  payFrequency: 'monthly',
  status: 'draft',
  departments: [],
  designationLevels: [],
  employmentTypes: ['full-time'],
  minExperience: '',
  maxExperience: '',
  earnings: [
    { id: 'ne-1', name: 'Basic Salary', type: 'earning', calculationType: 'percentage', value: 60, basedOn: 'CTC', taxable: true, active: true },
  ],
  deductions: [
    { id: 'nd-1', name: 'Income Tax', type: 'deduction', calculationType: 'percentage', value: 15, basedOn: 'Gross', taxable: false, active: true },
  ],
};

function CreateStructureView({
  onBack,
  onSave,
}: {
  onBack: () => void;
  onSave: (structure: SalaryStructureType) => void;
}) {
  const [form, setForm] = useState<NewStructureForm>({ ...defaultForm });

  const updateField = <K extends keyof NewStructureForm>(key: K, value: NewStructureForm[K]) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const addComponent = (type: 'earning' | 'deduction') => {
    const comp: SalaryComponent = {
      id: `n${type[0]}-${Date.now()}`,
      name: '',
      type,
      calculationType: 'fixed',
      value: 0,
      taxable: type === 'earning',
      active: true,
    };
    if (type === 'earning') {
      updateField('earnings', [...form.earnings, comp]);
    } else {
      updateField('deductions', [...form.deductions, comp]);
    }
  };

  const updateComponent = (list: 'earnings' | 'deductions', id: string, field: keyof SalaryComponent, value: any) => {
    updateField(list, form[list].map(c => c.id === id ? { ...c, [field]: value } : c));
  };

  const removeComponent = (list: 'earnings' | 'deductions', id: string) => {
    updateField(list, form[list].filter(c => c.id !== id));
  };

  const eligDescription = [
    form.departments.length === 0 ? 'All departments' : form.departments.join(', '),
    form.employmentTypes.map(t => empTypeLabels[t] || t).join(', ') || 'Any type',
    form.designationLevels.length > 0 ? form.designationLevels.join(', ') : 'All levels',
    form.minExperience || form.maxExperience
      ? `${form.minExperience || '0'}–${form.maxExperience || '∞'} yrs`
      : '',
  ].filter(Boolean).join(' · ');

  const handleSave = () => {
    const newStructure: SalaryStructureType = {
      id: `ss-${Date.now()}`,
      name: form.name || 'Untitled Structure',
      effectiveDate: form.effectiveDate,
      payFrequency: form.payFrequency,
      employeeCount: 0,
      status: form.status,
      eligibility: {
        departments: form.departments,
        designationLevels: form.designationLevels,
        employmentTypes: form.employmentTypes,
        minExperienceYears: form.minExperience ? Number(form.minExperience) : undefined,
        maxExperienceYears: form.maxExperience ? Number(form.maxExperience) : undefined,
        description: eligDescription,
      },
      earnings: form.earnings,
      deductions: form.deductions,
    };
    onSave(newStructure);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-[12px] text-slate-500 hover:text-indigo-600 transition-colors mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Salary Structures
          </button>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-indigo-500" />
            <span className="text-[11px] text-indigo-600 tracking-wider uppercase">Payroll · New Structure</span>
          </div>
          <h1 className="text-slate-900 tracking-tight">Create Salary Structure</h1>
          <p className="text-[13px] text-slate-500 mt-0.5">Define a new compensation package with eligibility criteria</p>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2.5 text-[13px] text-slate-500 border border-slate-200/80 rounded-xl hover:bg-slate-50 transition-all"
          >
            <X className="w-3.5 h-3.5" /> Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white rounded-xl text-[13px] hover:bg-indigo-700 transition-all shadow-md shadow-indigo-200/50"
          >
            <Save className="w-3.5 h-3.5" /> Create Structure
          </button>
        </div>
      </div>

      {/* 2 Column Layout: Form (8) | Live Preview (4) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left: Form */}
        <div className="xl:col-span-8 space-y-6">
          {/* Basic Info */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden"
          >
            <div className="flex items-center gap-3 px-6 py-4 border-b border-slate-100">
              <div className="p-2 rounded-xl bg-indigo-50">
                <Layers className="w-4 h-4 text-indigo-600" />
              </div>
              <div>
                <h3 className="text-[15px] text-slate-800">Basic Information</h3>
                <p className="text-[12px] text-slate-400">Structure name, effective date, and pay frequency</p>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="text-[12px] text-slate-600 mb-1.5 block">Structure Name *</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={e => updateField('name', e.target.value)}
                  placeholder="e.g. Standard Employee Package"
                  className="w-full px-4 py-2.5 bg-slate-50/70 border border-slate-200/80 rounded-xl text-[13px] text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 placeholder:text-slate-300"
                />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="text-[12px] text-slate-600 mb-1.5 block">Effective Date</label>
                  <input
                    type="date"
                    value={form.effectiveDate}
                    onChange={e => updateField('effectiveDate', e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50/70 border border-slate-200/80 rounded-xl text-[13px] text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400"
                  />
                </div>
                <div>
                  <label className="text-[12px] text-slate-600 mb-1.5 block">Pay Frequency</label>
                  <select
                    value={form.payFrequency}
                    onChange={e => updateField('payFrequency', e.target.value as any)}
                    className="w-full px-4 py-2.5 bg-slate-50/70 border border-slate-200/80 rounded-xl text-[13px] text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 appearance-none"
                  >
                    {PAY_FREQUENCIES.map(f => (
                      <option key={f} value={f}>{f.charAt(0).toUpperCase() + f.slice(1)}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[12px] text-slate-600 mb-1.5 block">Status</label>
                  <select
                    value={form.status}
                    onChange={e => updateField('status', e.target.value as any)}
                    className="w-full px-4 py-2.5 bg-slate-50/70 border border-slate-200/80 rounded-xl text-[13px] text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 appearance-none"
                  >
                    <option value="draft">Draft</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Eligibility Criteria */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden"
          >
            <div className="flex items-center gap-3 px-6 py-4 border-b border-slate-100">
              <div className="p-2 rounded-xl bg-violet-50">
                <UserCheck className="w-4 h-4 text-violet-600" />
              </div>
              <div>
                <h3 className="text-[15px] text-slate-800">Eligibility Criteria</h3>
                <p className="text-[12px] text-slate-400">Define which employees qualify for this package</p>
              </div>
            </div>
            <div className="p-6 space-y-5">
              <ChipSelector
                label="Departments"
                options={ALL_DEPARTMENTS}
                selected={form.departments}
                onChange={v => updateField('departments', v)}
              />
              <ChipSelector
                label="Designation Levels"
                options={ALL_LEVELS}
                selected={form.designationLevels}
                onChange={v => updateField('designationLevels', v)}
              />
              <ChipSelector
                label="Employment Types"
                options={ALL_EMPLOYMENT_TYPES}
                selected={form.employmentTypes}
                onChange={v => updateField('employmentTypes', v)}
                labelMap={empTypeLabels}
              />
              <div>
                <label className="text-[11px] text-slate-500 uppercase tracking-wider mb-2 block">Experience Range (years)</label>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    min={0}
                    value={form.minExperience}
                    onChange={e => updateField('minExperience', e.target.value)}
                    placeholder="Min"
                    className="w-24 px-3 py-2 bg-slate-50/70 border border-slate-200/80 rounded-lg text-[13px] text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 placeholder:text-slate-300"
                  />
                  <span className="text-slate-400 text-[12px]">to</span>
                  <input
                    type="number"
                    min={0}
                    value={form.maxExperience}
                    onChange={e => updateField('maxExperience', e.target.value)}
                    placeholder="Max"
                    className="w-24 px-3 py-2 bg-slate-50/70 border border-slate-200/80 rounded-lg text-[13px] text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 placeholder:text-slate-300"
                  />
                  <span className="text-slate-400 text-[11px]">years</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Earnings */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-emerald-50">
                  <TrendingUp className="w-4 h-4 text-emerald-600" />
                </div>
                <div>
                  <h3 className="text-[15px] text-slate-800">Earnings</h3>
                  <p className="text-[12px] text-slate-400">{form.earnings.length} components</p>
                </div>
              </div>
              <button
                onClick={() => addComponent('earning')}
                className="flex items-center gap-1.5 px-3 py-1.5 text-[12px] text-emerald-600 bg-emerald-50 rounded-lg hover:bg-emerald-100 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" /> Add Earning
              </button>
            </div>
            <div className="grid grid-cols-12 gap-3 px-5 py-2.5 bg-slate-50/80 text-[10px] text-slate-500 uppercase tracking-wider">
              <div className="col-span-3">Component</div>
              <div className="col-span-2">Type</div>
              <div className="col-span-2">Value</div>
              <div className="col-span-2">Based On</div>
              <div className="col-span-1 text-center">Taxable</div>
              <div className="col-span-2 text-right">Actions</div>
            </div>
            {form.earnings.map(comp => (
              <ComponentRow
                key={comp.id}
                component={comp}
                onUpdate={(id, field, value) => updateComponent('earnings', id, field, value)}
                onDelete={(id) => removeComponent('earnings', id)}
                isEditing={true}
              />
            ))}
          </motion.div>

          {/* Deductions */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24 }}
            className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-red-50">
                  <TrendingDown className="w-4 h-4 text-red-500" />
                </div>
                <div>
                  <h3 className="text-[15px] text-slate-800">Deductions</h3>
                  <p className="text-[12px] text-slate-400">{form.deductions.length} components</p>
                </div>
              </div>
              <button
                onClick={() => addComponent('deduction')}
                className="flex items-center gap-1.5 px-3 py-1.5 text-[12px] text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" /> Add Deduction
              </button>
            </div>
            <div className="grid grid-cols-12 gap-3 px-5 py-2.5 bg-slate-50/80 text-[10px] text-slate-500 uppercase tracking-wider">
              <div className="col-span-3">Component</div>
              <div className="col-span-2">Type</div>
              <div className="col-span-2">Value</div>
              <div className="col-span-2">Based On</div>
              <div className="col-span-1 text-center">Taxable</div>
              <div className="col-span-2 text-right">Actions</div>
            </div>
            {form.deductions.map(comp => (
              <ComponentRow
                key={comp.id}
                component={comp}
                onUpdate={(id, field, value) => updateComponent('deductions', id, field, value)}
                onDelete={(id) => removeComponent('deductions', id)}
                isEditing={true}
              />
            ))}
          </motion.div>
        </div>

        {/* Right: Live Preview (Sticky) */}
        <div className="xl:col-span-4">
          <div className="sticky top-6 space-y-5">
            {/* Preview Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden"
            >
              <div className="flex items-center gap-2.5 px-5 py-4 border-b border-slate-100 bg-gradient-to-r from-indigo-50/50 to-violet-50/50">
                <div className="p-1.5 rounded-lg bg-indigo-100">
                  <Sparkles className="w-4 h-4 text-indigo-600" />
                </div>
                <h4 className="text-[13px] text-slate-700">Live Preview</h4>
              </div>
              <div className="p-5 space-y-4">
                {/* Name & Meta */}
                <div>
                  <h5 className="text-[15px] text-slate-800">{form.name || 'Untitled Structure'}</h5>
                  <div className="flex items-center gap-3 mt-1.5 text-[11px] text-slate-400">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{form.effectiveDate}</span>
                    <span className="capitalize flex items-center gap-1"><Clock className="w-3 h-3" />{form.payFrequency}</span>
                    <StatusBadge status={form.status} />
                  </div>
                </div>

                {/* Eligibility Summary */}
                <div className="border-t border-slate-100 pt-3">
                  <p className="text-[11px] text-slate-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                    <Shield className="w-3 h-3" /> Eligibility Criteria
                  </p>
                  <EligibilityCriteriaCard
                    eligibility={{
                      departments: form.departments,
                      designationLevels: form.designationLevels.length > 0 ? form.designationLevels : ['All Levels'],
                      employmentTypes: form.employmentTypes.length > 0 ? form.employmentTypes : ['Any'],
                      minExperienceYears: form.minExperience ? Number(form.minExperience) : undefined,
                      maxExperienceYears: form.maxExperience ? Number(form.maxExperience) : undefined,
                      description: eligDescription,
                    }}
                  />
                </div>

                {/* Components Summary */}
                <div className="border-t border-slate-100 pt-3">
                  <p className="text-[11px] text-slate-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                    <Hash className="w-3 h-3" /> Components
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[12px]">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-sm bg-emerald-400" />
                        <span className="text-slate-600">Earnings</span>
                      </div>
                      <span className="text-slate-800">{form.earnings.filter(e => e.active).length} active</span>
                    </div>
                    <div className="flex items-center justify-between text-[12px]">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-sm bg-red-400" />
                        <span className="text-slate-600">Deductions</span>
                      </div>
                      <span className="text-slate-800">{form.deductions.filter(d => d.active).length} active</span>
                    </div>
                    <div className="flex items-center justify-between text-[12px]">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-sm bg-amber-400" />
                        <span className="text-slate-600">Taxable</span>
                      </div>
                      <span className="text-slate-800">
                        {[...form.earnings, ...form.deductions].filter(c => c.taxable && c.active).length}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Sample Calc Preview */}
                <div className="border-t border-slate-100 pt-3">
                  <p className="text-[11px] text-slate-400 uppercase tracking-wider mb-2">
                    Sample Calculation (CTC $10,000)
                  </p>
                  <div className="space-y-1.5">
                    {form.earnings.filter(e => e.active).map(e => (
                      <div key={e.id} className="flex justify-between text-[11px]">
                        <span className="text-slate-500">{e.name || 'Unnamed'}</span>
                        <span className="text-emerald-600 tabular-nums">
                          +${e.calculationType === 'percentage'
                            ? Math.round(10000 * (e.value / 100)).toLocaleString()
                            : e.value.toLocaleString()}
                        </span>
                      </div>
                    ))}
                    <div className="border-t border-slate-200 my-1" />
                    {form.deductions.filter(d => d.active).map(d => (
                      <div key={d.id} className="flex justify-between text-[11px]">
                        <span className="text-slate-500">{d.name || 'Unnamed'}</span>
                        <span className="text-red-500 tabular-nums">
                          -${d.calculationType === 'percentage'
                            ? Math.round(10000 * (d.value / 100)).toLocaleString()
                            : d.value.toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════
// MAIN PAGE COMPONENT
// ═══════════════════════════════════════════════════
export function SalaryStructurePage() {
  const [structures, setStructures] = useState(salaryStructures);
  const [selectedStructure, setSelectedStructure] = useState<string>(structures[0].id);
  const [isEditing, setIsEditing] = useState(false);
  const [isCreating, setIsCreating] = useState(false);

  const current = structures.find(s => s.id === selectedStructure)!;

  const updateComponent = (compId: string, field: keyof SalaryComponent, value: any) => {
    setStructures(prev => prev.map(s => {
      if (s.id !== selectedStructure) return s;
      return {
        ...s,
        earnings: s.earnings.map(c => c.id === compId ? { ...c, [field]: value } : c),
        deductions: s.deductions.map(c => c.id === compId ? { ...c, [field]: value } : c),
      };
    }));
  };

  const deleteComponent = (compId: string) => {
    setStructures(prev => prev.map(s => {
      if (s.id !== selectedStructure) return s;
      return {
        ...s,
        earnings: s.earnings.filter(c => c.id !== compId),
        deductions: s.deductions.filter(c => c.id !== compId),
      };
    }));
  };

  const addComponent = (type: 'earning' | 'deduction') => {
    const newComp: SalaryComponent = {
      id: `${type[0]}-${Date.now()}`,
      name: '',
      type,
      calculationType: 'fixed',
      value: 0,
      taxable: type === 'earning',
      active: true,
    };
    setStructures(prev => prev.map(s => {
      if (s.id !== selectedStructure) return s;
      return {
        ...s,
        [type === 'earning' ? 'earnings' : 'deductions']: [
          ...(type === 'earning' ? s.earnings : s.deductions),
          newComp,
        ],
      };
    }));
  };

  const handleSaveNewStructure = (structure: SalaryStructureType) => {
    setStructures(prev => [...prev, structure]);
    setSelectedStructure(structure.id);
    setIsCreating(false);
  };

  // ── Create view ──
  if (isCreating) {
    return (
      <CreateStructureView
        onBack={() => setIsCreating(false)}
        onSave={handleSaveNewStructure}
      />
    );
  }

  // ── List view ──
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-indigo-500" />
            <span className="text-[11px] text-indigo-600 tracking-wider uppercase">Payroll · Configuration</span>
          </div>
          <h1 className="text-slate-900 tracking-tight">Salary Structures</h1>
          <p className="text-[13px] text-slate-500 mt-0.5">Define earnings, deductions, and eligibility criteria for employee categories</p>
        </div>
        <div className="flex items-center gap-2.5">
          {isEditing ? (
            <>
              <button
                onClick={() => setIsEditing(false)}
                className="flex items-center gap-2 px-4 py-2.5 text-[13px] text-slate-500 border border-slate-200/80 rounded-xl hover:bg-slate-50 transition-all"
              >
                <X className="w-3.5 h-3.5" /> Cancel
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white rounded-xl text-[13px] hover:bg-indigo-700 transition-all shadow-md shadow-indigo-200/50"
              >
                <Save className="w-3.5 h-3.5" /> Save Changes
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setIsCreating(true)}
                className="flex items-center gap-2 px-4 py-2.5 bg-white text-slate-600 border border-slate-200/80 rounded-xl text-[13px] hover:bg-slate-50 transition-all shadow-sm"
              >
                <Plus className="w-3.5 h-3.5" /> New Structure
              </button>
              <button
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white rounded-xl text-[13px] hover:bg-indigo-700 transition-all shadow-md shadow-indigo-200/50"
              >
                <Edit3 className="w-3.5 h-3.5" /> Edit Structure
              </button>
            </>
          )}
        </div>
      </div>

      {/* Structure Selector Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {structures.map((s, i) => (
          <motion.button
            key={s.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            onClick={() => setSelectedStructure(s.id)}
            className={`text-left p-5 rounded-2xl border-2 transition-all duration-200 ${
              selectedStructure === s.id
                ? 'border-indigo-500 bg-indigo-50/30 shadow-md shadow-indigo-100/50'
                : 'border-slate-200/60 bg-white hover:border-slate-300 hover:shadow-sm'
            }`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className={`p-2 rounded-xl ${selectedStructure === s.id ? 'bg-indigo-100' : 'bg-slate-100'}`}>
                <Layers className={`w-4 h-4 ${selectedStructure === s.id ? 'text-indigo-600' : 'text-slate-500'}`} />
              </div>
              <StatusBadge status={s.status} />
            </div>
            <h4 className={`text-[14px] mb-1 ${selectedStructure === s.id ? 'text-indigo-900' : 'text-slate-800'}`}>
              {s.name}
            </h4>
            <div className="flex items-center gap-3 text-[11px] text-slate-400 mt-1">
              <span className="flex items-center gap-1"><Users className="w-3 h-3" />{s.employeeCount}</span>
              <span className="flex items-center gap-1 capitalize"><Clock className="w-3 h-3" />{s.payFrequency}</span>
            </div>
            {/* Eligibility Preview */}
            <EligibilityCriteriaCard eligibility={s.eligibility} compact />
          </motion.button>
        ))}
      </div>

      {/* Selected Structure Detail */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Main Content */}
        <div className="xl:col-span-8 space-y-6">
          {/* Eligibility Criteria Panel */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden"
          >
            <div className="flex items-center gap-3 px-6 py-4 border-b border-slate-100">
              <div className="p-2 rounded-xl bg-violet-50">
                <Shield className="w-4 h-4 text-violet-600" />
              </div>
              <div>
                <h3 className="text-[15px] text-slate-800">Eligibility Criteria</h3>
                <p className="text-[12px] text-slate-400">Who qualifies for this salary structure</p>
              </div>
            </div>
            <div className="p-6">
              <EligibilityCriteriaCard eligibility={current.eligibility} />
            </div>
          </motion.div>

          {/* Earnings */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-emerald-50">
                  <TrendingUp className="w-4 h-4 text-emerald-600" />
                </div>
                <div>
                  <h3 className="text-[15px] text-slate-800">Earnings</h3>
                  <p className="text-[12px] text-slate-400">{current.earnings.length} components</p>
                </div>
              </div>
              {isEditing && (
                <button
                  onClick={() => addComponent('earning')}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-[12px] text-emerald-600 bg-emerald-50 rounded-lg hover:bg-emerald-100 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Earning
                </button>
              )}
            </div>
            <div className="grid grid-cols-12 gap-3 px-5 py-2.5 bg-slate-50/80 text-[10px] text-slate-500 uppercase tracking-wider">
              <div className="col-span-3">Component</div>
              <div className="col-span-2">Type</div>
              <div className="col-span-2">Value</div>
              <div className="col-span-2">Based On</div>
              <div className="col-span-1 text-center">Taxable</div>
              <div className="col-span-2 text-right">Status</div>
            </div>
            <AnimatePresence>
              {current.earnings.map(comp => (
                <ComponentRow
                  key={comp.id}
                  component={comp}
                  onUpdate={updateComponent}
                  onDelete={deleteComponent}
                  isEditing={isEditing}
                />
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Deductions */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-red-50">
                  <TrendingDown className="w-4 h-4 text-red-500" />
                </div>
                <div>
                  <h3 className="text-[15px] text-slate-800">Deductions</h3>
                  <p className="text-[12px] text-slate-400">{current.deductions.length} components</p>
                </div>
              </div>
              {isEditing && (
                <button
                  onClick={() => addComponent('deduction')}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-[12px] text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Deduction
                </button>
              )}
            </div>
            <div className="grid grid-cols-12 gap-3 px-5 py-2.5 bg-slate-50/80 text-[10px] text-slate-500 uppercase tracking-wider">
              <div className="col-span-3">Component</div>
              <div className="col-span-2">Type</div>
              <div className="col-span-2">Value</div>
              <div className="col-span-2">Based On</div>
              <div className="col-span-1 text-center">Taxable</div>
              <div className="col-span-2 text-right">Status</div>
            </div>
            <AnimatePresence>
              {current.deductions.map(comp => (
                <ComponentRow
                  key={comp.id}
                  component={comp}
                  onUpdate={updateComponent}
                  onDelete={deleteComponent}
                  isEditing={isEditing}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Right Sidebar */}
        <div className="xl:col-span-4">
          <div className="sticky top-6 space-y-5">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden"
            >
              <div className="flex items-center gap-2.5 px-5 py-4 border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white">
                <div className="p-1.5 rounded-lg bg-indigo-50">
                  <Eye className="w-4 h-4 text-indigo-600" />
                </div>
                <h4 className="text-[13px] text-slate-700">Structure Summary</h4>
              </div>
              <div className="p-5 space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-slate-400">Structure Name</span>
                    <span className="text-slate-700">{current.name}</span>
                  </div>
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-slate-400">Effective From</span>
                    <span className="text-slate-700">
                      {new Date(current.effectiveDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-slate-400">Pay Frequency</span>
                    <span className="text-slate-700 capitalize">{current.payFrequency}</span>
                  </div>
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-slate-400">Employees</span>
                    <span className="text-slate-700">{current.employeeCount}</span>
                  </div>
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-slate-400">Status</span>
                    <StatusBadge status={current.status} />
                  </div>
                </div>

                {/* Eligibility Quick View */}
                <div className="border-t border-slate-100 pt-4">
                  <p className="text-[11px] text-slate-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                    <Shield className="w-3 h-3" /> Eligibility
                  </p>
                  <p className="text-[11px] text-slate-500 leading-relaxed">{current.eligibility.description}</p>
                </div>

                <div className="border-t border-slate-100 pt-4">
                  <p className="text-[11px] text-slate-400 uppercase tracking-wider mb-2.5">Components</p>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[12px]">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-sm bg-emerald-400" />
                        <span className="text-slate-600">Earnings</span>
                      </div>
                      <span className="text-slate-800">{current.earnings.filter(e => e.active).length} active</span>
                    </div>
                    <div className="flex items-center justify-between text-[12px]">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-sm bg-red-400" />
                        <span className="text-slate-600">Deductions</span>
                      </div>
                      <span className="text-slate-800">{current.deductions.filter(d => d.active).length} active</span>
                    </div>
                    <div className="flex items-center justify-between text-[12px]">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-sm bg-amber-400" />
                        <span className="text-slate-600">Taxable</span>
                      </div>
                      <span className="text-slate-800">
                        {[...current.earnings, ...current.deductions].filter(c => c.taxable && c.active).length}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl border border-slate-200/60 shadow-sm p-5"
            >
              <h4 className="text-[13px] text-slate-700 mb-3">Quick Actions</h4>
              <div className="space-y-2">
                <button className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[12px] text-slate-600 hover:bg-indigo-50 hover:text-indigo-700 transition-all">
                  <Copy className="w-4 h-4" /> Duplicate Structure
                </button>
                <button className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[12px] text-slate-600 hover:bg-slate-50 transition-all">
                  <FileText className="w-4 h-4" /> Export as PDF
                </button>
                <button className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[12px] text-red-500 hover:bg-red-50 transition-all">
                  <Trash2 className="w-4 h-4" /> Delete Structure
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
