import { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { employeeGoals, activeReviewCycle, departmentColleagues } from '../../data/mockData';
import { GoalCard } from '../shared/GoalCard';
import { ProgressRing } from '../shared/ProgressRing';
import { StatusBadge } from '../shared/StatusBadge';
import { ReviewWorkflowStepper } from '../shared/ReviewWorkflowStepper';
import { StatCard } from '../shared/StatCard';
import { Target, CheckCircle2, AlertTriangle, TrendingUp, Users, Eye, EyeOff, Sparkles } from 'lucide-react';

export function MyGoals() {
  const navigate = useNavigate();
  const [showColleagueGoals, setShowColleagueGoals] = useState<string | null>(null);
  const myGoals = [employeeGoals[0], employeeGoals[1], employeeGoals[4]];

  const stats = {
    total: myGoals.length,
    onTrack: myGoals.filter(g => g.status === 'on-track').length,
    atRisk: myGoals.filter(g => g.status === 'at-risk').length,
    completed: myGoals.filter(g => g.status === 'completed').length,
  };

  const pendingActions = [
    { id: 'pr-1', type: 'peer-review', target: 'Sarah Jenkins', dueDate: 'Apr 30', path: '/performance/review' }
  ];

  const avgProgress = Math.round(myGoals.reduce((sum, g) => sum + g.progress, 0) / myGoals.length);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
            <span className="text-[11px] text-indigo-600 tracking-widest uppercase">My Performance</span>
          </div>
          <h1 className="text-slate-900 tracking-tight">My Goals</h1>
          <p className="text-[13px] text-slate-500 mt-0.5">Track your personal OKRs and objectives</p>
        </div>
      </div>

      {/* Pending Actions Alert */}
      {pendingActions.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-indigo-50/50 border border-indigo-100/50 rounded-2xl p-4 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600 flex-shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-slate-900">Pending Action Required</h3>
              <p className="text-[12px] text-slate-500 mt-0.5">You have {pendingActions.length} peer review{pendingActions.length > 1 ? 's' : ''} to complete before {pendingActions[0].dueDate}.</p>
            </div>
          </div>
          <button
            onClick={() => navigate(pendingActions[0].path)}
            className="px-4 py-2 bg-emerald-500 text-white rounded-lg text-[13px] hover:bg-emerald-600 transition-all shadow-md shadow-emerald-200/50"
          >
            Start Review
          </button>
        </motion.div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Active Goals" value={stats.total} icon={Target} iconBg="bg-indigo-50" iconColor="text-indigo-600" index={0} />
        <StatCard label="Overall Progress" value={`${avgProgress}%`} change="+5%" changeType="positive" icon={TrendingUp} iconBg="bg-emerald-50" iconColor="text-emerald-600" index={1} />
        <StatCard label="At Risk" value={stats.atRisk} icon={AlertTriangle} iconBg="bg-red-50" iconColor="text-red-500" index={2} />
        <StatCard label="Completed" value={stats.completed} icon={CheckCircle2} iconBg="bg-slate-100" iconColor="text-slate-500" index={3} />
      </div>

      {/* Review Cycle Progress */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.4 }}
        className="bg-white rounded-2xl border border-slate-200/60 p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
      >
        <div className="flex items-start justify-between mb-5">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-indigo-50">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            </div>
            <div>
              <h3 className="text-sm text-slate-900">{activeReviewCycle.name}</h3>
              <p className="text-[11px] text-slate-400 mt-0.5">{activeReviewCycle.period} · {activeReviewCycle.frequency}</p>
            </div>
          </div>
          <StatusBadge status="in-progress" />
        </div>
        <ReviewWorkflowStepper steps={activeReviewCycle.steps} />
      </motion.div>

      {/* Goals Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm text-slate-900">My Active Goals</h3>
          <span className="text-[11px] text-slate-400">{myGoals.length} objectives</span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {myGoals.map((goal, i) => (
            <motion.div
              key={goal.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 + i * 0.06, duration: 0.35 }}
            >
              <GoalCard goal={goal} onClick={() => navigate(`/performance/goal/${goal.id}`)} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Department Colleagues */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.4 }}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-violet-50">
              <Users className="w-3.5 h-3.5 text-violet-600" />
            </div>
            <div>
              <h3 className="text-sm text-slate-900">Engineering Team</h3>
              <p className="text-[11px] text-slate-400">See what your department colleagues are working on</p>
            </div>
          </div>
          <span className="text-[10px] text-slate-400 bg-slate-100 px-2 py-1 rounded-md">{departmentColleagues.length} colleagues</span>
        </div>

        <div className="space-y-2">
          {departmentColleagues.map((colleague, i) => {
            const isExpanded = showColleagueGoals === colleague.id;
            const avgProg = Math.round(colleague.goals.reduce((s, g) => s + g.progress, 0) / colleague.goals.length);

            return (
              <motion.div
                key={colleague.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.05, duration: 0.3 }}
                className="bg-white rounded-xl border border-slate-200/60 overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.06)] transition-all duration-300"
              >
                <button
                  onClick={() => setShowColleagueGoals(isExpanded ? null : colleague.id)}
                  className="w-full flex items-center gap-3 p-4 text-left hover:bg-slate-50/30 transition-colors"
                >
                  <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-violet-400 to-indigo-500 flex items-center justify-center text-[10px] text-white flex-shrink-0">
                    {colleague.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] text-slate-800">{colleague.name}</p>
                    <p className="text-[11px] text-slate-400">{colleague.role}</p>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <div className="hidden sm:flex items-center gap-2">
                      <ProgressRing value={avgProg} size={32} strokeWidth={2.5} />
                      <span className="text-[10px] text-slate-400">{colleague.goals.length} goals</span>
                    </div>
                    <div className={`p-1 rounded-md transition-colors ${isExpanded ? 'bg-indigo-50' : 'bg-slate-50'}`}>
                      {isExpanded ? <EyeOff className="w-3.5 h-3.5 text-indigo-500" /> : <Eye className="w-3.5 h-3.5 text-slate-400" />}
                    </div>
                  </div>
                </button>

                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    transition={{ duration: 0.25 }}
                    className="border-t border-slate-100"
                  >
                    <div className="p-4 space-y-2">
                      {colleague.goals.map((goal, gi) => (
                        <motion.div
                          key={gi}
                          initial={{ opacity: 0, x: -6 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: gi * 0.06, duration: 0.25 }}
                          className="flex items-center gap-3 p-3 rounded-lg bg-slate-50/70 border border-slate-100"
                        >
                          <ProgressRing value={goal.progress} size={38} strokeWidth={3} />
                          <div className="flex-1 min-w-0">
                            <p className="text-[13px] text-slate-700">{goal.objective}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5">{goal.progress}% complete</p>
                          </div>
                          <StatusBadge status={goal.status} size="xs" />
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
