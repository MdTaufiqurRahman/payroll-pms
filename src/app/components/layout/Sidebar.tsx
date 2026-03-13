import { NavLink, useLocation } from 'react-router';
import {
  LayoutDashboard, Users, CalendarCheck, CircleDollarSign, BarChart3, Settings, ChevronDown, ChevronRight,
  Target, ClipboardCheck, UsersRound, FileEdit, ClipboardList, RotateCcw,
  Banknote, FileText, PieChart, Layers, Receipt,
} from 'lucide-react';
import { useState } from 'react';
import { useRole } from '../../context/RoleContext';

const mainNav = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
  { label: 'Employees', icon: Users, path: '/employees' },
  { label: 'Attendance', icon: CalendarCheck, path: '/attendance' },
  { label: 'Payroll', icon: CircleDollarSign, path: '/payroll', expandable: true },
  { label: 'Performance', icon: Target, path: '/performance', expandable: true },
  { label: 'Reports', icon: BarChart3, path: '/reports' },
  { label: 'Settings', icon: Settings, path: '/settings' },
];

const performanceSubNav: Record<string, { label: string; icon: React.ElementType; path: string }[]> = {
  admin: [
    { label: 'Company Goals', icon: Target, path: '/performance/goals' },
    { label: 'Review Cycles', icon: RotateCcw, path: '/performance/reviews' },
  ],
  manager: [
    { label: 'Team Goals', icon: UsersRound, path: '/performance/team-goals' },
    { label: 'Employee Reviews', icon: ClipboardList, path: '/performance/employee-reviews' },
  ],
  employee: [
    { label: 'Goals / OKR', icon: Target, path: '/performance' },
    { label: 'Performance Review', icon: FileEdit, path: '/performance/review' },
  ],
};

const payrollSubNav: Record<string, { label: string; icon: React.ElementType; path: string }[]> = {
  admin: [
    { label: 'Overview', icon: LayoutDashboard, path: '/payroll' },
    { label: 'Salary Structure', icon: Layers, path: '/payroll/salary-structure' },
    { label: 'Generate Payroll', icon: Banknote, path: '/payroll/generate' },
    { label: 'Payslips', icon: Receipt, path: '/payroll/payslips' },
    { label: 'Reports', icon: PieChart, path: '/payroll/reports' },
  ],
  manager: [
    { label: 'Overview', icon: LayoutDashboard, path: '/payroll' },
    { label: 'Team Payroll', icon: UsersRound, path: '/payroll/generate' },
    { label: 'Reports', icon: PieChart, path: '/payroll/reports' },
  ],
  employee: [
    { label: 'My Payroll', icon: LayoutDashboard, path: '/payroll' },
    { label: 'My Payslips', icon: Receipt, path: '/payroll/payslips' },
  ],
};

export function Sidebar() {
  const location = useLocation();
  const { role } = useRole();
  const [perfExpanded, setPerfExpanded] = useState(location.pathname.startsWith('/performance'));
  const [payrollExpanded, setPayrollExpanded] = useState(location.pathname.startsWith('/payroll'));
  const isPerformancePage = location.pathname.startsWith('/performance');
  const isPayrollPage = location.pathname.startsWith('/payroll');

  const renderExpandableSection = (
    item: typeof mainNav[0],
    isExpanded: boolean,
    setExpanded: (val: boolean) => void,
    isActivePage: boolean,
    subNav: { label: string; icon: React.ElementType; path: string }[],
  ) => (
    <li key={item.path} className="relative">
      <button
        onClick={() => setExpanded(!isExpanded)}
        className={`w-full flex items-center gap-3 px-4 py-3 text-[14px] font-medium transition-all duration-150 rounded-xl ${
          isActivePage
            ? 'bg-indigo-50/80 text-indigo-700 shadow-sm border-l-[3px] border-indigo-500 rounded-l-sm'
            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 border-l-[3px] border-transparent'
        }`}
      >
        <item.icon className={`w-[18px] h-[18px] ${isActivePage ? 'text-indigo-600' : 'text-slate-500'}`} />
        <span className="flex-1 text-left">{item.label}</span>
        {isExpanded ? <ChevronDown className="w-4 h-4 opacity-50" /> : <ChevronRight className="w-4 h-4 opacity-50" />}
      </button>
      {isExpanded && (
        <div className="relative mt-1 mb-2">
          <div className="absolute left-[23px] top-0 bottom-0 w-px bg-slate-200" />
          <ul className="space-y-1 ml-10 pr-2">
            {subNav.map(sub => (
              <li key={sub.path}>
                <NavLink
                  to={sub.path}
                  end
                  className={({ isActive: active }) =>
                    `flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-[14px] transition-all duration-150 relative ${
                      active
                        ? 'bg-indigo-50/80 text-indigo-700 font-medium shadow-sm'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`
                  }
                >
                  {({ isActive: active }) => (
                    <>
                      <sub.icon className={`w-[16px] h-[16px] ${active ? 'text-indigo-600' : 'text-slate-400'}`} />
                      <span>{sub.label}</span>
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </li>
  );

  return (
    <aside className="w-[260px] bg-slate-50 h-screen flex flex-col flex-shrink-0 border-r border-slate-200 shadow-sm z-20 relative">
      {/* Logo */}
      <div className="h-20 flex items-center px-6 mt-2 mb-2">
        <span className="text-[22px] font-bold text-slate-800 tracking-tight flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
            <CircleDollarSign className="w-5 h-5" />
          </div>
          PeopleOS
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-2 px-3">
        <ul className="space-y-1">
          {mainNav.map(item => {
            const isPerf = item.path === '/performance';
            const isPayroll = item.path === '/payroll';

            if (isPerf) {
              return renderExpandableSection(
                item, perfExpanded, setPerfExpanded, isPerformancePage,
                performanceSubNav[role],
              );
            }

            if (isPayroll) {
              return renderExpandableSection(
                item, payrollExpanded, setPayrollExpanded, isPayrollPage,
                payrollSubNav[role],
              );
            }

            return (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive: active }) =>
                    `flex items-center gap-3 px-4 py-3 text-[14px] font-medium transition-all duration-150 rounded-xl ${
                      active
                        ? 'bg-indigo-50/80 text-indigo-700 shadow-sm border-l-[3px] border-indigo-500 rounded-l-sm'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 border-l-[3px] border-transparent'
                    }`
                  }
                >
                  {({ isActive: active }) => (
                    <>
                      <item.icon className={`w-[18px] h-[18px] ${active ? 'text-indigo-600' : 'text-slate-500'}`} />
                      <span>{item.label}</span>
                    </>
                  )}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
