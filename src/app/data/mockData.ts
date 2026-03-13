// ========== MOCK DATA FOR HRM PERFORMANCE MODULE ==========

export type Role = 'admin' | 'manager' | 'employee';

export interface KPI {
  label: string;
  value: number | string;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon: string;
}

export interface Goal {
  id: string;
  objective: string;
  keyResults: { id: string; title: string; completed: boolean }[];
  progress: number;
  owner: string;
  ownerAvatar?: string;
  department?: string;
  deadline: string;
  status: 'on-track' | 'at-risk' | 'completed' | 'not-started' | 'behind';
  level: 'company' | 'department' | 'employee';
  parentId?: string;
  checkIns?: CheckIn[];
}

export interface CheckIn {
  id: string;
  date: string;
  note: string;
  progress: number;
}

export interface ReviewCycle {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  participants: number;
  reviewType: string[];
  status: 'active' | 'upcoming' | 'completed' | 'draft';
}

export interface Employee {
  id: string;
  name: string;
  avatar?: string;
  role: string;
  department: string;
  goals: Goal[];
  rating?: number;
  status?: 'excellent' | 'good' | 'needs-attention';
}

export interface Review {
  id: string;
  employeeId: string;
  employeeName: string;
  cycleName: string;
  rating?: number;
  feedback?: string;
  status: 'pending' | 'in-progress' | 'completed';
  goalAchievement?: string;
  strengths?: string;
  improvements?: string;
  selfRating?: number;
  comments?: string;
}

export interface ReviewWorkflowStep {
  id: string;
  label: string;
  status: 'completed' | 'active' | 'pending';
}

export interface ReviewQuestion {
  id: string;
  type: 'rating' | 'text';
  category: string;
  description: string;
  placeholder?: string;
  icon?: string;
  iconBg?: string;
  iconColor?: string;
}

export interface ActiveReviewCycle {
  id: string;
  name: string;
  period: string;
  frequency: string;
  status: 'in-progress' | 'upcoming' | 'completed';
  steps: ReviewWorkflowStep[];
  peerQuestions: ReviewQuestion[];
}

export interface DepartmentColleague {
  id: string;
  name: string;
  role: string;
  department: string;
  avatar?: string;
  goals: { objective: string; progress: number; status: string }[];
  rating?: number;
}

// ========== KPI DATA ==========
export const adminKPIs: KPI[] = [
  { label: 'Total Goals', value: 248, change: '+12%', changeType: 'positive', icon: 'target' },
  { label: 'Goals On Track', value: 156, change: '+8%', changeType: 'positive', icon: 'trending-up' },
  { label: 'Goals At Risk', value: 34, change: '-5%', changeType: 'negative', icon: 'alert-triangle' },
  { label: 'Completed Goals', value: 58, change: '+15%', changeType: 'positive', icon: 'check-circle' },
];

// ========== CHART DATA ==========
export const goalProgressData = [
  { month: 'Jan', completed: 12, inProgress: 28, atRisk: 5 },
  { month: 'Feb', completed: 18, inProgress: 32, atRisk: 7 },
  { month: 'Mar', completed: 25, inProgress: 35, atRisk: 6 },
  { month: 'Apr', completed: 32, inProgress: 30, atRisk: 8 },
  { month: 'May', completed: 40, inProgress: 28, atRisk: 4 },
  { month: 'Jun', completed: 48, inProgress: 34, atRisk: 6 },
  { month: 'Jul', completed: 58, inProgress: 38, atRisk: 5 },
];

export const departmentPerformanceData = [
  { department: 'Engineering', score: 87, goals: 65 },
  { department: 'Marketing', score: 78, goals: 42 },
  { department: 'Sales', score: 92, goals: 55 },
  { department: 'Design', score: 85, goals: 30 },
  { department: 'Product', score: 81, goals: 38 },
  { department: 'HR', score: 76, goals: 18 },
];

