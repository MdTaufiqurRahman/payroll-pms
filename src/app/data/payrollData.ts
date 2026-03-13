// ========== PAYROLL MODULE MOCK DATA ==========

// ========== FISCAL YEAR & PAYROLL CONFIG ==========
export type PayFrequency = 'weekly' | 'bi-weekly' | 'semi-monthly' | 'monthly' | 'custom';

export interface FiscalYear {
  id: string;
  label: string;
  startDate: string;
  endDate: string;
  status: 'active' | 'closed' | 'upcoming';
}

export interface PayrollConfig {
  id: string;
  fiscalYearId: string;
  frequency: PayFrequency;
  // for monthly: day of month (1-28); for weekly: day of week (0=Sun..6=Sat)
  payDay: number;
  // for custom: specific dates array
  customDates?: string[];
  cutoffDaysBefore: number; // days before payDay to close payroll input
  autoGenerate: boolean;
  approvalRequired: boolean;
  label: string;
}

export const fiscalYears: FiscalYear[] = [
  { id: 'fy-2026', label: 'FY 2025-2026', startDate: '2025-07-01', endDate: '2026-06-30', status: 'active' },
  { id: 'fy-2025', label: 'FY 2024-2025', startDate: '2024-07-01', endDate: '2025-06-30', status: 'closed' },
  { id: 'fy-2027', label: 'FY 2026-2027', startDate: '2026-07-01', endDate: '2027-06-30', status: 'upcoming' },
];

export const payrollConfigs: PayrollConfig[] = [
  {
    id: 'cfg-1', fiscalYearId: 'fy-2026', frequency: 'monthly', payDay: 25,
    cutoffDaysBefore: 5, autoGenerate: false, approvalRequired: true,
    label: 'Monthly — 25th of every month',
  },
  {
    id: 'cfg-2', fiscalYearId: 'fy-2026', frequency: 'weekly', payDay: 5, // Friday
    cutoffDaysBefore: 1, autoGenerate: true, approvalRequired: true,
    label: 'Weekly — Every Friday',
  },
  {
    id: 'cfg-3', fiscalYearId: 'fy-2026', frequency: 'bi-weekly', payDay: 5,
    cutoffDaysBefore: 2, autoGenerate: false, approvalRequired: true,
    label: 'Bi-Weekly — Every other Friday',
  },
  {
    id: 'cfg-4', fiscalYearId: 'fy-2026', frequency: 'custom', payDay: 0,
    customDates: ['2026-01-10', '2026-01-25', '2026-02-10', '2026-02-25'],
    cutoffDaysBefore: 3, autoGenerate: false, approvalRequired: true,
    label: 'Custom — 10th & 25th (Semi-monthly)',
  },
];

// ========== FISCAL YEAR QUARTERLY SUMMARY ==========
export interface QuarterlySummary {
  quarter: string;
  label: string;
  months: string[];
  totalPaid: number;
  totalRuns: number;
  employees: number;
  status: 'completed' | 'in-progress' | 'upcoming';
}

export const quarterlyData: QuarterlySummary[] = [
  { quarter: 'Q1', label: 'Jul - Sep 2025', months: ['Jul 2025', 'Aug 2025', 'Sep 2025'], totalPaid: 2_385_000, totalRuns: 3, employees: 149, status: 'completed' },
  { quarter: 'Q2', label: 'Oct - Dec 2025', months: ['Oct 2025', 'Nov 2025', 'Dec 2025'], totalPaid: 2_473_000, totalRuns: 3, employees: 153, status: 'completed' },
  { quarter: 'Q3', label: 'Jan - Mar 2026', months: ['Jan 2026', 'Feb 2026', 'Mar 2026'], totalPaid: 1_689_250, totalRuns: 2, employees: 156, status: 'in-progress' },
  { quarter: 'Q4', label: 'Apr - Jun 2026', months: ['Apr 2026', 'May 2026', 'Jun 2026'], totalPaid: 0, totalRuns: 0, employees: 0, status: 'upcoming' },
];

export interface PayrollKPI {
  label: string;
  value: string;
  change: string;
  changeType: 'positive' | 'negative' | 'neutral';
}

