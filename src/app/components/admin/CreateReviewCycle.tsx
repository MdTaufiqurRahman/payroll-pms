import { useState, useId } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router';
import {
  ArrowLeft,
  Calendar,
  Users,
  Target,
  LayoutDashboard,
  Send,
  Plus,
  Trash2,
  Info,
  Settings2,
  CheckCircle2,
  ChevronDown,
  Sparkles,
  Eye,
  Save,
  MessageSquareText,
  Star,
  Type,
  Hash,
  Percent,
  Layers,
  AlertCircle,
  GripVertical,
  Clock,
  Shield,
  UserCheck,
  Building2,
  Briefcase,
  RefreshCcw,
} from 'lucide-react';

// ========== TYPES ==========
type WorkflowPreset = 'manager-only' | 'manager-peer' | '360-review';
type QuestionResponseType = 'text' | 'rating' | 'percentage' | 'number' | 'yes-no' | 'multiple-choice';
type ParticipantScope = 'all' | 'department' | 'team' | 'custom';

interface ReviewQuestion {
  id: string;
  sectionTitle: string;
  description: string;
  questionText: string;
  responseType: QuestionResponseType;
  required: boolean;
  targetAudience: ('self' | 'manager' | 'peer')[];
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

const workflowPresets: { id: WorkflowPreset; label: string; icon: React.ElementType; desc: string; workflows: { self: boolean; manager: boolean; peer: boolean } }[] = [
  {
    id: 'manager-only',
    label: 'Manager Only',
    icon: UserCheck,
    desc: 'Only direct managers evaluate employees',
    workflows: { self: false, manager: true, peer: false },
  },
  {
    id: 'manager-peer',
    label: 'Manager + Peer',
    icon: Users,
    desc: 'Manager reviews combined with peer feedback',
    workflows: { self: true, manager: true, peer: true },
  },
  {
    id: '360-review',
    label: '360° Review',
    icon: RefreshCcw,
    desc: 'Comprehensive feedback from self, manager & peers',
    workflows: { self: true, manager: true, peer: true },
  },
];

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
        <div className="p-2 rounded-xl bg-emerald-50">
          <Icon className="w-4 h-4 text-emerald-600" />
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

const inputClass = "w-full px-3.5 py-2.5 bg-slate-50/70 border border-slate-200/80 rounded-xl text-[13px] text-slate-700 placeholder-slate-400 transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400 focus:bg-white";
const selectClass = "w-full px-3.5 py-2.5 bg-slate-50/70 border border-slate-200/80 rounded-xl text-[13px] text-slate-700 transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400 focus:bg-white appearance-none cursor-pointer";

// ========== MAIN COMPONENT ==========
export function CreateReviewCycle() {
  const navigate = useNavigate();

  // Basic Info
  const [cycleName, setCycleName] = useState('');
  const [description, setDescription] = useState('');
  const [startDate, setStartDate] = useState('2026-04-01');
  const [endDate, setEndDate] = useState('2026-06-30');
  const [gracePeriod, setGracePeriod] = useState('7');

  // Workflow
  const [workflowPreset, setWorkflowPreset] = useState<WorkflowPreset>('manager-peer');
  const [workflowTypes, setWorkflowTypes] = useState({ self: true, manager: true, peer: true });

  // Participants
  const [participantScope, setParticipantScope] = useState<ParticipantScope>('all');
  const [selectedDepartments, setSelectedDepartments] = useState<string[]>([]);

  // Questions
  const [questions, setQuestions] = useState<ReviewQuestion[]>([
    {
      id: 'rq-1',
      sectionTitle: 'Key Accomplishments',
      description: 'Highlight your significant contributions',
      questionText: 'What were your most significant accomplishments this review cycle? Provide specific examples.',
      responseType: 'text',
      required: true,
      targetAudience: ['self'],
    },
    {
      id: 'rq-2',
      sectionTitle: 'Performance Rating',
      description: 'Rate overall performance for this period',
      questionText: 'How would you rate the overall performance during this cycle?',
      responseType: 'rating',
      required: true,
      targetAudience: ['manager'],
    },
    {
      id: 'rq-3',
      sectionTitle: 'Team Collaboration',
      description: 'Evaluate collaboration and teamwork skills',
      questionText: 'How effectively does this person collaborate with team members?',
      responseType: 'rating',
      required: true,
      targetAudience: ['peer'],
    },
  ]);

  // Settings
  const [anonymousPeer, setAnonymousPeer] = useState(true);
  const [allowSelfNomination, setAllowSelfNomination] = useState(false);
  const [requireManagerApproval, setRequireManagerApproval] = useState(true);
  const [reminderFrequency, setReminderFrequency] = useState('weekly');

  // Submission state
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // ========== HANDLERS ==========
  const selectWorkflowPreset = (preset: WorkflowPreset) => {
    setWorkflowPreset(preset);
    const found = workflowPresets.find(p => p.id === preset);
    if (found) setWorkflowTypes(found.workflows);
  };

  const toggleWorkflow = (type: 'self' | 'manager' | 'peer') => {
    setWorkflowTypes(prev => ({ ...prev, [type]: !prev[type] }));
  };

  const toggleDepartment = (deptId: string) => {
    setSelectedDepartments(prev =>
      prev.includes(deptId) ? prev.filter(d => d !== deptId) : [...prev, deptId]
    );
  };

  const addQuestion = () => {
    setQuestions(prev => [
      ...prev,
      {
        id: `rq-${Date.now()}`,
        sectionTitle: '',
        description: '',
        questionText: '',
        responseType: 'text',
        required: false,
        targetAudience: ['self', 'manager'],
      },
    ]);
  };

  const updateQuestion = (id: string, field: keyof ReviewQuestion, value: string | boolean | string[]) => {
    setQuestions(prev => prev.map(q => q.id === id ? { ...q, [field]: value } : q));
  };

  const removeQuestion = (id: string) => {
    if (questions.length <= 1) return;
    setQuestions(prev => prev.filter(q => q.id !== id));
  };

  const handleSave = (isDraft: boolean) => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setShowSuccess(true);
      setTimeout(() => {
        navigate('/performance/reviews');
      }, 1800);
    }, 1200);
  };

  // ========== DERIVED ==========
  const activeWorkflows = Object.entries(workflowTypes).filter(([, v]) => v).map(([k]) => k);
  const totalParticipants = participantScope === 'all'
    ? departments.reduce((s, d) => s + d.employees, 0)
    : selectedDepartments.reduce((s, id) => s + (departments.find(d => d.id === id)?.employees || 0), 0);

  const responseTypeConfig: Record<QuestionResponseType, { label: string; icon: React.ElementType; color: string; bg: string; preview: (questionText: string) => React.ReactNode }> = {
    'text': {
      label: 'Text Answer', icon: Type, color: 'text-blue-600', bg: 'bg-blue-50',
      preview: (qt) => (
        <div className="mt-3 p-3.5 bg-white rounded-xl border border-slate-200/60 min-h-[72px]">
          <p className="text-[12px] text-slate-300 italic">{qt || 'Employee will write their answer here...'}</p>
        </div>
      ),
    },
    'rating': {
      label: 'Star Rating', icon: Star, color: 'text-amber-600', bg: 'bg-amber-50',
      preview: (qt) => (
        <div className="mt-3 p-3.5 bg-white rounded-xl border border-slate-200/60">
          <p className="text-[12px] text-slate-500 mb-2.5">{qt || 'Rate performance'}</p>
          <div className="flex items-center gap-1.5">
            {[1, 2, 3, 4, 5].map(s => (
              <Star key={s} className="w-6 h-6 text-slate-200" />
            ))}
          </div>
          <div className="flex items-center justify-between mt-2">
            <span className="text-[10px] text-amber-500">Needs work</span>
            <span className="text-[10px] text-emerald-500">Excellent</span>
          </div>
        </div>
      ),
    },
    'percentage': {
      label: 'Percentage', icon: Percent, color: 'text-violet-600', bg: 'bg-violet-50',
      preview: (qt) => (
        <div className="mt-3 p-3.5 bg-white rounded-xl border border-slate-200/60">
          <p className="text-[12px] text-slate-500 mb-2.5">{qt || 'Set completion percentage'}</p>
          <div className="flex items-center gap-3">
            <div className="flex-1 h-2 bg-slate-100 rounded-full">
              <div className="h-2 bg-violet-400 rounded-full w-0" />
            </div>
            <span className="text-[13px] text-slate-400 tabular-nums">0%</span>
          </div>
        </div>
      ),
    },
    'number': {
      label: 'Numeric Value', icon: Hash, color: 'text-cyan-600', bg: 'bg-cyan-50',
      preview: (qt) => (
        <div className="mt-3 p-3.5 bg-white rounded-xl border border-slate-200/60">
          <p className="text-[12px] text-slate-500 mb-2">{qt || 'Enter a numeric value'}</p>
          <div className="w-32 h-9 bg-slate-50 rounded-lg border border-slate-200/60 flex items-center px-3">
            <span className="text-[12px] text-slate-300">0</span>
          </div>
        </div>
      ),
    },
    'yes-no': {
      label: 'Yes / No', icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50',
      preview: (qt) => (
        <div className="mt-3 p-3.5 bg-white rounded-xl border border-slate-200/60">
          <p className="text-[12px] text-slate-500 mb-2.5">{qt || 'Yes or No question'}</p>
          <div className="flex items-center gap-2.5">
            <div className="px-4 py-1.5 rounded-lg border border-slate-200/60 text-[12px] text-slate-400">Yes</div>
            <div className="px-4 py-1.5 rounded-lg border border-slate-200/60 text-[12px] text-slate-400">No</div>
          </div>
        </div>
      ),
    },
    'multiple-choice': {
      label: 'Multiple Choice', icon: Layers, color: 'text-pink-600', bg: 'bg-pink-50',
      preview: (qt) => (
        <div className="mt-3 p-3.5 bg-white rounded-xl border border-slate-200/60">
          <p className="text-[12px] text-slate-500 mb-2.5">{qt || 'Select an option'}</p>
          <div className="space-y-1.5">
            {['Option A', 'Option B', 'Option C'].map(opt => (
              <div key={opt} className="flex items-center gap-2">
                <div className="w-3.5 h-3.5 rounded-full border-2 border-slate-200" />
                <span className="text-[12px] text-slate-400">{opt}</span>
              </div>
            ))}
          </div>
        </div>
      ),
    },
  };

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
          <h2 className="text-slate-900 mb-2">Review Cycle Created Successfully!</h2>
          <p className="text-sm text-slate-500">Redirecting to Review Cycles...</p>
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
          onClick={() => navigate('/performance/reviews')}
          className="p-2.5 rounded-xl hover:bg-white border border-transparent hover:border-slate-200/60 transition-all mt-0.5 hover:shadow-sm"
        >
          <ArrowLeft className="w-5 h-5 text-slate-400" />
        </button>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-[11px] text-emerald-600 tracking-wider uppercase">Performance &middot; Review Cycles</span>
          </div>
          <h1 className="text-slate-900 tracking-tight">Create Review Cycle</h1>
          <p className="text-sm text-slate-500 mt-1">Configure performance review timeline, workflow type, questions, and participants</p>
        </div>
        <div className="flex items-center gap-2.5 mt-1">
          <button
            onClick={() => navigate('/performance/reviews')}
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
            disabled={isSaving || !cycleName.trim() || !startDate || !endDate}
            className="flex items-center gap-2 px-5 py-2.5 text-[13px] text-white bg-emerald-500 rounded-xl hover:bg-emerald-600 transition-all shadow-md shadow-emerald-200/50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSaving ? (
              <>
                <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Creating...
              </>
            ) : (
              <>
                <Send className="w-3.5 h-3.5" /> Publish Cycle
              </>
            )}
          </button>
        </div>
      </motion.div>

      {/* ========== 2-COLUMN LAYOUT ========== */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* ===== LEFT COLUMN: FORM ===== */}
        <div className="xl:col-span-8 space-y-6">

          {/* ===== SECTION 1: CYCLE DETAILS ===== */}
          <SectionCard icon={Calendar} title="Cycle Details" subtitle="Define the review cycle name, timeline, and grace period" delay={0.05}>
            <div className="space-y-5">
              {/* Cycle Name */}
              <FormField label="Cycle Name" required helper="Give a clear name like 'Q2 2026 Performance Review'">
                <input
                  type="text"
                  value={cycleName}
                  onChange={e => setCycleName(e.target.value)}
                  placeholder="e.g., Q2 2026 Performance Review"
                  className={inputClass}
                />
              </FormField>

              {/* Description */}
              <FormField label="Description" helper="Provide context about this review cycle's purpose and goals">
                <textarea
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  placeholder="Describe the purpose, expected outcomes, and key focus areas for this review cycle..."
                  rows={3}
                  className={`${inputClass} resize-none`}
                />
              </FormField>

              {/* Row: Start Date + End Date + Grace Period */}
              <div className="grid grid-cols-3 gap-4">
                <FormField label="Start Date" required>
                  <input
                    type="date"
                    value={startDate}
                    onChange={e => setStartDate(e.target.value)}
                    className={inputClass}
                  />
                </FormField>
                <FormField label="End Date" required>
                  <input
                    type="date"
                    value={endDate}
                    onChange={e => setEndDate(e.target.value)}
                    className={inputClass}
                  />
                </FormField>
                <FormField label="Grace Period (days)" helper="Extra days after end date for late submissions">
                  <input
                    type="number"
                    value={gracePeriod}
                    onChange={e => setGracePeriod(e.target.value)}
                    min={0}
                    max={30}
                    className={inputClass}
                  />
                </FormField>
              </div>
            </div>
          </SectionCard>

          {/* ===== SECTION 2: WORKFLOW TYPE ===== */}
          <SectionCard icon={RefreshCcw} title="Review Workflow" subtitle="Select who will provide feedback in this cycle" delay={0.1}>
            <div className="space-y-5">
              {/* Workflow Presets */}
              <FormField label="Workflow Preset" required helper="Choose a preset or customize individual workflow options below">
                <div className="grid grid-cols-3 gap-2.5">
                  {workflowPresets.map(preset => {
                    const isActive = workflowPreset === preset.id;
                    return (
                      <button
                        key={preset.id}
                        onClick={() => selectWorkflowPreset(preset.id)}
                        className={`relative flex flex-col items-center gap-2 py-4 px-3 rounded-xl border-2 transition-all duration-200 ${
                          isActive
                            ? 'border-emerald-500 bg-emerald-50/50 shadow-md shadow-emerald-100/50'
                            : 'border-slate-200/80 bg-slate-50/40 hover:border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        <div className={`p-2 rounded-lg ${isActive ? 'bg-emerald-100' : 'bg-slate-100'}`}>
                          <preset.icon className={`w-4 h-4 ${isActive ? 'text-emerald-600' : 'text-slate-400'}`} />
                        </div>
                        <span className={`text-[12px] ${isActive ? 'text-emerald-700' : 'text-slate-500'}`}>
                          {preset.label}
                        </span>
                        <span className="text-[10px] text-slate-400 text-center leading-tight px-1">{preset.desc}</span>
                        {isActive && (
                          <motion.div
                            layoutId="workflowIndicator"
                            className="absolute top-2 right-2 w-2 h-2 rounded-full bg-emerald-500"
                            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </FormField>

              {/* Individual Workflow Toggles */}
              <div>
                <label className="block text-[13px] text-slate-700 mb-2">Active Feedback Channels</label>
                <div className="grid grid-cols-3 gap-3">
                  {([
                    { key: 'self' as const, label: 'Self Review', icon: Target, desc: 'Employees review their own performance' },
                    { key: 'manager' as const, label: 'Manager Review', icon: LayoutDashboard, desc: 'Direct managers evaluate team members' },
                    { key: 'peer' as const, label: 'Peer Review', icon: Users, desc: 'Colleagues provide 360° feedback' },
                  ]).map(wf => {
                    const isActive = workflowTypes[wf.key];
                    return (
                      <button
                        key={wf.key}
                        onClick={() => toggleWorkflow(wf.key)}
                        className={`flex flex-col items-start text-left p-4 rounded-xl border-2 transition-all duration-200 ${
                          isActive
                            ? 'border-emerald-500 bg-emerald-50/30'
                            : 'border-slate-200/80 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between w-full mb-3">
                          <div className={`p-2 rounded-lg ${isActive ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-500'}`}>
                            <wf.icon className="w-5 h-5" />
                          </div>
                          {isActive ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                          ) : (
                            <div className="w-5 h-5 rounded-full border-2 border-slate-300" />
                          )}
                        </div>
                        <h4 className="text-[13px] text-slate-800">{wf.label}</h4>
                        <p className="text-[11px] text-slate-400 mt-1">{wf.desc}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Info Tip */}
              {workflowTypes.self && workflowTypes.manager && workflowTypes.peer && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="flex items-start gap-3 p-3.5 bg-gradient-to-r from-emerald-50/80 to-teal-50/80 rounded-xl border border-emerald-100/60"
                >
                  <Sparkles className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                  <p className="text-[12px] text-emerald-700">
                    All three feedback channels are active — this creates a comprehensive <span className="text-emerald-800">360° Review Cycle</span>.
                  </p>
                </motion.div>
              )}
            </div>
          </SectionCard>

          {/* ===== SECTION 3: PARTICIPANTS ===== */}
          <SectionCard icon={Building2} title="Participants" subtitle="Define who will be included in this review cycle" delay={0.15}>
            <div className="space-y-5">
              {/* Participant Scope */}
              <FormField label="Participant Scope" required helper="Select which groups of employees participate in this cycle">
                <div className="grid grid-cols-2 gap-2.5">
                  {([
                    { value: 'all' as ParticipantScope, label: 'All Employees', icon: Users, desc: 'Entire organization' },
                    { value: 'department' as ParticipantScope, label: 'By Department', icon: Building2, desc: 'Select specific departments' },
                  ]).map(opt => (
                    <button
                      key={opt.value}
                      onClick={() => { setParticipantScope(opt.value); setSelectedDepartments([]); }}
                      className={`flex items-center gap-3 p-3.5 rounded-xl border-2 transition-all text-left ${
                        participantScope === opt.value
                          ? 'border-emerald-500 bg-emerald-50/50'
                          : 'border-slate-200/80 hover:border-slate-300'
                      }`}
                    >
                      <opt.icon className={`w-4 h-4 ${participantScope === opt.value ? 'text-emerald-600' : 'text-slate-400'}`} />
                      <div>
                        <p className={`text-[12px] ${participantScope === opt.value ? 'text-emerald-700' : 'text-slate-600'}`}>{opt.label}</p>
                        <p className="text-[10px] text-slate-400">{opt.desc}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </FormField>

              {/* All Employees Info */}
              <AnimatePresence mode="wait">
                {participantScope === 'all' && (
                  <motion.div
                    key="scope-all"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="flex items-center gap-4 p-5 bg-gradient-to-r from-emerald-50/80 to-teal-50/80 rounded-xl border border-emerald-100"
                  >
                    <div className="p-3 bg-white rounded-xl shadow-sm">
                      <Users className="w-6 h-6 text-emerald-600" />
                    </div>
                    <div>
                      <p className="text-sm text-emerald-800">Organization-Wide Review</p>
                      <p className="text-[12px] text-emerald-500 mt-0.5">
                        All {departments.reduce((s, d) => s + d.employees, 0)} employees across {departments.length} departments will participate.
                      </p>
                    </div>
                  </motion.div>
                )}

                {/* Department Selection */}
                {participantScope === 'department' && (
                  <motion.div
                    key="scope-department"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-3 gap-3">
                      {departments.map(dept => {
                        const isSelected = selectedDepartments.includes(dept.id);
                        return (
                          <button
                            key={dept.id}
                            onClick={() => toggleDepartment(dept.id)}
                            className={`relative flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                              isSelected
                                ? 'border-emerald-500 bg-emerald-50/50 shadow-md shadow-emerald-100/50'
                                : 'border-slate-200/80 bg-white hover:border-slate-300 hover:shadow-sm'
                            }`}
                          >
                            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${dept.color} flex items-center justify-center text-lg shadow-sm`}>
                              {dept.icon}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className={`text-[13px] ${isSelected ? 'text-emerald-800' : 'text-slate-700'}`}>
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
                                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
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
                        className="flex items-center gap-2 pt-1"
                      >
                        <span className="text-[12px] text-slate-400">Selected:</span>
                        <div className="flex flex-wrap gap-2">
                          {selectedDepartments.map(id => {
                            const dept = departments.find(d => d.id === id);
                            return dept ? (
                              <span
                                key={id}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-100 text-emerald-700 rounded-lg text-[12px]"
                              >
                                {dept.icon} {dept.name}
                                <button onClick={() => toggleDepartment(id)} className="hover:text-emerald-900 transition-colors">
                                  <span className="text-[10px]">×</span>
                                </button>
                              </span>
                            ) : null;
                          })}
                        </div>
                        <span className="ml-auto text-[11px] text-emerald-600 tabular-nums">
                          {selectedDepartments.reduce((s, id) => s + (departments.find(d => d.id === id)?.employees || 0), 0)} employees
                        </span>
                      </motion.div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </SectionCard>

          {/* ===== SECTION 4: REVIEW QUESTIONS ===== */}
          <SectionCard icon={MessageSquareText} title="Review Questions" subtitle={`${questions.length} questions defined — Dynamically rendered during reviews`} delay={0.2}>
            <div className="space-y-4">
              {/* Info banner */}
              <div className="flex items-start gap-3 p-3.5 bg-gradient-to-r from-blue-50/80 to-emerald-50/80 rounded-xl border border-blue-100/60">
                <Info className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-[12px] text-blue-700">Add questions for each feedback channel. Choose the response type — text answer, star rating, percentage, numeric, yes/no, or multiple choice. Assign each question to specific audiences (Self, Manager, Peer).</p>
                </div>
              </div>

              <AnimatePresence>
                {questions.map((q, index) => {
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
                          <span className="w-7 h-7 rounded-lg bg-emerald-100 flex items-center justify-center text-[11px] text-emerald-700 tabular-nums">
                            {index + 1}
                          </span>
                          <div className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] ${currentType.bg} ${currentType.color}`}>
                            <currentType.icon className="w-3 h-3" />
                            {currentType.label}
                          </div>
                          {q.required && (
                            <span className="text-[10px] text-red-400 bg-red-50 px-1.5 py-0.5 rounded">Required</span>
                          )}
                          {/* Audience badges */}
                          <div className="flex gap-1 ml-2">
                            {q.targetAudience.map(a => (
                              <span key={a} className="text-[9px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded capitalize ring-1 ring-slate-200/60">
                                {a}
                              </span>
                            ))}
                          </div>
                        </div>
                        <button
                          onClick={() => removeQuestion(q.id)}
                          disabled={questions.length <= 1}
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
                              onChange={e => updateQuestion(q.id, 'sectionTitle', e.target.value)}
                              placeholder="e.g., Key Accomplishments, Teamwork"
                              className={inputClass}
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] text-slate-400 mb-1">Description</label>
                            <input
                              type="text"
                              value={q.description}
                              onChange={e => updateQuestion(q.id, 'description', e.target.value)}
                              placeholder="Brief helper text for the reviewer"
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
                            onChange={e => updateQuestion(q.id, 'questionText', e.target.value)}
                            placeholder="The actual question reviewers will see..."
                            className={inputClass}
                          />
                        </div>

                        {/* Response Type + Target Audience + Required */}
                        <div className="space-y-3">
                          {/* Response Type Grid */}
                          <div>
                            <label className="block text-[11px] text-slate-400 mb-1">Response Type</label>
                            <div className="grid grid-cols-6 gap-1.5">
                              {(Object.entries(responseTypeConfig) as [QuestionResponseType, typeof responseTypeConfig[QuestionResponseType]][]).map(([type, config]) => {
                                const isActive = q.responseType === type;
                                return (
                                  <button
                                    key={type}
                                    onClick={() => updateQuestion(q.id, 'responseType', type)}
                                    className={`flex flex-col items-center gap-1 py-2 px-1.5 rounded-lg border transition-all text-center ${
                                      isActive
                                        ? `border-emerald-400 ${config.bg} shadow-sm`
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

                          {/* Target Audience + Required row */}
                          <div className="flex items-end gap-3">
                            <div className="flex-1">
                              <label className="block text-[11px] text-slate-400 mb-1">Ask this question to</label>
                              <div className="flex gap-2 h-10">
                                {(['self', 'manager', 'peer'] as const).map(audience => {
                                  if (!workflowTypes[audience]) return null;
                                  const isSelected = q.targetAudience.includes(audience);
                                  return (
                                    <button
                                      key={audience}
                                      onClick={() => {
                                        const newAudience = isSelected
                                          ? q.targetAudience.filter(a => a !== audience)
                                          : [...q.targetAudience, audience];
                                        updateQuestion(q.id, 'targetAudience', newAudience);
                                      }}
                                      className={`flex-1 flex items-center justify-center text-[12px] rounded-lg border transition-all ${
                                        isSelected
                                          ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                                          : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
                                      }`}
                                    >
                                      <span className="capitalize">{audience}</span>
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                            <button
                              onClick={() => updateQuestion(q.id, 'required', !q.required)}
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
                        </div>

                        {/* Live preview */}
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
                            {currentType.preview(q.questionText)}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>

              {/* Add Question Button */}
              <button
                onClick={addQuestion}
                className="w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-slate-200 rounded-xl text-[13px] text-slate-500 hover:border-emerald-300 hover:text-emerald-600 hover:bg-emerald-50/30 transition-all"
              >
                <Plus className="w-4 h-4" /> Add Review Question
              </button>
            </div>
          </SectionCard>

          {/* ===== SECTION 5: CYCLE SETTINGS ===== */}
          <SectionCard icon={Settings2} title="Cycle Settings" subtitle="Configure privacy, approvals, and notification preferences" delay={0.25}>
            <div className="space-y-5">
              {/* Anonymous Peer Reviews */}
              <div className="flex items-center justify-between p-4 bg-slate-50/70 rounded-xl border border-slate-200/60">
                <div>
                  <p className="text-[13px] text-slate-700">Anonymous Peer Reviews</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">Peer feedback will be anonymous to the reviewee</p>
                </div>
                <button
                  onClick={() => setAnonymousPeer(!anonymousPeer)}
                  className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${
                    anonymousPeer ? 'bg-emerald-500' : 'bg-slate-300'
                  }`}
                >
                  <motion.div
                    className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm"
                    animate={{ left: anonymousPeer ? 22 : 2 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                  />
                </button>
              </div>

              {/* Allow Self Nomination */}
              <div className="flex items-center justify-between p-4 bg-slate-50/70 rounded-xl border border-slate-200/60">
                <div>
                  <p className="text-[13px] text-slate-700">Allow Self-Nomination for Peer Reviewers</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">Employees can suggest who should review them</p>
                </div>
                <button
                  onClick={() => setAllowSelfNomination(!allowSelfNomination)}
                  className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${
                    allowSelfNomination ? 'bg-emerald-500' : 'bg-slate-300'
                  }`}
                >
                  <motion.div
                    className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm"
                    animate={{ left: allowSelfNomination ? 22 : 2 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                  />
                </button>
              </div>

              {/* Manager Approval */}
              <div className="flex items-center justify-between p-4 bg-slate-50/70 rounded-xl border border-slate-200/60">
                <div>
                  <p className="text-[13px] text-slate-700">Require Manager Approval</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">Manager must approve before review is finalized</p>
                </div>
                <button
                  onClick={() => setRequireManagerApproval(!requireManagerApproval)}
                  className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${
                    requireManagerApproval ? 'bg-emerald-500' : 'bg-slate-300'
                  }`}
                >
                  <motion.div
                    className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm"
                    animate={{ left: requireManagerApproval ? 22 : 2 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                  />
                </button>
              </div>

              {/* Reminder Frequency */}
              <FormField label="Reminder Frequency" helper="How often participants are reminded to complete their reviews">
                <div className="relative">
                  <select
                    value={reminderFrequency}
                    onChange={e => setReminderFrequency(e.target.value)}
                    className={selectClass}
                  >
                    <option value="daily">Daily</option>
                    <option value="every-3-days">Every 3 Days</option>
                    <option value="weekly">Weekly</option>
                    <option value="bi-weekly">Bi-weekly</option>
                    <option value="none">No Reminders</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </FormField>
            </div>
          </SectionCard>

          {/* Bottom Actions (mobile) */}
          <div className="xl:hidden flex items-center gap-3 pt-2">
            <button
              onClick={() => navigate('/performance/reviews')}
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
              disabled={!cycleName.trim()}
              className="flex items-center justify-center gap-2 px-5 py-3 text-[13px] text-white bg-emerald-500 rounded-xl hover:bg-emerald-600 transition-all shadow-md shadow-emerald-200/50 disabled:opacity-50 flex-1"
            >
              <Send className="w-4 h-4" /> Publish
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
                <div className="p-1.5 rounded-lg bg-emerald-50">
                  <Eye className="w-4 h-4 text-emerald-600" />
                </div>
                <h4 className="text-[13px] text-slate-700">Live Preview</h4>
                <span className="ml-auto text-[10px] text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md">Real-time</span>
              </div>

              <div className="p-5 space-y-5">
                {/* Workflow Badges */}
                <div className="flex flex-wrap items-center gap-2">
                  {activeWorkflows.length > 0 ? activeWorkflows.map(wf => (
                    <span key={wf} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] bg-emerald-50 text-emerald-600 capitalize">
                      {wf === 'self' && <Target className="w-3 h-3" />}
                      {wf === 'manager' && <LayoutDashboard className="w-3 h-3" />}
                      {wf === 'peer' && <Users className="w-3 h-3" />}
                      {wf}
                    </span>
                  )) : (
                    <span className="text-[11px] text-slate-300 italic">No workflow selected</span>
                  )}
                </div>

                {/* Cycle Name */}
                <div>
                  <h3 className="text-slate-900 leading-snug">
                    {cycleName || <span className="text-slate-300 italic">Untitled Review Cycle</span>}
                  </h3>
                  {description && (
                    <p className="text-[12px] text-slate-400 mt-1.5 line-clamp-2">{description}</p>
                  )}
                </div>

                <div className="border-t border-slate-100" />

                {/* Timeline */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-slate-400">Start Date</span>
                    <span className="text-slate-600">
                      {startDate ? new Date(startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-slate-400">End Date</span>
                    <span className="text-slate-600">
                      {endDate ? new Date(endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—'}
                    </span>
                  </div>
                  {startDate && endDate && (
                    <div className="flex items-center justify-between text-[12px]">
                      <span className="text-slate-400">Duration</span>
                      <span className="text-slate-600">
                        {Math.max(1, Math.ceil((new Date(endDate).getTime() - new Date(startDate).getTime()) / (1000 * 60 * 60 * 24)))} days
                      </span>
                    </div>
                  )}
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-slate-400">Grace Period</span>
                    <span className="text-slate-600">{gracePeriod} days</span>
                  </div>
                </div>

                <div className="border-t border-slate-100" />

                {/* Participants Summary */}
                <div className="flex items-center justify-between text-[12px]">
                  <span className="text-slate-400">Participants</span>
                  <span className="text-slate-600 tabular-nums">{totalParticipants} employees</span>
                </div>

                {participantScope === 'department' && selectedDepartments.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {selectedDepartments.map(id => {
                      const dept = departments.find(d => d.id === id);
                      return dept ? (
                        <span key={id} className="text-[11px] bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-md">
                          {dept.icon} {dept.name}
                        </span>
                      ) : null;
                    })}
                  </div>
                )}

                <div className="border-t border-slate-100" />

                {/* Questions Summary */}
                {questions.filter(q => q.sectionTitle).length > 0 && (
                  <div>
                    <p className="text-[11px] text-slate-400 uppercase tracking-wider mb-2.5">
                      Questions ({questions.filter(q => q.sectionTitle).length})
                    </p>
                    <div className="space-y-1.5">
                      {questions.filter(q => q.sectionTitle).map(q => {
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
                            <div className="flex gap-0.5">
                              {q.targetAudience.map(a => (
                                <span key={a} className="text-[8px] bg-slate-100 text-slate-400 px-1 py-0.5 rounded capitalize">{a[0]}</span>
                              ))}
                            </div>
                            {q.required && <span className="w-1.5 h-1.5 rounded-full bg-red-400" />}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="border-t border-slate-100" />

                {/* Settings Summary */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-slate-400">Anonymous Peers</span>
                    <span className={`text-[11px] px-2 py-0.5 rounded-md ${anonymousPeer ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-400'}`}>
                      {anonymousPeer ? 'Yes' : 'No'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-slate-400">Manager Approval</span>
                    <span className={`text-[11px] px-2 py-0.5 rounded-md ${requireManagerApproval ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-400'}`}>
                      {requireManagerApproval ? 'Required' : 'Not Required'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-slate-400">Reminders</span>
                    <span className="text-slate-600 capitalize">{reminderFrequency.replace('-', ' ')}</span>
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
                  { label: 'Cycle name', done: !!cycleName.trim() },
                  { label: 'Timeline set', done: !!startDate && !!endDate },
                  { label: 'Workflow selected', done: activeWorkflows.length > 0 },
                  { label: 'Participants defined', done: participantScope === 'all' || selectedDepartments.length > 0 },
                  { label: 'Questions added', done: questions.some(q => q.sectionTitle.trim() && q.questionText.trim()) },
                  { label: 'Description', done: !!description.trim() },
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
                        className={`h-full rounded-full ${pct === 100 ? 'bg-emerald-500' : 'bg-emerald-400'}`}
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
