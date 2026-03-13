import { Navigate } from 'react-router';

export function RedirectToPerformance() {
  return <Navigate to="/payroll" replace />;
}