export interface PayrollRun {
  id: string;
  period: string;
  runDate: string;
  status: 'draft' | 'generated' | 'approved' | 'paid';
  totalAmount: number;
  employeeCount: number;
  department?: string;
  frequency?: PayFrequency;
  fiscalYearId?: string;
}

export interface EmployeePayroll {
  id: string;
  name: string;
  avatar: string;
  department: string;
  designation: string;
  payType: 'monthly' | 'hourly';
  // Monthly fields
  grossSalary: number;
  basicSalary: number;
  houseRent: number;
  medical: number;
  transport: number;
  specialAllowance: number;
  // Hourly fields
  hourlyRate: number;
  hoursWorked: number;
  overtimeHours: number;
  overtimeRate: number; // multiplier, e.g. 1.5
  // Common
  tax: number;
  providentFund: number;
  loanDeduction: number;
  latePenalty: number;
  totalDeductions: number;
  netPay: number;
  status: 'draft' | 'generated' | 'approved' | 'paid';
  bankAccount: string;
}

export interface SalaryComponent {
  id: string;
  name: string;
  type: 'earning' | 'deduction';
  calculationType: 'fixed' | 'percentage';
  value: number;
  basedOn?: string;
  taxable: boolean;
  active: boolean;
}

export interface SalaryStructure {
  id: string;
  name: string;
  effectiveDate: string;
  payFrequency: 'monthly' | 'bi-weekly' | 'weekly' | 'hourly';
  employeeCount: number;
  status: 'active' | 'inactive' | 'draft';
  // Eligibility criteria
  eligibility: {
    departments: string[];        // empty = all departments
    designationLevels: string[];  // e.g. 'Junior', 'Mid', 'Senior', 'Lead', 'Manager', 'Director', 'C-Level'
    employmentTypes: string[];    // 'full-time', 'part-time', 'contract', 'intern'
    minExperienceYears?: number;
    maxExperienceYears?: number;
    description: string;          // human-readable summary
  };
  earnings: SalaryComponent[];
  deductions: SalaryComponent[];
}

export interface MonthlyPayrollTrend {
  month: string;
  amount: number;
  employees: number;
}

export interface DepartmentSalary {
  department: string;
  totalSalary: number;
  avgSalary: number;
  employees: number;
  color: string;
}

// ========== KPI DATA ==========
export const payrollKPIs: PayrollKPI[] = [
  { label: 'Total Payroll', value: '$847,250', change: '+3.2%', changeType: 'positive' },
  { label: 'Employees Paid', value: '156', change: '+4', changeType: 'positive' },
  { label: 'Pending Payroll', value: '$124,800', change: '12 pending', changeType: 'neutral' },
  { label: 'Total Deductions', value: '$186,340', change: '-1.8%', changeType: 'negative' },
];

// ========== MONTHLY TREND ==========
export const monthlyTrend: MonthlyPayrollTrend[] = [
  { month: 'Aug', amount: 780000, employees: 148 },
  { month: 'Sep', amount: 795000, employees: 149 },
  { month: 'Oct', amount: 810000, employees: 151 },
  { month: 'Nov', amount: 825000, employees: 153 },
  { month: 'Dec', amount: 838000, employees: 154 },
  { month: 'Jan', amount: 842000, employees: 155 },
  { month: 'Feb', amount: 847250, employees: 156 },
];

// ========== DEPARTMENT DISTRIBUTION ==========
export const departmentSalaries: DepartmentSalary[] = [
  { department: 'Engineering', totalSalary: 320000, avgSalary: 7619, employees: 42, color: '#4F46E5' },
  { department: 'Sales', totalSalary: 185000, avgSalary: 5286, employees: 35, color: '#10B981' },
  { department: 'Marketing', totalSalary: 145000, avgSalary: 5179, employees: 28, color: '#F59E0B' },
  { department: 'Operations', totalSalary: 98000, avgSalary: 4455, employees: 22, color: '#8B5CF6' },
  { department: 'Finance', totalSalary: 54000, avgSalary: 3000, employees: 18, color: '#06B6D4' },
  { department: 'HR', totalSalary: 45250, avgSalary: 3771, employees: 12, color: '#EC4899' },
];