// ========== REVIEW CYCLES ==========
export const reviewCycles: ReviewCycle[] = [
  { id: 'rc1', name: 'Q1 2026 Performance Review', startDate: '2026-01-15', endDate: '2026-02-15', participants: 156, reviewType: ['self', 'manager', 'peer'], status: 'completed' },
  { id: 'rc2', name: 'Q2 2026 Performance Review', startDate: '2026-04-01', endDate: '2026-04-30', participants: 162, reviewType: ['self', 'manager'], status: 'active' },
  { id: 'rc3', name: 'Mid-Year 360 Review', startDate: '2026-06-15', endDate: '2026-07-15', participants: 162, reviewType: ['self', 'manager', 'peer'], status: 'upcoming' },
  { id: 'rc4', name: 'Q3 2026 Performance Review', startDate: '2026-07-01', endDate: '2026-07-31', participants: 0, reviewType: ['self', 'manager'], status: 'draft' },
];

// ========== GOALS (HIERARCHICAL) ==========
export const companyGoals: Goal[] = [
  {
    id: 'cg1', objective: 'Increase Annual Revenue by 40%', level: 'company',
    keyResults: [
      { id: 'kr1', title: 'Achieve $50M ARR by Q4', completed: false },
      { id: 'kr2', title: 'Expand to 3 new markets', completed: true },
      { id: 'kr3', title: 'Increase enterprise deals by 25%', completed: false },
    ],
    progress: 62, owner: 'Sarah Chen', department: 'Executive', deadline: '2026-12-31', status: 'on-track',
  },
  {
    id: 'cg2', objective: 'Achieve Product-Market Fit in APAC', level: 'company',
    keyResults: [
      { id: 'kr4', title: 'Launch in Japan and Singapore', completed: true },
      { id: 'kr5', title: 'Acquire 500 customers in APAC', completed: false },
      { id: 'kr6', title: 'Achieve 90% CSAT in APAC region', completed: false },
    ],
    progress: 45, owner: 'Sarah Chen', department: 'Executive', deadline: '2026-09-30', status: 'at-risk',
  },
  {
    id: 'cg3', objective: 'Build World-Class Engineering Culture', level: 'company',
    keyResults: [
      { id: 'kr7', title: 'Reduce deployment time by 50%', completed: true },
      { id: 'kr8', title: 'Achieve 99.9% uptime SLA', completed: true },
      { id: 'kr9', title: 'Hire 15 senior engineers', completed: false },
    ],
    progress: 78, owner: 'Sarah Chen', department: 'Executive', deadline: '2026-12-31', status: 'on-track',
  },
];

export const departmentGoals: Goal[] = [
  {
    id: 'dg1', objective: 'Scale Engineering Team Output by 30%', level: 'department', parentId: 'cg3',
    keyResults: [
      { id: 'dkr1', title: 'Implement CI/CD pipeline automation', completed: true },
      { id: 'dkr2', title: 'Reduce bug backlog by 40%', completed: false },
      { id: 'dkr3', title: 'Increase code review coverage to 100%', completed: true },
    ],
    progress: 72, owner: 'Michael Torres', department: 'Engineering', deadline: '2026-06-30', status: 'on-track',
  },
  {
    id: 'dg2', objective: 'Drive 35% Growth in Qualified Leads', level: 'department', parentId: 'cg1',
    keyResults: [
      { id: 'dkr4', title: 'Launch 5 demand gen campaigns', completed: true },
      { id: 'dkr5', title: 'Increase website conversion by 20%', completed: false },
      { id: 'dkr6', title: 'Build partnership program with 10 partners', completed: false },
    ],
    progress: 55, owner: 'Jessica Park', department: 'Marketing', deadline: '2026-06-30', status: 'at-risk',
  },
  {
    id: 'dg3', objective: 'Close $15M in Enterprise Deals', level: 'department', parentId: 'cg1',
    keyResults: [
      { id: 'dkr7', title: 'Build enterprise sales playbook', completed: true },
      { id: 'dkr8', title: 'Hire 5 enterprise AEs', completed: true },
      { id: 'dkr9', title: 'Achieve 120% of quarterly quota', completed: false },
    ],
    progress: 85, owner: 'David Kim', department: 'Sales', deadline: '2026-06-30', status: 'on-track',
  },
];

