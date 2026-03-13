import { useState, useId } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router';
import {
  ArrowLeft,
  Target,
  Building2,
  UsersRound,
  User,
  FileText,
  Link2,
  BarChart3,
  Settings2,
  UserCheck,
  Eye,
  Plus,
  Trash2,
  Calendar,
  Info,
  CheckCircle2,
  Globe,
  Lock,
  Shield,
  ChevronDown,
  Sparkles,
  Hash,
  Percent,
  Clock,
  DollarSign,
  Star,
  Layers,
  Search,
  X,
  Save,
  Send,
  AlertCircle,
  MessageSquareText,
  TrendingUp,
  Zap,
  GripVertical,
  Type,
} from 'lucide-react';
import { companyGoals, departmentGoals } from '../../data/mockData';
import { ProgressRing } from '../shared/ProgressRing';

// ========== TYPES ==========
type GoalType = 'company' | 'department' | 'team' | 'individual';
type AlignmentType = 'company-goal' | 'department-goal' | 'standalone';
type Visibility = 'public' | 'department-only' | 'private';
type CheckInFrequency = 'weekly' | 'bi-weekly' | 'monthly';
type ProgressMethod = 'manual' | 'kpi-based' | 'automatic';
type UnitType = '%' | 'count' | 'amount' | 'score' | 'hours' | 'custom';

interface KeyResult {
  id: string;
  title: string;
  metric: string;
  targetValue: string;
  currentValue: string;
  unit: UnitType;
  weight: string;
}

type QuestionResponseType = 'text' | 'rating' | 'percentage' | 'number' | 'yes-no' | 'multiple-choice';

interface ReviewQuestion {
  id: string;
  sectionTitle: string;
  description: string;
  questionText: string;
  responseType: QuestionResponseType;
  required: boolean;
}

// ========== MOCK DATA ==========
const departments = [
  { id: 'eng', name: 'Engineering', icon: '🛠️', color: 'from-indigo-500 to-violet-600', employees: 42 },
  { id: 'hr', name: 'HR', icon: '👥', color: 'from-pink-500 to-rose-600', employees: 12 },
  { id: 'mkt', name: 'Marketing', icon: '📢', color: 'from-amber-500 to-orange-600', employees: 28 },
  { id: 'sales', name: 'Sales', icon: '💰', color: 'from-emerald-500 to-teal-600', employees: 35 },
  { id: 'fin', name: 'Finance', icon: '📊', color: 'from-cyan-500 to-blue-600', employees: 18 },
  { id: 'ops', name: 'Operations', icon: '⚙️', color: 'from-slate-500 to-gray-600', employees: 22 },
];

const teams: Record<string, { id: string; name: string }[]> = {
  eng: [
    { id: 't1', name: 'Backend Team' },
    { id: 't2', name: 'Frontend Team' },
    { id: 't3', name: 'DevOps Team' },
    { id: 't4', name: 'QA Team' },
  ],
  hr: [
    { id: 't5', name: 'Recruitment' },
    { id: 't6', name: 'People Ops' },
  ],
  mkt: [
    { id: 't7', name: 'Content Team' },
    { id: 't8', name: 'Growth Team' },
    { id: 't9', name: 'Brand Team' },
  ],
  sales: [
    { id: 't10', name: 'Enterprise Sales' },
    { id: 't11', name: 'SMB Sales' },
    { id: 't12', name: 'Sales Development' },
  ],
  fin: [
    { id: 't13', name: 'Accounting' },
    { id: 't14', name: 'Financial Planning' },
  ],
  ops: [
    { id: 't15', name: 'IT Ops' },
    { id: 't16', name: 'Facilities' },
  ],
};

const employees: Record<string, { id: string; name: string; role: string }[]> = {
  eng: [
    { id: 'e1', name: 'Alex Johnson', role: 'Senior Backend Engineer' },
    { id: 'e2', name: 'Emily Rodriguez', role: 'Frontend Engineer' },
    { id: 'e3', name: 'Marcus Chen', role: 'DevOps Engineer' },
    { id: 'e4', name: 'Sarah Lee', role: 'QA Engineer' },
  ],
  hr: [
    { id: 'e5', name: 'Laura Wilson', role: 'HR Manager' },
    { id: 'e6', name: 'Tom Baker', role: 'Recruiter' },
  ],
  mkt: [
    { id: 'e7', name: 'Rachel Green', role: 'Content Marketing Manager' },
    { id: 'e8', name: 'Daniel Kim', role: 'Growth Lead' },
  ],
  sales: [
    { id: 'e9', name: 'James Wilson', role: 'Enterprise Account Executive' },
    { id: 'e10', name: 'Priya Sharma', role: 'SDR Lead' },
  ],
  fin: [
    { id: 'e11', name: 'Linda Martinez', role: 'Financial Analyst' },
    { id: 'e12', name: 'Chris Taylor', role: 'Accountant' },
  ],
  ops: [
    { id: 'e13', name: 'Kevin Brown', role: 'IT Manager' },
    { id: 'e14', name: 'Amy Foster', role: 'Facilities Lead' },
  ],
};

const reviewCycleOptions = [
  { id: 'rc-q1', name: 'Q1 2026 (Jan – Mar)' },
  { id: 'rc-q2', name: 'Q2 2026 (Apr – Jun)' },
  { id: 'rc-q3', name: 'Q3 2026 (Jul – Sep)' },
  { id: 'rc-q4', name: 'Q4 2026 (Oct – Dec)' },
  { id: 'rc-annual', name: 'Annual 2026' },
];

const ownerOptions = [
  'Sarah Chen', 'Michael Torres', 'Jessica Park', 'David Kim', 'Alex Johnson',
  'Emily Rodriguez', 'Rachel Green', 'James Wilson', 'Nina Patel',
];

const parentGoals = [
  ...companyGoals.map(g => ({ id: g.id, label: g.objective, type: 'Company' })),
  ...departmentGoals.map(g => ({ id: g.id, label: g.objective, type: 'Department' })),
];

const unitIcons: Record<UnitType, React.ReactNode> = {
  '%': <Percent className="w-3.5 h-3.5" />,
  'count': <Hash className="w-3.5 h-3.5" />,
  'amount': <DollarSign className="w-3.5 h-3.5" />,
  'score': <Star className="w-3.5 h-3.5" />,
  'hours': <Clock className="w-3.5 h-3.5" />,
  'custom': <BarChart3 className="w-3.5 h-3.5" />,
};

// ========== SUB COMPONENTS ==========