// ========== PAYROLL RUNS ==========
export const payrollRuns: PayrollRun[] = [
  { id: 'pr-1', period: 'March 2026', runDate: '2026-03-25', status: 'draft', totalAmount: 847250, employeeCount: 156, frequency: 'monthly', fiscalYearId: 'fy-2026' },
  { id: 'pr-2', period: 'February 2026', runDate: '2026-02-25', status: 'paid', totalAmount: 842000, employeeCount: 155, frequency: 'monthly', fiscalYearId: 'fy-2026' },
  { id: 'pr-3', period: 'January 2026', runDate: '2026-01-25', status: 'paid', totalAmount: 838000, employeeCount: 154, frequency: 'monthly', fiscalYearId: 'fy-2026' },
  { id: 'pr-4', period: 'December 2025', runDate: '2025-12-25', status: 'paid', totalAmount: 825000, employeeCount: 153, frequency: 'monthly', fiscalYearId: 'fy-2026' },
  { id: 'pr-5', period: 'November 2025', runDate: '2025-11-25', status: 'paid', totalAmount: 810000, employeeCount: 151, frequency: 'monthly', fiscalYearId: 'fy-2026' },
  { id: 'pr-6', period: 'Week 10, Mar 2026', runDate: '2026-03-06', status: 'draft', totalAmount: 42500, employeeCount: 18, frequency: 'weekly', fiscalYearId: 'fy-2026' },
  { id: 'pr-7', period: 'Week 9, Feb 2026', runDate: '2026-02-27', status: 'paid', totalAmount: 41800, employeeCount: 18, frequency: 'weekly', fiscalYearId: 'fy-2026' },
  { id: 'pr-8', period: 'Week 8, Feb 2026', runDate: '2026-02-20', status: 'paid', totalAmount: 43100, employeeCount: 18, frequency: 'weekly', fiscalYearId: 'fy-2026' },
  { id: 'pr-9', period: 'October 2025', runDate: '2025-10-25', status: 'paid', totalAmount: 795000, employeeCount: 149, frequency: 'monthly', fiscalYearId: 'fy-2026' },
  { id: 'pr-10', period: 'September 2025', runDate: '2025-09-25', status: 'paid', totalAmount: 780000, employeeCount: 148, frequency: 'monthly', fiscalYearId: 'fy-2026' },
  { id: 'pr-11', period: 'August 2025', runDate: '2025-08-25', status: 'paid', totalAmount: 768000, employeeCount: 147, frequency: 'monthly', fiscalYearId: 'fy-2026' },
  { id: 'pr-12', period: 'July 2025', runDate: '2025-07-25', status: 'paid', totalAmount: 755000, employeeCount: 145, frequency: 'monthly', fiscalYearId: 'fy-2026' },
];