export const employeeGoals: Goal[] = [
  {
    id: 'eg1', objective: 'Deliver Microservices Architecture Migration', level: 'employee', parentId: 'dg1',
    keyResults: [
      { id: 'ekr1', title: 'Migrate 3 core services to microservices', completed: true },
      { id: 'ekr2', title: 'Achieve <200ms average response time', completed: false },
      { id: 'ekr3', title: 'Document all API endpoints', completed: true },
    ],
    progress: 68, owner: 'Alex Johnson', department: 'Engineering', deadline: '2026-05-31', status: 'on-track',
    checkIns: [
      { id: 'ci1', date: '2026-03-06', note: 'Completed migration of auth service. Performance metrics looking good. Starting payment service migration next week.', progress: 60 },
      { id: 'ci2', date: '2026-02-28', note: 'Auth service migration 80% complete. Ran into some issues with legacy data models but found workarounds.', progress: 50 },
      { id: 'ci3', date: '2026-02-21', note: 'Finalized architecture design. Got approval from tech lead. Starting implementation.', progress: 35 },
    ],
  },
  {
    id: 'eg2', objective: 'Improve Frontend Performance by 40%', level: 'employee', parentId: 'dg1',
    keyResults: [
      { id: 'ekr4', title: 'Reduce initial load time to <2s', completed: true },
      { id: 'ekr5', title: 'Implement lazy loading for all routes', completed: true },
      { id: 'ekr6', title: 'Achieve Lighthouse score >90', completed: false },
    ],
    progress: 82, owner: 'Emily Rodriguez', department: 'Engineering', deadline: '2026-04-30', status: 'on-track',
    checkIns: [
      { id: 'ci4', date: '2026-03-07', note: 'Lighthouse score now at 85. Working on image optimization and code splitting to push above 90.', progress: 82 },
      { id: 'ci5', date: '2026-02-28', note: 'Lazy loading implemented for all routes. Bundle size reduced by 35%.', progress: 70 },
    ],
  },
  {
    id: 'eg3', objective: 'Launch Q2 Content Marketing Campaign', level: 'employee', parentId: 'dg2',
    keyResults: [
      { id: 'ekr7', title: 'Publish 12 blog posts', completed: false },
      { id: 'ekr8', title: 'Create 3 case studies', completed: true },
      { id: 'ekr9', title: 'Generate 500 MQLs from content', completed: false },
    ],
    progress: 40, owner: 'Rachel Green', department: 'Marketing', deadline: '2026-06-30', status: 'at-risk',
    checkIns: [
      { id: 'ci6', date: '2026-03-05', note: 'Published 4 blog posts so far. Case studies are done. Need to ramp up content production.', progress: 40 },
    ],
  },
  {
    id: 'eg4', objective: 'Close 5 Enterprise Accounts', level: 'employee', parentId: 'dg3',
    keyResults: [
      { id: 'ekr10', title: 'Generate $3M in pipeline', completed: true },
      { id: 'ekr11', title: 'Close 3 deals >$500K', completed: false },
      { id: 'ekr12', title: 'Achieve 95% renewal rate', completed: true },
    ],
    progress: 90, owner: 'James Wilson', department: 'Sales', deadline: '2026-06-30', status: 'on-track',
    checkIns: [
      { id: 'ci7', date: '2026-03-10', note: 'Closed Acme Corp deal for $750K! Pipeline is strong. Two more deals in final stages.', progress: 90 },
    ],
  },
  {
    id: 'eg5', objective: 'Redesign Customer Onboarding Flow', level: 'employee', parentId: 'dg1',
    keyResults: [
      { id: 'ekr13', title: 'Complete user research with 20 customers', completed: true },
      { id: 'ekr14', title: 'Deliver high-fidelity prototypes', completed: true },
      { id: 'ekr15', title: 'Reduce onboarding drop-off by 30%', completed: false },
    ],
    progress: 55, owner: 'Nina Patel', department: 'Design', deadline: '2026-05-15', status: 'on-track',
    checkIns: [
      { id: 'ci8', date: '2026-03-08', note: 'Prototypes approved by product team. Starting dev handoff this week.', progress: 55 },
    ],
  },
];

// ========== EMPLOYEES (FOR MANAGER VIEW) ==========
export const teamEmployees: Employee[] = [
  {
    id: 'emp1', name: 'Alex Johnson', role: 'Senior Backend Engineer', department: 'Engineering',
    goals: [employeeGoals[0]], rating: 4.2, status: 'excellent',
  },
  {
    id: 'emp2', name: 'Emily Rodriguez', role: 'Frontend Engineer', department: 'Engineering',
    goals: [employeeGoals[1]], rating: 4.5, status: 'excellent',
  },
  {
    id: 'emp3', name: 'Rachel Green', role: 'Content Marketing Manager', department: 'Marketing',
    goals: [employeeGoals[2]], rating: 3.2, status: 'needs-attention',
  },
  {
    id: 'emp4', name: 'James Wilson', role: 'Enterprise Account Executive', department: 'Sales',
    goals: [employeeGoals[3]], rating: 4.8, status: 'excellent',
  },
  {
    id: 'emp5', name: 'Nina Patel', role: 'Product Designer', department: 'Design',
    goals: [employeeGoals[4]], rating: 3.8, status: 'good',
  },
];