function SectionCard({ icon: Icon, title, subtitle, children, delay = 0 }: {
  icon: React.ElementType;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4, ease: 'easeOut' }}
      className="bg-white rounded-2xl border border-slate-200/60 shadow-sm shadow-slate-100/50 overflow-hidden"
    >
      <div className="flex items-center gap-3 px-6 py-4 border-b border-slate-100">
        <div className="p-2 rounded-xl bg-indigo-50">
          <Icon className="w-4 h-4 text-indigo-600" />
        </div>
        <div>
          <h3 className="text-[15px] text-slate-900">{title}</h3>
          {subtitle && <p className="text-[12px] text-slate-400 mt-0.5">{subtitle}</p>}
        </div>
      </div>
      <div className="px-6 py-5">{children}</div>
    </motion.div>
  );
}

function FormField({ label, required, helper, children }: {
  label: string;
  required?: boolean;
  helper?: string;
  children: React.ReactNode;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="block text-[13px] text-slate-700 mb-1.5">
        {label}{required && <span className="text-red-400 ml-0.5">*</span>}
      </label>
      {children}
      {helper && (
        <p className="flex items-start gap-1.5 mt-1.5 text-[11px] text-slate-400">
          <Info className="w-3 h-3 mt-0.5 flex-shrink-0" />
          {helper}
        </p>
      )}
    </div>
  );
}

const inputClass = "w-full px-3.5 py-2.5 bg-slate-50/70 border border-slate-200/80 rounded-xl text-[13px] text-slate-700 placeholder-slate-400 transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 focus:bg-white";
const selectClass = "w-full px-3.5 py-2.5 bg-slate-50/70 border border-slate-200/80 rounded-xl text-[13px] text-slate-700 transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 focus:bg-white appearance-none cursor-pointer";

