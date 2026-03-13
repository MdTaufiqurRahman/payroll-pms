import { Calendar, User, CheckCircle2, Circle, ArrowUpRight, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import type { Goal } from '../../data/mockData';
import { StatusBadge } from './StatusBadge';
import { ProgressRing } from './ProgressRing';

interface GoalCardProps {
  goal: Goal;
  onClick?: () => void;
  compact?: boolean;
}

function HealthIndicator({ status }: { status: Goal['status'] }) {
  const config = {
    'on-track': { icon: TrendingUp, color: 'text-emerald-500', bg: 'bg-emerald-50', label: 'Healthy' },
    'at-risk': { icon: TrendingDown, color: 'text-amber-500', bg: 'bg-amber-50', label: 'At Risk' },
    'behind': { icon: TrendingDown, color: 'text-red-500', bg: 'bg-red-50', label: 'Behind' },
    'completed': { icon: CheckCircle2, color: 'text-indigo-500', bg: 'bg-indigo-50', label: 'Done' },
    'not-started': { icon: Minus, color: 'text-slate-400', bg: 'bg-slate-50', label: 'Not Started' },
  };
  const c = config[status] || config['not-started'];
  return (
    <div className={`flex items-center gap-1.5 px-2 py-1 rounded-md ${c.bg}`}>
      <c.icon className={`w-3 h-3 ${c.color}`} />
      <span className={`text-[10px] ${c.color}`}>{c.label}</span>
    </div>
  );
}

export function GoalCard({ goal, onClick, compact = false }: GoalCardProps) {
  const completedKRs = goal.keyResults.filter(kr => kr.completed).length;
  const progressColor = goal.progress >= 75 ? '#10b981' : goal.progress >= 50 ? '#6366f1' : goal.progress >= 25 ? '#f59e0b' : '#ef4444';

  return (
    <div
      onClick={onClick}
      className={`group bg-white rounded-2xl border border-slate-200/60 transition-all duration-300 overflow-hidden ${
        onClick ? 'cursor-pointer hover:shadow-lg hover:shadow-indigo-100/40 hover:border-indigo-200/60 hover:-translate-y-0.5' : ''
      }`}
    >
      {/* Top colored accent */}
      <div className="h-[3px] w-full" style={{ background: `linear-gradient(90deg, ${progressColor}40, ${progressColor})`, width: `${goal.progress}%` }} />

      <div className="p-5">
        {/* Header row */}
        <div className="flex items-start gap-4 mb-4">
          <ProgressRing value={goal.progress} size={50} strokeWidth={4} />
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-1.5">
              <h4 className="text-slate-900 flex-1 text-sm leading-snug">{goal.objective}</h4>
              {onClick && (
                <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-500 transition-colors flex-shrink-0 mt-0.5" />
              )}
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <StatusBadge status={goal.status} size="xs" />
              <HealthIndicator status={goal.status} />
            </div>
          </div>
        </div>

        {/* Key Results */}
        {!compact && (
          <div className="space-y-1.5 mb-4">
            {goal.keyResults.map(kr => (
              <div key={kr.id} className="flex items-center gap-2.5 py-1">
                {kr.completed ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                ) : (
                  <Circle className="w-4 h-4 text-slate-300 flex-shrink-0" />
                )}
                <span className={`text-[13px] leading-snug ${kr.completed ? 'text-slate-400 line-through' : 'text-slate-600'}`}>{kr.title}</span>
              </div>
            ))}
          </div>
        )}

        {/* Progress bar */}
        <div className="flex items-center gap-3 mb-4">
          <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700 ease-out"
              style={{ width: `${goal.progress}%`, backgroundColor: progressColor }}
            />
          </div>
          <span className="text-[11px] text-slate-500 tabular-nums whitespace-nowrap">
            {completedKRs}/{goal.keyResults.length} KRs
          </span>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-100/80">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-indigo-100 to-violet-100 flex items-center justify-center flex-shrink-0">
              <User className="w-3 h-3 text-indigo-600" />
            </div>
            <span>{goal.owner}</span>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
            <Calendar className="w-3 h-3" />
            <span>{new Date(goal.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