// ========== TEAM KPIs ==========
export const teamKPIs: KPI[] = [
  { label: 'Team Goal Progress', value: '72%', change: '+5%', changeType: 'positive', icon: 'target' },
  { label: 'Average Rating', value: '4.1', change: '+0.3', changeType: 'positive', icon: 'star' },
  { label: 'Top Performers', value: 3, change: '+1', changeType: 'positive', icon: 'award' },
  { label: 'Needs Attention', value: 1, change: '0', changeType: 'neutral', icon: 'alert-circle' },
];

export const teamPerformanceTrend = [
  { week: 'W1', progress: 45 },
  { week: 'W2', progress: 50 },
  { week: 'W3', progress: 53 },
  { week: 'W4', progress: 58 },
  { week: 'W5', progress: 62 },
  { week: 'W6', progress: 65 },
  { week: 'W7', progress: 68 },
  { week: 'W8', progress: 72 },
];

// Current employee (for Employee view)
export const currentEmployee: Employee = {
  id: 'emp1',
  name: 'Alex Johnson',
  role: 'Senior Backend Engineer',
  department: 'Engineering',
  goals: employeeGoals.slice(0, 2),
  rating: 4.2,
};

// ========== EMPLOYEE VIEW: ACTIVE REVIEW CYCLE ==========
export const activeReviewCycle: ActiveReviewCycle = {
  id: 'arc1',
  name: 'Q1 2026 Performance Review',
  period: 'Jan – Mar 2026',
  frequency: 'Quarterly',
  status: 'in-progress',
  steps: [
    { id: 's1', label: 'Self Review', status: 'completed' },
    { id: 's2', label: 'Peer Review', status: 'completed' },
    { id: 's3', label: 'Manager Review', status: 'active' },
    { id: 's4', label: 'Final Rating', status: 'pending' },
  ],
  peerQuestions: [
    {
      id: 'q1',
      type: 'rating',
      category: 'Collaboration & Teamwork',
      description: 'How effectively does this colleague collaborate, communicate, and support the team?',
      icon: 'Users',
      iconBg: 'bg-indigo-50',
      iconColor: 'text-indigo-600'
    },
    {
      id: 'q2',
      type: 'rating',
      category: 'Impact & Delivery',
      description: 'How would you rate the quality, timeliness, and impact of their work?',
      icon: 'Target',
      iconBg: 'bg-emerald-50',
      iconColor: 'text-emerald-600'
    },
    {
      id: 'q3',
      type: 'text',
      category: 'Key Strengths',
      description: 'What are their greatest strengths?',
      placeholder: 'Describe specific instances where they excelled...',
      icon: 'Star',
      iconBg: 'bg-amber-50',
      iconColor: 'text-amber-600'
    },
    {
      id: 'q4',
      type: 'text',
      category: 'Constructive Feedback',
      description: 'Where could they improve?',
      placeholder: 'Provide actionable feedback on areas they could focus on developing...',
      icon: 'MessageSquare',
      iconBg: 'bg-indigo-50',
      iconColor: 'text-indigo-600'
    }
  ]
};

// ========== DEPARTMENT COLLEAGUES ==========
export const departmentColleagues: DepartmentColleague[] = [
  {
    id: 'dc1', name: 'Emily Rodriguez', role: 'Frontend Engineer', department: 'Engineering',
    goals: [
      { objective: 'Improve Frontend Performance by 40%', progress: 82, status: 'on-track' },
      { objective: 'Migrate to React 19', progress: 35, status: 'at-risk' },
    ],
    rating: 4.5,
  },
  {
    id: 'dc2', name: 'Marcus Chen', role: 'DevOps Engineer', department: 'Engineering',
    goals: [
      { objective: 'Automate CI/CD Pipeline', progress: 90, status: 'on-track' },
      { objective: 'Achieve 99.9% Uptime SLA', progress: 78, status: 'on-track' },
    ],
    rating: 4.3,
  },
  {
    id: 'dc3', name: 'Sarah Lee', role: 'QA Engineer', department: 'Engineering',
    goals: [
      { objective: 'Increase Test Coverage to 90%', progress: 65, status: 'on-track' },
      { objective: 'Implement E2E Testing Framework', progress: 42, status: 'at-risk' },
    ],
    rating: 3.9,
  },
  {
    id: 'dc4', name: 'Raj Kapoor', role: 'Backend Engineer', department: 'Engineering',
    goals: [
      { objective: 'Build Real-Time Notification Service', progress: 55, status: 'on-track' },
    ],
    rating: 4.0,
  },
];

