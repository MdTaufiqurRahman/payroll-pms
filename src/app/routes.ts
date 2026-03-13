import { createBrowserRouter } from 'react-router';
import { Layout } from './components/layout/Layout';
import { PerformanceIndex } from './components/pages/PerformanceIndex';
import { CompanyGoals } from './components/admin/CompanyGoals';
import { CreateGoal } from './components/admin/CreateGoal';
import { ReviewCycleManagement } from './components/admin/ReviewCycleManagement';
import { CreateReviewCycle } from './components/admin/CreateReviewCycle';
import { TeamGoals } from './components/manager/TeamGoals';
import { EmployeeReview } from './components/manager/EmployeeReview';
import { GoalDetails } from './components/employee/GoalDetails';
import { PerformanceReview } from './components/employee/PerformanceReview';
import { PlaceholderPage } from './components/pages/PlaceholderPage';
import { RedirectToPerformance } from './components/pages/RedirectToPerformance';

// Payroll Module
import { PayrollDashboard } from './components/payroll/PayrollDashboard';
import { SalaryStructurePage } from './components/payroll/SalaryStructure';
import { GeneratePayroll } from './components/payroll/GeneratePayroll';
import { Payslips } from './components/payroll/Payslips';
import { PayrollReports } from './components/payroll/PayrollReports';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: RedirectToPerformance },
      { path: 'dashboard', Component: PlaceholderPage },
      { path: 'employees', Component: PlaceholderPage },
      { path: 'attendance', Component: PlaceholderPage },
      { path: 'leave', Component: PlaceholderPage },
      // Payroll
      { path: 'payroll', Component: PayrollDashboard },
      { path: 'payroll/salary-structure', Component: SalaryStructurePage },
      { path: 'payroll/generate', Component: GeneratePayroll },
      { path: 'payroll/payslips', Component: Payslips },
      { path: 'payroll/reports', Component: PayrollReports },
      // Performance
      { path: 'performance', Component: PerformanceIndex },
      { path: 'performance/goals', Component: CompanyGoals },
      { path: 'performance/goals/create', Component: CreateGoal },
      { path: 'performance/reviews', Component: ReviewCycleManagement },
      { path: 'performance/reviews/create', Component: CreateReviewCycle },
      { path: 'performance/team-goals', Component: TeamGoals },
      { path: 'performance/employee-reviews', Component: EmployeeReview },
      { path: 'performance/goal/:goalId', Component: GoalDetails },
      { path: 'performance/review', Component: PerformanceReview },
      // Other
      { path: 'reports', Component: PlaceholderPage },
      { path: 'settings', Component: PlaceholderPage },
      { path: '*', Component: PlaceholderPage },
    ],
  },
]);