// ========== EMPLOYEE PAYROLL ==========
export const employeePayrolls: EmployeePayroll[] = [
  {
    id: 'ep-1', name: 'Alex Johnson', avatar: 'AJ', department: 'Engineering', designation: 'Senior Software Engineer',
    payType: 'monthly', hourlyRate: 0, hoursWorked: 0, overtimeHours: 0, overtimeRate: 0,
    grossSalary: 9500, basicSalary: 5700, houseRent: 1425, medical: 950, transport: 475, specialAllowance: 950,
    tax: 1425, providentFund: 570, loanDeduction: 0, latePenalty: 0, totalDeductions: 1995, netPay: 7505,
    status: 'generated', bankAccount: '****4521',
  },
  {
    id: 'ep-2', name: 'Sarah Chen', avatar: 'SC', department: 'Engineering', designation: 'Engineering Manager',
    payType: 'monthly', hourlyRate: 0, hoursWorked: 0, overtimeHours: 0, overtimeRate: 0,
    grossSalary: 12000, basicSalary: 7200, houseRent: 1800, medical: 1200, transport: 600, specialAllowance: 1200,
    tax: 2160, providentFund: 720, loanDeduction: 500, latePenalty: 0, totalDeductions: 3380, netPay: 8620,
    status: 'approved', bankAccount: '****7832',
  },
  {
    id: 'ep-3', name: 'Michael Torres', avatar: 'MT', department: 'Sales', designation: 'Sales Director',
    payType: 'monthly', hourlyRate: 0, hoursWorked: 0, overtimeHours: 0, overtimeRate: 0,
    grossSalary: 11000, basicSalary: 6600, houseRent: 1650, medical: 1100, transport: 550, specialAllowance: 1100,
    tax: 1980, providentFund: 660, loanDeduction: 0, latePenalty: 0, totalDeductions: 2640, netPay: 8360,
    status: 'generated', bankAccount: '****3156',
  },
  {
    id: 'ep-4', name: 'Emily Rodriguez', avatar: 'ER', department: 'Engineering', designation: 'Frontend Developer',
    payType: 'hourly', hourlyRate: 45, hoursWorked: 168, overtimeHours: 12, overtimeRate: 1.5,
    grossSalary: 8370, basicSalary: 0, houseRent: 0, medical: 0, transport: 0, specialAllowance: 0,
    tax: 1088, providentFund: 502, loanDeduction: 200, latePenalty: 0, totalDeductions: 1790, netPay: 6580,
    status: 'draft', bankAccount: '****9044',
  },
  {
    id: 'ep-5', name: 'Jessica Park', avatar: 'JP', department: 'Marketing', designation: 'Content Marketing Lead',
    payType: 'monthly', hourlyRate: 0, hoursWorked: 0, overtimeHours: 0, overtimeRate: 0,
    grossSalary: 6500, basicSalary: 3900, houseRent: 975, medical: 650, transport: 325, specialAllowance: 650,
    tax: 780, providentFund: 390, loanDeduction: 0, latePenalty: 50, totalDeductions: 1220, netPay: 5280,
    status: 'generated', bankAccount: '****2287',
  },
  {
    id: 'ep-6', name: 'David Kim', avatar: 'DK', department: 'Finance', designation: 'Financial Analyst',
    payType: 'hourly', hourlyRate: 35, hoursWorked: 160, overtimeHours: 8, overtimeRate: 1.5,
    grossSalary: 6020, basicSalary: 0, houseRent: 0, medical: 0, transport: 0, specialAllowance: 0,
    tax: 783, providentFund: 361, loanDeduction: 0, latePenalty: 0, totalDeductions: 1144, netPay: 4876,
    status: 'paid', bankAccount: '****6673',
  },
  {
    id: 'ep-7', name: 'Rachel Green', avatar: 'RG', department: 'Marketing', designation: 'Brand Manager',
    payType: 'monthly', hourlyRate: 0, hoursWorked: 0, overtimeHours: 0, overtimeRate: 0,
    grossSalary: 7200, basicSalary: 4320, houseRent: 1080, medical: 720, transport: 360, specialAllowance: 720,
    tax: 936, providentFund: 432, loanDeduction: 300, latePenalty: 0, totalDeductions: 1668, netPay: 5532,
    status: 'approved', bankAccount: '****1190',
  },
  {
    id: 'ep-8', name: 'James Wilson', avatar: 'JW', department: 'Sales', designation: 'Enterprise Account Executive',
    payType: 'monthly', hourlyRate: 0, hoursWorked: 0, overtimeHours: 0, overtimeRate: 0,
    grossSalary: 8500, basicSalary: 5100, houseRent: 1275, medical: 850, transport: 425, specialAllowance: 850,
    tax: 1275, providentFund: 510, loanDeduction: 0, latePenalty: 0, totalDeductions: 1785, netPay: 6715,
    status: 'generated', bankAccount: '****5548',
  },
  {
    id: 'ep-9', name: 'Nina Patel', avatar: 'NP', department: 'HR', designation: 'HR Business Partner',
    payType: 'hourly', hourlyRate: 40, hoursWorked: 160, overtimeHours: 5, overtimeRate: 1.5,
    grossSalary: 6700, basicSalary: 0, houseRent: 0, medical: 0, transport: 0, specialAllowance: 0,
    tax: 871, providentFund: 402, loanDeduction: 0, latePenalty: 0, totalDeductions: 1273, netPay: 5427,
    status: 'draft', bankAccount: '****8891',
  },
  {
    id: 'ep-10', name: 'Kevin Brown', avatar: 'KB', department: 'Operations', designation: 'IT Operations Manager',
    payType: 'monthly', hourlyRate: 0, hoursWorked: 0, overtimeHours: 0, overtimeRate: 0,
    grossSalary: 8200, basicSalary: 4920, houseRent: 1230, medical: 820, transport: 410, specialAllowance: 820,
    tax: 1230, providentFund: 492, loanDeduction: 0, latePenalty: 100, totalDeductions: 1822, netPay: 6378,
    status: 'generated', bankAccount: '****3327',
  },
];