// ========== GOAL APPROVAL REQUESTS (FOR MANAGER VIEW) ==========
export interface GoalApprovalRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  employeeRole: string;
  department: string;
  goalObjective: string;
  keyResults: { id: string; title: string }[];
  deadline: string;
  priority: 'high' | 'medium' | 'low';
  submittedDate: string;
  status: 'pending' | 'approved' | 'rejected' | 'revision-requested';
  managerNotes?: string;
  points?: number;
}

export const goalApprovalRequests: GoalApprovalRequest[] = [
  {
    id: 'gar1', employeeId: 'emp1', employeeName: 'Alex Johnson', employeeRole: 'Senior Backend Engineer',
    department: 'Engineering', goalObjective: 'Implement GraphQL API Layer',
    keyResults: [
      { id: 'gkr1', title: 'Migrate 5 REST endpoints to GraphQL' },
      { id: 'gkr2', title: 'Achieve <100ms query response time' },
      { id: 'gkr3', title: 'Complete API documentation' },
    ],
    deadline: '2026-06-30', priority: 'high', submittedDate: '2026-03-10', status: 'pending',
  },
  {
    id: 'gar2', employeeId: 'emp2', employeeName: 'Emily Rodriguez', employeeRole: 'Frontend Engineer',
    department: 'Engineering', goalObjective: 'Build Design System Component Library',
    keyResults: [
      { id: 'gkr4', title: 'Create 30 reusable components' },
      { id: 'gkr5', title: 'Achieve 100% Storybook coverage' },
      { id: 'gkr6', title: 'Reduce UI inconsistencies by 80%' },
    ],
    deadline: '2026-05-31', priority: 'medium', submittedDate: '2026-03-08', status: 'pending',
  },
  {
    id: 'gar3', employeeId: 'emp3', employeeName: 'Rachel Green', employeeRole: 'Content Marketing Manager',
    department: 'Marketing', goalObjective: 'Launch Video Content Strategy',
    keyResults: [
      { id: 'gkr7', title: 'Produce 8 product demo videos' },
      { id: 'gkr8', title: 'Achieve 50K views on YouTube channel' },
      { id: 'gkr9', title: 'Increase social engagement by 40%' },
    ],
    deadline: '2026-07-31', priority: 'low', submittedDate: '2026-03-11', status: 'pending',
  },
  {
    id: 'gar4', employeeId: 'emp4', employeeName: 'James Wilson', employeeRole: 'Enterprise Account Executive',
    department: 'Sales', goalObjective: 'Expand into Healthcare Vertical',
    keyResults: [
      { id: 'gkr10', title: 'Close 3 healthcare enterprise deals' },
      { id: 'gkr11', title: 'Build healthcare-specific sales deck' },
      { id: 'gkr12', title: 'Generate $2M pipeline in healthcare' },
    ],
    deadline: '2026-06-30', priority: 'high', submittedDate: '2026-03-09', status: 'approved', points: 85, managerNotes: 'Great initiative. Aligns well with company strategy.',
  },
  {
    id: 'gar5', employeeId: 'emp5', employeeName: 'Nina Patel', employeeRole: 'Product Designer',
    department: 'Design', goalObjective: 'Redesign Mobile App Experience',
    keyResults: [
      { id: 'gkr13', title: 'Complete user research with 30 users' },
      { id: 'gkr14', title: 'Deliver high-fidelity mobile prototypes' },
      { id: 'gkr15', title: 'Improve mobile NPS from 35 to 55' },
    ],
    deadline: '2026-06-15', priority: 'medium', submittedDate: '2026-03-07', status: 'pending',
  },
];