// ========== MAIN COMPONENT ==========
export function CreateGoal() {
  const navigate = useNavigate();

  // Form state
  const [goalTitle, setGoalTitle] = useState('');
  const [goalType, setGoalType] = useState<GoalType>('company');
  const [description, setDescription] = useState('');
  const [reviewCycle, setReviewCycle] = useState('rc-q2');
  const [startDate, setStartDate] = useState('2026-04-01');
  const [dueDate, setDueDate] = useState('2026-06-30');
  const [weightage, setWeightage] = useState('25');

  // Scope
  const [selectedDepartments, setSelectedDepartments] = useState<string[]>([]);
  const [selectedTeamDept, setSelectedTeamDept] = useState('');
  const [selectedTeam, setSelectedTeam] = useState('');
  const [selectedEmpDept, setSelectedEmpDept] = useState('');
  const [selectedEmployee, setSelectedEmployee] = useState('');
  const [employeeSearch, setEmployeeSearch] = useState('');

  // Alignment
  const [parentGoalId, setParentGoalId] = useState('');
  const [alignmentType, setAlignmentType] = useState<AlignmentType>('standalone');

  // Key Results
  const [keyResults, setKeyResults] = useState<KeyResult[]>([
    { id: 'kr-1', title: 'Increase quarterly revenue to $12M', metric: 'Revenue', targetValue: '12000000', currentValue: '8500000', unit: 'amount', weight: '40' },
    { id: 'kr-2', title: 'Achieve 95% customer satisfaction score', metric: 'CSAT Score', targetValue: '95', currentValue: '87', unit: '%', weight: '30' },
    { id: 'kr-3', title: 'Reduce average response time to under 2 hours', metric: 'Response Time', targetValue: '2', currentValue: '4.5', unit: 'hours', weight: '30' },
  ]);

  // Review Questions
  const [reviewQuestions, setReviewQuestions] = useState<ReviewQuestion[]>([
    {
      id: 'rq-1',
      sectionTitle: 'Strengths',
      description: 'Highlight your key strengths this quarter',
      questionText: 'What are your key strengths demonstrated this quarter? List specific examples...',
      responseType: 'text',
      required: true,
    },
    {
      id: 'rq-2',
      sectionTitle: 'Areas of Improvement',
      description: 'Identify areas where you want to grow',
      questionText: 'What areas would you like to improve? What steps will you take?',
      responseType: 'text',
      required: true,
    },
    {
      id: 'rq-3',
      sectionTitle: 'Self Rating',
      description: 'Rate your overall performance',
      questionText: 'How would you rate your overall performance this quarter?',
      responseType: 'rating',
      required: true,
    },
  ]);

  // Settings
  const [visibility, setVisibility] = useState<Visibility>('public');
  const [approvalRequired, setApprovalRequired] = useState(true);
  const [checkInFrequency, setCheckInFrequency] = useState<CheckInFrequency>('bi-weekly');
  const [progressMethod, setProgressMethod] = useState<ProgressMethod>('manual');

  // Owner
  const [goalOwner, setGoalOwner] = useState('Sarah Chen');
  const [reportingManager, setReportingManager] = useState('Michael Torres');
  const [reviewer, setReviewer] = useState('David Kim');

  // Submission state
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // ========== HANDLERS ==========
  const addKeyResult = () => {
    setKeyResults(prev => [
      ...prev,
      {
        id: `kr-${Date.now()}`,
        title: '',
        metric: '',
        targetValue: '',
        currentValue: '0',
        unit: '%',
        weight: '',
      },
    ]);
  };

  const updateKeyResult = (id: string, field: keyof KeyResult, value: string) => {
    setKeyResults(prev => prev.map(kr => kr.id === id ? { ...kr, [field]: value } : kr));
  };

  const removeKeyResult = (id: string) => {
    if (keyResults.length <= 1) return;
    setKeyResults(prev => prev.filter(kr => kr.id !== id));
  };

  const toggleDepartment = (deptId: string) => {
    setSelectedDepartments(prev =>
      prev.includes(deptId) ? prev.filter(d => d !== deptId) : [...prev, deptId]
    );
  };

  const addReviewQuestion = () => {
    setReviewQuestions(prev => [
      ...prev,
      {
        id: `rq-${Date.now()}`,
        sectionTitle: '',
        description: '',
        questionText: '',
        responseType: 'text',
        required: false,
      },
    ]);
  };

  const updateReviewQuestion = (id: string, field: keyof ReviewQuestion, value: string | boolean) => {
    setReviewQuestions(prev => prev.map(q => q.id === id ? { ...q, [field]: value } : q));
  };

  const removeReviewQuestion = (id: string) => {
    if (reviewQuestions.length <= 1) return;
    setReviewQuestions(prev => prev.filter(q => q.id !== id));
  };

  const handleSave = (isDraft: boolean) => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setShowSuccess(true);
      setTimeout(() => {
        navigate('/performance/goals');
      }, 1800);
    }, 1200);
  };

  // ========== DERIVED ==========
  const goalTypeConfig: Record<GoalType, { label: string; icon: React.ElementType; color: string; bg: string }> = {
    company: { label: 'Company Goal', icon: Globe, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    department: { label: 'Department Goal', icon: Building2, color: 'text-violet-600', bg: 'bg-violet-50' },
    team: { label: 'Team Goal', icon: UsersRound, color: 'text-cyan-600', bg: 'bg-cyan-50' },
    individual: { label: 'Individual Goal', icon: User, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  };

  const selectedDeptNames = selectedDepartments.map(id => departments.find(d => d.id === id)?.name || '');
  const selectedTeamName = selectedTeamDept ? (teams[selectedTeamDept]?.find(t => t.id === selectedTeam)?.name || '') : '';
  const selectedEmpName = selectedEmpDept ? (employees[selectedEmpDept]?.find(e => e.id === selectedEmployee)?.name || '') : '';
  const parentGoalName = parentGoals.find(p => p.id === parentGoalId)?.label || '';
  const totalKrWeight = keyResults.reduce((s, kr) => s + (Number(kr.weight) || 0), 0);

  // Success overlay
  if (showSuccess) {
    return (
      <div className="flex items-center justify-center min-h-[70vh]">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          className="text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 400, damping: 20 }}
            className="w-20 h-20 bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-lg shadow-emerald-100/50"
          >
            <CheckCircle2 className="w-10 h-10 text-emerald-500" />
          </motion.div>
          <h2 className="text-slate-900 mb-2">Goal Created Successfully!</h2>
          <p className="text-sm text-slate-500">Redirecting to Company Goals...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-12">
      {/* ========== HEADER ========== */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="flex items-start gap-4"
      >
        <button
          onClick={() => navigate('/performance/goals')}
          className="p-2.5 rounded-xl hover:bg-white border border-transparent hover:border-slate-200/60 transition-all mt-0.5 hover:shadow-sm"
        >
          <ArrowLeft className="w-5 h-5 text-slate-400" />
        </button>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-indigo-500" />
            <span className="text-[11px] text-indigo-600 tracking-wider uppercase">Performance &middot; Goals & OKRs</span>
          </div>
          <h1 className="text-slate-900 tracking-tight">Create New Goal</h1>
          <p className="text-sm text-slate-500 mt-1">Define objectives, key results, and assign ownership for a new goal</p>
        </div>
        <div className="flex items-center gap-2.5 mt-1">
          <button
            onClick={() => navigate('/performance/goals')}
            className="px-4 py-2.5 text-[13px] text-slate-500 border border-slate-200/80 rounded-xl hover:bg-slate-50 transition-all"
          >
            Cancel
          </button>
          <button
            onClick={() => handleSave(true)}
            disabled={isSaving}
            className="flex items-center gap-2 px-4 py-2.5 text-[13px] text-slate-700 bg-white border border-slate-200/80 rounded-xl hover:bg-slate-50 transition-all shadow-sm disabled:opacity-50"
          >
            <Save className="w-3.5 h-3.5" /> Save Draft
          </button>
          <button
            onClick={() => handleSave(false)}
            disabled={isSaving || !goalTitle.trim()}
            className="flex items-center gap-2 px-5 py-2.5 text-[13px] text-white bg-emerald-500 rounded-xl hover:bg-emerald-600 transition-all shadow-md shadow-emerald-200/50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-3.5 h-3.5" /> Create Goal
          </button>
        </div>
      </motion.div>

      {/* ========== 2-COLUMN LAYOUT ========== */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* ===== LEFT COLUMN: FORM ===== */}
        <div className="xl:col-span-8 space-y-6">

          {/* ===== SECTION 1: GOAL DETAILS ===== */}
          <SectionCard icon={Target} title="Goal Details" subtitle="Define the core objective and timeline" delay={0.05}>
            <div className="space-y-5">
              {/* Goal Title */}
              <FormField label="Goal Title" required helper="Write a clear, measurable objective statement">
                <input
                  type="text"
                  value={goalTitle}
                  onChange={e => setGoalTitle(e.target.value)}
                  placeholder="e.g., Increase Annual Revenue by 40%"
                  className={inputClass}
                />
              </FormField>

              {/* Goal Type */}
              <FormField label="Goal Type" required helper="Determines the scope and visibility of the goal">
                <div className="grid grid-cols-4 gap-2.5">
                  {(Object.entries(goalTypeConfig) as [GoalType, typeof goalTypeConfig[GoalType]][]).map(([type, config]) => {
                    const isActive = goalType === type;
                    return (
                      <button
                        key={type}
                        onClick={() => {
                          setGoalType(type);
                          setSelectedDepartments([]);
                          setSelectedTeamDept('');
                          setSelectedTeam('');
                          setSelectedEmpDept('');
                          setSelectedEmployee('');
                        }}
                        className={`relative flex flex-col items-center gap-2 py-4 px-3 rounded-xl border-2 transition-all duration-200 ${
                          isActive
                            ? 'border-indigo-500 bg-indigo-50/50 shadow-md shadow-indigo-100/50'
                            : 'border-slate-200/80 bg-slate-50/40 hover:border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        <div className={`p-2 rounded-lg ${isActive ? config.bg : 'bg-slate-100'}`}>
                          <config.icon className={`w-4 h-4 ${isActive ? config.color : 'text-slate-400'}`} />
                        </div>
                        <span className={`text-[12px] ${isActive ? 'text-indigo-700' : 'text-slate-500'}`}>
                          {config.label}
                        </span>
                        {isActive && (
                          <motion.div
                            layoutId="goalTypeIndicator"
                            className="absolute top-2 right-2 w-2 h-2 rounded-full bg-indigo-500"
                            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </FormField>

              {/* Description */}
              <FormField label="Description" helper="Provide context and reasoning behind this goal">
                <textarea
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  placeholder="Describe the purpose, expected impact, and success criteria for this goal..."
                  rows={3}
                  className={`${inputClass} resize-none`}
                />
              </FormField>

              {/* Row: Review Cycle + Weightage */}
              <div className="grid grid-cols-3 gap-4">
                <FormField label="Review Cycle" required>
                  <div className="relative">
                    <select
                      value={reviewCycle}
                      onChange={e => setReviewCycle(e.target.value)}
                      className={selectClass}
                    >
                      {reviewCycleOptions.map(rc => (
                        <option key={rc.id} value={rc.id}>{rc.name}</option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                </FormField>
                <FormField label="Start Date" required>
                  <input
                    type="date"
                    value={startDate}
                    onChange={e => setStartDate(e.target.value)}
                    className={inputClass}
                  />
                </FormField>
                <FormField label="Due Date" required>
                  <input
                    type="date"
                    value={dueDate}
                    onChange={e => setDueDate(e.target.value)}
                    className={inputClass}
                  />
                </FormField>
              </div>

              {/* Weightage */}
              <FormField label="Weightage" helper="Relative importance of this goal (1–100)">
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min={1}
                    max={100}
                    value={Number(weightage)}
                    onChange={e => setWeightage(e.target.value)}
                    className="flex-1 h-2 bg-slate-200 rounded-full appearance-none cursor-pointer accent-indigo-600"
                  />
                  <div className="w-14 h-10 flex items-center justify-center bg-indigo-50 rounded-xl text-[15px] text-indigo-700 tabular-nums">
                    {weightage}%
                  </div>
                </div>
              </FormField>
            </div>
          </SectionCard>

          {/* ===== SECTION 2: GOAL SCOPE / ASSIGNMENT ===== */}
          <SectionCard icon={Layers} title="Goal Scope & Assignment" subtitle="Define who this goal applies to" delay={0.1}>
            <AnimatePresence mode="wait">
              {/* Company Goal */}
              {goalType === 'company' && (
                <motion.div
                  key="scope-company"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="flex items-center gap-4 p-5 bg-gradient-to-r from-indigo-50/80 to-violet-50/80 rounded-xl border border-indigo-100"
                >
                  <div className="p-3 bg-white rounded-xl shadow-sm">
                    <Globe className="w-6 h-6 text-indigo-600" />
                  </div>
                  <div>
                    <p className="text-sm text-indigo-800">Organization-Wide Goal</p>
                    <p className="text-[12px] text-indigo-500 mt-0.5">
                      This goal will apply across the entire organization and be visible to all departments.
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Department Goal */}
              {goalType === 'department' && (
                <motion.div
                  key="scope-department"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-4"
                >
                  <div className="p-4 bg-gradient-to-r from-violet-50 to-purple-50 rounded-xl border border-violet-200/60">
                    <div className="flex items-center gap-2 mb-1">
                      <Building2 className="w-4 h-4 text-violet-600" />
                      <span className="text-sm text-violet-800">Select Target Departments</span>
                    </div>
                    <p className="text-[12px] text-violet-500">
                      Choose one or more departments this goal is being created for.
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    {departments.map(dept => {
                      const isSelected = selectedDepartments.includes(dept.id);
                      return (
                        <button
                          key={dept.id}
                          onClick={() => toggleDepartment(dept.id)}
                          className={`relative flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                            isSelected
                              ? 'border-violet-500 bg-violet-50/50 shadow-md shadow-violet-100/50'
                              : 'border-slate-200/80 bg-white hover:border-slate-300 hover:shadow-sm'
                          }`}
                        >
                          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${dept.color} flex items-center justify-center text-lg shadow-sm`}>
                            {dept.icon}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className={`text-[13px] ${isSelected ? 'text-violet-800' : 'text-slate-700'}`}>
                              {dept.name}
                            </p>
                            <p className="text-[11px] text-slate-400">{dept.employees} employees</p>
                          </div>
                          {isSelected && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="absolute top-2 right-2"
                            >
                              <CheckCircle2 className="w-5 h-5 text-violet-600" />
                            </motion.div>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {selectedDepartments.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="flex flex-wrap gap-2 pt-1"
                    >
                      {selectedDepartments.map(id => {
                        const dept = departments.find(d => d.id === id);
                        return dept ? (
                          <span
                            key={id}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-violet-100 text-violet-700 rounded-lg text-[12px]"
                          >
                            {dept.icon} {dept.name}
                            <button onClick={() => toggleDepartment(id)} className="hover:text-violet-900 transition-colors">
                              <X className="w-3 h-3" />
                            </button>
                          </span>
                        ) : null;
                      })}
                    </motion.div>
                  )}
                </motion.div>
              )}

              {/* Team Goal */}
              {goalType === 'team' && (
                <motion.div
                  key="scope-team"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-2 gap-4">
                    <FormField label="Department" required>
                      <div className="relative">
                        <select
                          value={selectedTeamDept}
                          onChange={e => { setSelectedTeamDept(e.target.value); setSelectedTeam(''); }}
                          className={selectClass}
                        >
                          <option value="">Select Department</option>
                          {departments.map(d => (
                            <option key={d.id} value={d.id}>{d.name}</option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                      </div>
                    </FormField>
                    <FormField label="Team" required>
                      <div className="relative">
                        <select
                          value={selectedTeam}
                          onChange={e => setSelectedTeam(e.target.value)}
                          className={selectClass}
                          disabled={!selectedTeamDept}
                        >
                          <option value="">Select Team</option>
                          {selectedTeamDept && teams[selectedTeamDept]?.map(t => (
                            <option key={t.id} value={t.id}>{t.name}</option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                      </div>
                    </FormField>
                  </div>
                </motion.div>
              )}

              {/* Individual Goal */}
              {goalType === 'individual' && (
                <motion.div
                  key="scope-individual"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-2 gap-4">
                    <FormField label="Department" required>
                      <div className="relative">
                        <select
                          value={selectedEmpDept}
                          onChange={e => { setSelectedEmpDept(e.target.value); setSelectedEmployee(''); }}
                          className={selectClass}
                        >
                          <option value="">Select Department</option>
                          {departments.map(d => (
                            <option key={d.id} value={d.id}>{d.name}</option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                      </div>
                    </FormField>
                    <FormField label="Employee" required>
                      <div className="relative">
                        <select
                          value={selectedEmployee}
                          onChange={e => setSelectedEmployee(e.target.value)}
                          className={selectClass}
                          disabled={!selectedEmpDept}
                        >
                          <option value="">Select Employee</option>
                          {selectedEmpDept && employees[selectedEmpDept]?.map(e => (
                            <option key={e.id} value={e.id}>{e.name} — {e.role}</option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                      </div>
                    </FormField>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </SectionCard>

          {/* ===== SECTION 3: GOAL ALIGNMENT ===== */}
          <SectionCard icon={Link2} title="Goal Alignment" subtitle="Link this goal to a parent objective" delay={0.15}>
            <div className="grid grid-cols-2 gap-4">
              <FormField label="Parent Goal" helper="Optional — align to an existing higher-level goal">
                <div className="relative">
                  <select
                    value={parentGoalId}
                    onChange={e => setParentGoalId(e.target.value)}
                    className={selectClass}
                  >
                    <option value="">None (Standalone)</option>
                    {parentGoals.map(pg => (
                      <option key={pg.id} value={pg.id}>[{pg.type}] {pg.label}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </FormField>
              <FormField label="Alignment Type" required>
                <div className="relative">
                  <select
                    value={alignmentType}
                    onChange={e => setAlignmentType(e.target.value as AlignmentType)}
                    className={selectClass}
                  >
                    <option value="company-goal">Linked to Company Goal</option>
                    <option value="department-goal">Linked to Department Goal</option>
                    <option value="standalone">Standalone Goal</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </FormField>
            </div>
          </SectionCard>

          {/* ===== SECTION 4: KEY RESULTS ===== */}
          <SectionCard icon={BarChart3} title="Key Results" subtitle={`${keyResults.length} key results defined · Total weight: ${totalKrWeight}%`} delay={0.2}>
            <div className="space-y-4">
              {totalKrWeight !== 100 && totalKrWeight > 0 && (
                <div className="flex items-center gap-2 p-3 bg-amber-50 border border-amber-200/60 rounded-xl text-[12px] text-amber-700">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  Total KR weight is {totalKrWeight}%. It should ideally sum to 100%.
                </div>
              )}

              <AnimatePresence>
                {keyResults.map((kr, index) => (
                  <motion.div
                    key={kr.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                    transition={{ duration: 0.3 }}
                    className="relative bg-slate-50/70 border border-slate-200/60 rounded-xl p-5"
                  >
                    {/* KR header */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <span className="w-7 h-7 rounded-lg bg-indigo-100 flex items-center justify-center text-[11px] text-indigo-700 tabular-nums">
                          {index + 1}
                        </span>
                        <span className="text-[12px] text-slate-500">Key Result</span>
                      </div>
                      <button
                        onClick={() => removeKeyResult(kr.id)}
                        disabled={keyResults.length <= 1}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* KR Title */}
                    <div className="mb-3">
                      <input
                        type="text"
                        value={kr.title}
                        onChange={e => updateKeyResult(kr.id, 'title', e.target.value)}
                        placeholder="Key Result title..."
                        className={inputClass}
                      />
                    </div>

                    {/* KR Fields Grid */}
                    <div className="grid grid-cols-5 gap-3">
                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">KPI / Metric</label>
                        <input
                          type="text"
                          value={kr.metric}
                          onChange={e => updateKeyResult(kr.id, 'metric', e.target.value)}
                          placeholder="Metric"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">Target Value</label>
                        <input
                          type="text"
                          value={kr.targetValue}
                          onChange={e => updateKeyResult(kr.id, 'targetValue', e.target.value)}
                          placeholder="Target"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">Current Value</label>
                        <input
                          type="text"
                          value={kr.currentValue}
                          onChange={e => updateKeyResult(kr.id, 'currentValue', e.target.value)}
                          placeholder="Current"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">Unit</label>
                        <div className="relative">
                          <select
                            value={kr.unit}
                            onChange={e => updateKeyResult(kr.id, 'unit', e.target.value)}
                            className={selectClass}
                          >
                            <option value="%">Percentage (%)</option>
                            <option value="count">Count (#)</option>
                            <option value="amount">Amount ($)</option>
                            <option value="score">Score</option>
                            <option value="hours">Hours</option>
                            <option value="custom">Custom</option>
                          </select>
                          <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">Weight (%)</label>
                        <input
                          type="number"
                          value={kr.weight}
                          onChange={e => updateKeyResult(kr.id, 'weight', e.target.value)}
                          placeholder="0"
                          min={0}
                          max={100}
                          className={inputClass}
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Add Key Result Button */}
              <button
                onClick={addKeyResult}
                className="w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-slate-200 rounded-xl text-[13px] text-slate-500 hover:border-indigo-300 hover:text-indigo-600 hover:bg-indigo-50/30 transition-all"
              >
                <Plus className="w-4 h-4" /> Add Key Result
              </button>
            </div>
          </SectionCard>

          {/* ===== SECTION 5: REVIEW QUESTIONS ===== */}
          <SectionCard icon={MessageSquareText} title="Review Questions" subtitle={`${reviewQuestions.length} questions defined — Employees will respond during review`} delay={0.23}>
            <div className="space-y-4">
              {/* Info banner */}
              <div className="flex items-start gap-3 p-3.5 bg-gradient-to-r from-blue-50/80 to-indigo-50/80 rounded-xl border border-blue-100/60">
                <Info className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-[12px] text-blue-700">Add questions that employees will answer during their goal review. Choose the response type for each question — text answer, star rating, percentage, numeric value, yes/no, or multiple choice.</p>
                </div>
              </div>

              <AnimatePresence>
                {reviewQuestions.map((q, index) => {
                  const responseTypeConfig: Record<QuestionResponseType, { label: string; icon: React.ElementType; color: string; bg: string; preview: React.ReactNode }> = {
                    'text': { label: 'Text Answer', icon: Type, color: 'text-blue-600', bg: 'bg-blue-50', preview: (
                      <div className="mt-3 p-3.5 bg-white rounded-xl border border-slate-200/60 min-h-[72px]">
                        <p className="text-[12px] text-slate-300 italic">{q.questionText || 'Employee will write their answer here...'}</p>
                      </div>
                    )},
                    'rating': { label: 'Star Rating', icon: Star, color: 'text-amber-600', bg: 'bg-amber-50', preview: (
                      <div className="mt-3 p-3.5 bg-white rounded-xl border border-slate-200/60">
                        <p className="text-[12px] text-slate-500 mb-2.5">{q.questionText || 'Rate your performance'}</p>
                        <div className="flex items-center gap-1.5">
                          {[1,2,3,4,5].map(s => (
                            <Star key={s} className="w-6 h-6 text-slate-200" />
                          ))}
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-[10px] text-amber-500">Needs work</span>
                          <span className="text-[10px] text-emerald-500">Excellent</span>
                        </div>
                      </div>
                    )},
                    'percentage': { label: 'Percentage', icon: Percent, color: 'text-violet-600', bg: 'bg-violet-50', preview: (
                      <div className="mt-3 p-3.5 bg-white rounded-xl border border-slate-200/60">
                        <p className="text-[12px] text-slate-500 mb-2.5">{q.questionText || 'Set your completion percentage'}</p>
                        <div className="flex items-center gap-3">
                          <div className="flex-1 h-2 bg-slate-100 rounded-full">
                            <div className="h-2 bg-violet-400 rounded-full w-0" />
                          </div>
                          <span className="text-[13px] text-slate-400 tabular-nums">0%</span>
                        </div>
                      </div>
                    )},
                    'number': { label: 'Numeric Value', icon: Hash, color: 'text-cyan-600', bg: 'bg-cyan-50', preview: (
                      <div className="mt-3 p-3.5 bg-white rounded-xl border border-slate-200/60">
                        <p className="text-[12px] text-slate-500 mb-2">{q.questionText || 'Enter a numeric value'}</p>
                        <div className="w-32 h-9 bg-slate-50 rounded-lg border border-slate-200/60 flex items-center px-3">
                          <span className="text-[12px] text-slate-300">0</span>
                        </div>
                      </div>
                    )},
                    'yes-no': { label: 'Yes / No', icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50', preview: (
                      <div className="mt-3 p-3.5 bg-white rounded-xl border border-slate-200/60">
                        <p className="text-[12px] text-slate-500 mb-2.5">{q.questionText || 'Yes or No question'}</p>
                        <div className="flex items-center gap-2.5">
                          <div className="px-4 py-1.5 rounded-lg border border-slate-200/60 text-[12px] text-slate-400">Yes</div>
                          <div className="px-4 py-1.5 rounded-lg border border-slate-200/60 text-[12px] text-slate-400">No</div>
                        </div>
                      </div>
                    )},
                    'multiple-choice': { label: 'Multiple Choice', icon: Layers, color: 'text-pink-600', bg: 'bg-pink-50', preview: (
                      <div className="mt-3 p-3.5 bg-white rounded-xl border border-slate-200/60">
                        <p className="text-[12px] text-slate-500 mb-2.5">{q.questionText || 'Select an option'}</p>
                        <div className="space-y-1.5">
                          {['Option A', 'Option B', 'Option C'].map(opt => (
                            <div key={opt} className="flex items-center gap-2">
                              <div className="w-3.5 h-3.5 rounded-full border-2 border-slate-200" />
                              <span className="text-[12px] text-slate-400">{opt}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )},
                  };

                  const currentType = responseTypeConfig[q.responseType];

                  return (
                    <motion.div
                      key={q.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                      transition={{ duration: 0.3 }}
                      className="relative bg-slate-50/70 border border-slate-200/60 rounded-xl overflow-hidden"
                    >
                      {/* Question header */}
                      <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200/40">
                        <div className="flex items-center gap-2.5">
                          <GripVertical className="w-4 h-4 text-slate-300 cursor-grab" />
                          <span className="w-7 h-7 rounded-lg bg-indigo-100 flex items-center justify-center text-[11px] text-indigo-700 tabular-nums">
                            {index + 1}
                          </span>
                          <div className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] ${currentType.bg} ${currentType.color}`}>
                            <currentType.icon className="w-3 h-3" />
                            {currentType.label}
                          </div>
                          {q.required && (
                            <span className="text-[10px] text-red-400 bg-red-50 px-1.5 py-0.5 rounded">Required</span>
                          )}
                        </div>
                        <button
                          onClick={() => removeReviewQuestion(q.id)}
                          disabled={reviewQuestions.length <= 1}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="px-5 py-4 space-y-3.5">
                        {/* Section Title + Description */}
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[11px] text-slate-400 mb-1">Section Title</label>
                            <input
                              type="text"
                              value={q.sectionTitle}
                              onChange={e => updateReviewQuestion(q.id, 'sectionTitle', e.target.value)}
                              placeholder="e.g., Strengths, Self Rating"
                              className={inputClass}
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] text-slate-400 mb-1">Description</label>
                            <input
                              type="text"
                              value={q.description}
                              onChange={e => updateReviewQuestion(q.id, 'description', e.target.value)}
                              placeholder="Brief helper text for the employee"
                              className={inputClass}
                            />
                          </div>
                        </div>

                        {/* Question Text */}
                        <div>
                          <label className="block text-[11px] text-slate-400 mb-1">Question Text</label>
                          <input
                            type="text"
                            value={q.questionText}
                            onChange={e => updateReviewQuestion(q.id, 'questionText', e.target.value)}
                            placeholder="The actual question employees will see..."
                            className={inputClass}
                          />
                        </div>

                        {/* Response Type + Required */}
                        <div className="flex items-end gap-3">
                          <div className="flex-1">
                            <label className="block text-[11px] text-slate-400 mb-1">Response Type</label>
                            <div className="grid grid-cols-6 gap-1.5">
                              {(Object.entries(responseTypeConfig) as [QuestionResponseType, typeof responseTypeConfig[QuestionResponseType]][]).map(([type, config]) => {
                                const isActive = q.responseType === type;
                                return (
                                  <button
                                    key={type}
                                    onClick={() => updateReviewQuestion(q.id, 'responseType', type)}
                                    className={`flex flex-col items-center gap-1 py-2 px-1.5 rounded-lg border transition-all text-center ${
                                      isActive
                                        ? `border-indigo-400 ${config.bg} shadow-sm`
                                        : 'border-slate-200/60 bg-white hover:border-slate-300'
                                    }`}
                                  >
                                    <config.icon className={`w-3.5 h-3.5 ${isActive ? config.color : 'text-slate-400'}`} />
                                    <span className={`text-[9px] leading-tight ${isActive ? config.color : 'text-slate-400'}`}>
                                      {config.label}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                          <button
                            onClick={() => updateReviewQuestion(q.id, 'required', !q.required)}
                            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg border text-[11px] transition-all whitespace-nowrap mb-[1px] ${
                              q.required
                                ? 'border-red-200 bg-red-50 text-red-600'
                                : 'border-slate-200/60 bg-white text-slate-400 hover:border-slate-300'
                            }`}
                          >
                            <AlertCircle className="w-3 h-3" />
                            {q.required ? 'Required' : 'Optional'}
                          </button>
                        </div>

                        {/* Live preview of the question */}
                        <div className="pt-1">
                          <p className="text-[10px] text-slate-300 uppercase tracking-wider mb-1.5">Preview</p>
                          <div className="bg-gradient-to-b from-slate-50/50 to-white rounded-xl border border-slate-100/80 p-4">
                            <div className="flex items-center gap-2.5 mb-1">
                              <div className={`w-8 h-8 rounded-lg ${currentType.bg} flex items-center justify-center`}>
                                <currentType.icon className={`w-4 h-4 ${currentType.color}`} />
                              </div>
                              <div>
                                <p className="text-[13px] text-slate-800">{q.sectionTitle || 'Section Title'}</p>
                                <p className="text-[11px] text-slate-400">{q.description || 'Description text'}</p>
                              </div>
                            </div>
                            {currentType.preview}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>

              {/* Add Question Button */}
              <button
                onClick={addReviewQuestion}
                className="w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-slate-200 rounded-xl text-[13px] text-slate-500 hover:border-indigo-300 hover:text-indigo-600 hover:bg-indigo-50/30 transition-all"
              >
                <Plus className="w-4 h-4" /> Add Review Question
              </button>
            </div>
          </SectionCard>

          {/* ===== SECTION 6: GOAL SETTINGS ===== */}
          <SectionCard icon={Settings2} title="Goal Settings" subtitle="Configure visibility, check-ins, and progress tracking" delay={0.25}>
            <div className="space-y-5">
              {/* Visibility */}
              <FormField label="Visibility" helper="Controls who can view this goal">
                <div className="grid grid-cols-3 gap-2.5">
                  {([
                    { value: 'public' as Visibility, label: 'Public', icon: Globe, desc: 'Everyone' },
                    { value: 'department-only' as Visibility, label: 'Department Only', icon: Shield, desc: 'Same dept' },
                    { value: 'private' as Visibility, label: 'Private', icon: Lock, desc: 'Owner only' },
                  ]).map(opt => (
                    <button
                      key={opt.value}
                      onClick={() => setVisibility(opt.value)}
                      className={`flex items-center gap-3 p-3.5 rounded-xl border-2 transition-all text-left ${
                        visibility === opt.value
                          ? 'border-indigo-500 bg-indigo-50/50'
                          : 'border-slate-200/80 hover:border-slate-300'
                      }`}
                    >
                      <opt.icon className={`w-4 h-4 ${visibility === opt.value ? 'text-indigo-600' : 'text-slate-400'}`} />
                      <div>
                        <p className={`text-[12px] ${visibility === opt.value ? 'text-indigo-700' : 'text-slate-600'}`}>{opt.label}</p>
                        <p className="text-[10px] text-slate-400">{opt.desc}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </FormField>

              {/* Approval Required */}
              <div className="flex items-center justify-between p-4 bg-slate-50/70 rounded-xl border border-slate-200/60">
                <div>
                  <p className="text-[13px] text-slate-700">Approval Required</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">Goal needs manager approval before activation</p>
                </div>
                <button
                  onClick={() => setApprovalRequired(!approvalRequired)}
                  className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${
                    approvalRequired ? 'bg-emerald-500' : 'bg-slate-300'
                  }`}
                >
                  <motion.div
                    className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm"
                    animate={{ left: approvalRequired ? 22 : 2 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                  />
                </button>
              </div>

              {/* Row: Check-in + Progress */}
              <div className="grid grid-cols-2 gap-4">
                <FormField label="Check-in Frequency" helper="How often progress updates are expected">
                  <div className="relative">
                    <select
                      value={checkInFrequency}
                      onChange={e => setCheckInFrequency(e.target.value as CheckInFrequency)}
                      className={selectClass}
                    >
                      <option value="weekly">Weekly</option>
                      <option value="bi-weekly">Bi-weekly</option>
                      <option value="monthly">Monthly</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                </FormField>
                <FormField label="Progress Update Method" helper="How progress is calculated">
                  <div className="relative">
                    <select
                      value={progressMethod}
                      onChange={e => setProgressMethod(e.target.value as ProgressMethod)}
                      className={selectClass}
                    >
                      <option value="manual">Manual</option>
                      <option value="kpi-based">KPI-based</option>
                      <option value="automatic">Automatic</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                </FormField>
              </div>
            </div>
          </SectionCard>

          {/* ===== SECTION 7: OWNER / RESPONSIBLE PERSON ===== */}
          <SectionCard icon={UserCheck} title="Owner & Responsibility" subtitle="Assign goal ownership and reviewers" delay={0.3}>
            <div className="grid grid-cols-3 gap-4">
              <FormField label="Goal Owner" required helper="Primary person accountable">
                <div className="relative">
                  <select value={goalOwner} onChange={e => setGoalOwner(e.target.value)} className={selectClass}>
                    {ownerOptions.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </FormField>
              <FormField label="Reporting Manager" helper="Receives progress updates">
                <div className="relative">
                  <select value={reportingManager} onChange={e => setReportingManager(e.target.value)} className={selectClass}>
                    {ownerOptions.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </FormField>
              <FormField label="Reviewer" helper="Reviews and approves the goal">
                <div className="relative">
                  <select value={reviewer} onChange={e => setReviewer(e.target.value)} className={selectClass}>
                    {ownerOptions.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </FormField>
            </div>
          </SectionCard>

          {/* Bottom Actions (mobile) */}
          <div className="xl:hidden flex items-center gap-3 pt-2">
            <button
              onClick={() => navigate('/performance/goals')}
              className="px-5 py-3 text-[13px] text-slate-500 border border-slate-200/80 rounded-xl hover:bg-slate-50 transition-all flex-1"
            >
              Cancel
            </button>
            <button
              onClick={() => handleSave(true)}
              className="flex items-center justify-center gap-2 px-5 py-3 text-[13px] text-slate-700 bg-white border border-slate-200/80 rounded-xl hover:bg-slate-50 transition-all shadow-sm flex-1"
            >
              <Save className="w-4 h-4" /> Save Draft
            </button>
            <button
              onClick={() => handleSave(false)}
              disabled={!goalTitle.trim()}
              className="flex items-center justify-center gap-2 px-5 py-3 text-[13px] text-white bg-emerald-500 rounded-xl hover:bg-emerald-600 transition-all shadow-md shadow-emerald-200/50 disabled:opacity-50 flex-1"
            >
              <Send className="w-4 h-4" /> Create Goal
            </button>
          </div>
        </div>

        {/* ===== RIGHT COLUMN: LIVE PREVIEW ===== */}
        <div className="xl:col-span-4">
          <div className="sticky top-6 space-y-5">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.45 }}
              className="bg-white rounded-2xl border border-slate-200/60 shadow-sm shadow-slate-100/50 overflow-hidden"
            >
              {/* Preview Header */}
              <div className="flex items-center gap-2.5 px-5 py-4 border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white">
                <div className="p-1.5 rounded-lg bg-indigo-50">
                  <Eye className="w-4 h-4 text-indigo-600" />
                </div>
                <h4 className="text-[13px] text-slate-700">Live Preview</h4>
                <span className="ml-auto text-[10px] text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md">Real-time</span>
              </div>

              <div className="p-5 space-y-5">
                {/* Goal Type Badge */}
                <div className="flex items-center gap-2">
                  {(() => {
                    const config = goalTypeConfig[goalType];
                    return (
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] ${config.bg} ${config.color}`}>
                        <config.icon className="w-3.5 h-3.5" />
                        {config.label}
                      </span>
                    );
                  })()}
                  {approvalRequired && (
                    <span className="text-[10px] text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md">Approval Required</span>
                  )}
                </div>

                {/* Goal Title */}
                <div>
                  <h3 className="text-slate-900 leading-snug">
                    {goalTitle || <span className="text-slate-300 italic">Untitled Goal</span>}
                  </h3>
                  {description && (
                    <p className="text-[12px] text-slate-400 mt-1.5 line-clamp-2">{description}</p>
                  )}
                </div>

                {/* Scope Info */}
                {goalType === 'department' && selectedDepartments.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {selectedDeptNames.map(name => (
                      <span key={name} className="text-[11px] bg-violet-50 text-violet-600 px-2 py-0.5 rounded-md">
                        {name}
                      </span>
                    ))}
                  </div>
                )}
                {goalType === 'team' && selectedTeamName && (
                  <span className="text-[11px] bg-cyan-50 text-cyan-600 px-2 py-0.5 rounded-md">{selectedTeamName}</span>
                )}
                {goalType === 'individual' && selectedEmpName && (
                  <span className="text-[11px] bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-md">{selectedEmpName}</span>
                )}

                {/* Divider */}
                <div className="border-t border-slate-100" />

                {/* Progress Ring */}
                <div className="flex items-center justify-center py-2">
                  <ProgressRing value={0} size={72} strokeWidth={5} />
                </div>

                {/* Key Results Summary */}
                {keyResults.filter(kr => kr.title).length > 0 && (
                  <div>
                    <p className="text-[11px] text-slate-400 uppercase tracking-wider mb-2.5">
                      Key Results ({keyResults.filter(kr => kr.title).length})
                    </p>
                    <div className="space-y-2">
                      {keyResults.filter(kr => kr.title).map((kr, i) => (
                        <div key={kr.id} className="flex items-start gap-2.5 p-2.5 bg-slate-50/70 rounded-lg">
                          <span className="w-5 h-5 rounded flex items-center justify-center bg-indigo-100 text-[10px] text-indigo-600 flex-shrink-0 mt-0.5 tabular-nums">
                            {i + 1}
                          </span>
                          <div className="flex-1 min-w-0">
                            <p className="text-[12px] text-slate-700 leading-snug truncate">{kr.title}</p>
                            <div className="flex items-center gap-2 mt-1">
                              {kr.targetValue && (
                                <span className="text-[10px] text-slate-400">
                                  Target: {kr.targetValue}{kr.unit === '%' ? '%' : kr.unit === 'amount' ? ' $' : ` ${kr.unit}`}
                                </span>
                              )}
                              {kr.weight && (
                                <span className="text-[10px] text-indigo-500 bg-indigo-50 px-1.5 py-0.5 rounded">
                                  {kr.weight}%
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Review Questions Summary */}
                {reviewQuestions.filter(q => q.sectionTitle).length > 0 && (
                  <div>
                    <p className="text-[11px] text-slate-400 uppercase tracking-wider mb-2.5">
                      Review Questions ({reviewQuestions.filter(q => q.sectionTitle).length})
                    </p>
                    <div className="space-y-1.5">
                      {reviewQuestions.filter(q => q.sectionTitle).map((q) => {
                        const typeLabels: Record<QuestionResponseType, string> = {
                          'text': 'Text', 'rating': 'Rating', 'percentage': '%',
                          'number': '#', 'yes-no': 'Y/N', 'multiple-choice': 'MCQ',
                        };
                        const typeBg: Record<QuestionResponseType, string> = {
                          'text': 'bg-blue-50 text-blue-500',
                          'rating': 'bg-amber-50 text-amber-500',
                          'percentage': 'bg-violet-50 text-violet-500',
                          'number': 'bg-cyan-50 text-cyan-500',
                          'yes-no': 'bg-emerald-50 text-emerald-500',
                          'multiple-choice': 'bg-pink-50 text-pink-500',
                        };
                        return (
                          <div key={q.id} className="flex items-center gap-2 p-2 bg-slate-50/70 rounded-lg">
                            <span className={`text-[9px] px-1.5 py-0.5 rounded ${typeBg[q.responseType]}`}>
                              {typeLabels[q.responseType]}
                            </span>
                            <span className="text-[11px] text-slate-600 truncate flex-1">{q.sectionTitle}</span>
                            {q.required && <span className="w-1.5 h-1.5 rounded-full bg-red-400" />}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Divider */}
                <div className="border-t border-slate-100" />

                {/* Meta Info */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-slate-400">Due Date</span>
                    <span className="text-slate-600">
                      {dueDate ? new Date(dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-slate-400">Weightage</span>
                    <span className="text-slate-600">{weightage}%</span>
                  </div>
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-slate-400">Owner</span>
                    <span className="text-slate-600">{goalOwner}</span>
                  </div>
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-slate-400">Alignment</span>
                    <span className="text-slate-600">
                      {alignmentType === 'company-goal' ? 'Company Goal' : alignmentType === 'department-goal' ? 'Department Goal' : 'Standalone'}
                    </span>
                  </div>
                  {parentGoalName && (
                    <div className="flex items-center justify-between text-[12px]">
                      <span className="text-slate-400">Parent Goal</span>
                      <span className="text-indigo-600 truncate max-w-[160px]">{parentGoalName}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-slate-400">Visibility</span>
                    <span className="text-slate-600 capitalize">{visibility.replace('-', ' ')}</span>
                  </div>
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-slate-400">Check-in</span>
                    <span className="text-slate-600 capitalize">{checkInFrequency.replace('-', '-')}</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Completeness Indicator */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35, duration: 0.45 }}
              className="bg-white rounded-2xl border border-slate-200/60 shadow-sm shadow-slate-100/50 p-5"
            >
              <div className="flex items-center gap-2.5 mb-3">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span className="text-[13px] text-slate-700">Completeness</span>
              </div>
              {(() => {
                const checks = [
                  { label: 'Goal title', done: !!goalTitle.trim() },
                  { label: 'Description', done: !!description.trim() },
                  { label: 'Scope assigned', done: goalType === 'company' || selectedDepartments.length > 0 || !!selectedTeam || !!selectedEmployee },
                  { label: 'Key results added', done: keyResults.some(kr => kr.title.trim()) },
                  { label: 'Review questions', done: reviewQuestions.some(q => q.sectionTitle.trim() && q.questionText.trim()) },
                  { label: 'Owner assigned', done: !!goalOwner },
                ];
                const completed = checks.filter(c => c.done).length;
                const pct = Math.round((completed / checks.length) * 100);

                return (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[12px]">
                      <span className="text-slate-400">{completed}/{checks.length} completed</span>
                      <span className={`tabular-nums ${pct === 100 ? 'text-emerald-600' : 'text-slate-500'}`}>{pct}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full rounded-full ${pct === 100 ? 'bg-emerald-500' : 'bg-indigo-500'}`}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.5, ease: 'easeOut' }}
                      />
                    </div>
                    <div className="space-y-1.5 pt-2">
                      {checks.map(c => (
                        <div key={c.label} className="flex items-center gap-2 text-[12px]">
                          {c.done ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                          ) : (
                            <div className="w-3.5 h-3.5 rounded-full border-2 border-slate-200" />
                          )}
                          <span className={c.done ? 'text-slate-500' : 'text-slate-400'}>{c.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