// ========== SALARY STRUCTURES ==========
export const salaryStructures: SalaryStructure[] = [
  {
    id: 'ss-1',
    name: 'Standard Employee Package',
    effectiveDate: '2026-01-01',
    payFrequency: 'monthly',
    employeeCount: 98,
    status: 'active',
    eligibility: {
      departments: [],
      designationLevels: ['Junior', 'Mid', 'Senior'],
      employmentTypes: ['full-time'],
      minExperienceYears: 0,
      maxExperienceYears: 8,
      description: 'All departments · Full-time · Junior to Senior level · 0-8 years experience',
    },
    earnings: [
      { id: 'e1', name: 'Basic Salary', type: 'earning', calculationType: 'percentage', value: 60, basedOn: 'CTC', taxable: true, active: true },
      { id: 'e2', name: 'House Rent Allowance', type: 'earning', calculationType: 'percentage', value: 25, basedOn: 'Basic', taxable: true, active: true },
      { id: 'e3', name: 'Medical Allowance', type: 'earning', calculationType: 'percentage', value: 10, basedOn: 'Basic', taxable: false, active: true },
      { id: 'e4', name: 'Transport Allowance', type: 'earning', calculationType: 'fixed', value: 500, taxable: false, active: true },
      { id: 'e5', name: 'Special Allowance', type: 'earning', calculationType: 'percentage', value: 10, basedOn: 'Basic', taxable: true, active: true },
    ],
    deductions: [
      { id: 'd1', name: 'Income Tax', type: 'deduction', calculationType: 'percentage', value: 15, basedOn: 'Gross', taxable: false, active: true },
      { id: 'd2', name: 'Provident Fund', type: 'deduction', calculationType: 'percentage', value: 10, basedOn: 'Basic', taxable: false, active: true },
      { id: 'd3', name: 'Loan Deduction', type: 'deduction', calculationType: 'fixed', value: 0, taxable: false, active: false },
      { id: 'd4', name: 'Late Penalty', type: 'deduction', calculationType: 'fixed', value: 50, taxable: false, active: true },
    ],
  },
  {
    id: 'ss-2',
    name: 'Senior Management Package',
    effectiveDate: '2026-01-01',
    payFrequency: 'monthly',
    employeeCount: 24,
    status: 'active',
    eligibility: {
      departments: [],
      designationLevels: ['Lead', 'Manager', 'Director', 'C-Level'],
      employmentTypes: ['full-time'],
      minExperienceYears: 5,
      description: 'All departments · Full-time · Lead+ level · 5+ years experience',
    },
    earnings: [
      { id: 'e6', name: 'Basic Salary', type: 'earning', calculationType: 'percentage', value: 55, basedOn: 'CTC', taxable: true, active: true },
      { id: 'e7', name: 'House Rent Allowance', type: 'earning', calculationType: 'percentage', value: 30, basedOn: 'Basic', taxable: true, active: true },
      { id: 'e8', name: 'Medical Allowance', type: 'earning', calculationType: 'percentage', value: 12, basedOn: 'Basic', taxable: false, active: true },
      { id: 'e9', name: 'Transport Allowance', type: 'earning', calculationType: 'fixed', value: 800, taxable: false, active: true },
      { id: 'e10', name: 'Special Allowance', type: 'earning', calculationType: 'percentage', value: 15, basedOn: 'Basic', taxable: true, active: true },
    ],
    deductions: [
      { id: 'd5', name: 'Income Tax', type: 'deduction', calculationType: 'percentage', value: 20, basedOn: 'Gross', taxable: false, active: true },
      { id: 'd6', name: 'Provident Fund', type: 'deduction', calculationType: 'percentage', value: 12, basedOn: 'Basic', taxable: false, active: true },
      { id: 'd7', name: 'Loan Deduction', type: 'deduction', calculationType: 'fixed', value: 0, taxable: false, active: false },
      { id: 'd8', name: 'Late Penalty', type: 'deduction', calculationType: 'fixed', value: 100, taxable: false, active: true },
    ],
  },
  {
    id: 'ss-3',
    name: 'Intern / Trainee Package',
    effectiveDate: '2026-02-01',
    payFrequency: 'monthly',
    employeeCount: 34,
    status: 'active',
    eligibility: {
      departments: [],
      designationLevels: ['Intern', 'Trainee'],
      employmentTypes: ['intern', 'part-time'],
      maxExperienceYears: 1,
      description: 'All departments · Intern/Part-time · Trainee level · Up to 1 year',
    },
    earnings: [
      { id: 'e11', name: 'Basic Salary', type: 'earning', calculationType: 'percentage', value: 70, basedOn: 'CTC', taxable: true, active: true },
      { id: 'e12', name: 'Transport Allowance', type: 'earning', calculationType: 'fixed', value: 300, taxable: false, active: true },
      { id: 'e13', name: 'Meal Allowance', type: 'earning', calculationType: 'fixed', value: 200, taxable: false, active: true },
    ],
    deductions: [
      { id: 'd9', name: 'Income Tax', type: 'deduction', calculationType: 'percentage', value: 5, basedOn: 'Gross', taxable: false, active: true },
      { id: 'd10', name: 'Insurance', type: 'deduction', calculationType: 'fixed', value: 150, taxable: false, active: true },
    ],
  },
  {
    id: 'ss-4',
    name: 'Hourly Rate Structure',
    effectiveDate: '2026-01-15',
    payFrequency: 'hourly',
    employeeCount: 18,
    status: 'active',
    eligibility: {
      departments: ['Engineering', 'Operations'],
      designationLevels: ['Junior', 'Mid', 'Senior'],
      employmentTypes: ['contract', 'part-time'],
      description: 'Engineering & Operations · Contract/Part-time · Hourly-based pay',
    },
    earnings: [
      { id: 'e14', name: 'Base Hourly Rate', type: 'earning', calculationType: 'fixed', value: 40, taxable: true, active: true },
      { id: 'e15', name: 'Overtime Rate (1.5x)', type: 'earning', calculationType: 'fixed', value: 60, taxable: true, active: true },
      { id: 'e16', name: 'Night Shift Differential', type: 'earning', calculationType: 'fixed', value: 5, taxable: true, active: true },
    ],
    deductions: [
      { id: 'd11', name: 'Income Tax', type: 'deduction', calculationType: 'percentage', value: 13, basedOn: 'Gross', taxable: false, active: true },
      { id: 'd12', name: 'Provident Fund', type: 'deduction', calculationType: 'percentage', value: 6, basedOn: 'Gross', taxable: false, active: true },
    ],
  },
];

// ========== DEPARTMENT PAYROLL SUMMARY FOR REPORTS ==========
export interface DeptPayrollSummary {
  department: string;
  employees: number;
  grossTotal: number;
  deductionsTotal: number;
  netTotal: number;
  avgSalary: number;
}

export const deptPayrollSummary: DeptPayrollSummary[] = [
  { department: 'Engineering', employees: 42, grossTotal: 378000, deductionsTotal: 83160, netTotal: 294840, avgSalary: 9000 },
  { department: 'Sales', employees: 35, grossTotal: 262500, deductionsTotal: 55125, netTotal: 207375, avgSalary: 7500 },
  { department: 'Marketing', employees: 28, grossTotal: 182000, deductionsTotal: 38220, netTotal: 143780, avgSalary: 6500 },
  { department: 'Operations', employees: 22, grossTotal: 132000, deductionsTotal: 27720, netTotal: 104280, avgSalary: 6000 },
  { department: 'Finance', employees: 18, grossTotal: 97200, deductionsTotal: 20412, netTotal: 76788, avgSalary: 5400 },
  { department: 'HR', employees: 12, grossTotal: 72000, deductionsTotal: 15120, netTotal: 56880, avgSalary: 6000 },
];