import { useRole } from '../../context/RoleContext';
import { Navigate } from 'react-router';
import { MyGoals } from '../employee/MyGoals';

export function PerformanceIndex() {
  const { role } = useRole();

  switch (role) {
    case 'admin':
      return <Navigate to="/performance/goals" replace />;
    case 'manager':
      return <Navigate to="/performance/team-goals" replace />;
    case 'employee':
      return <MyGoals />;
    default:
      return <Navigate to="/performance/goals" replace />;
  }
}