import { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Calendar, Users, Edit2, Trash2, X, RotateCcw, Clock, CheckCircle2 } from 'lucide-react';
import { reviewCycles as initialCycles, type ReviewCycle } from '../../data/mockData';
import { StatusBadge } from '../shared/StatusBadge';
import { StatCard } from '../shared/StatCard';

export function ReviewCycleManagement() {
  const navigate = useNavigate();
  const [cycles, setCycles] = useState(initialCycles);

  const activeCycle = cycles.find(c => c.status === 'active');
  const totalParticipants = cycles.reduce((s, c) => s + c.participants, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
            <span className="text-[11px] text-indigo-600 tracking-widest uppercase">Review Management</span>
          </div>
          <h1 className="text-slate-900 tracking-tight">Review Cycles</h1>
          <p className="text-[13px] text-slate-500 mt-0.5">Create and manage performance review cycles</p>
        </div>
        <button
          onClick={() => navigate('/performance/reviews/create')}
          className="flex items-center gap-2 px-3.5 py-2 bg-emerald-500 text-white rounded-xl text-[13px] hover:bg-emerald-600 transition-all shadow-md shadow-emerald-200/50"
        >
          <Plus className="w-3.5 h-3.5" /> New Cycle
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Cycles" value={cycles.length} icon={RotateCcw} iconBg="bg-indigo-50" iconColor="text-indigo-600" index={0} />
        <StatCard label="Active" value={cycles.filter(c => c.status === 'active').length} icon={Clock} iconBg="bg-emerald-50" iconColor="text-emerald-600" index={1} />
        <StatCard label="Participants" value={totalParticipants} icon={Users} iconBg="bg-violet-50" iconColor="text-violet-600" index={2} />
        <StatCard label="Completed" value={cycles.filter(c => c.status === 'completed').length} icon={CheckCircle2} iconBg="bg-slate-100" iconColor="text-slate-600" index={3} />
      </div>

      {/* Active Cycle Banner */}
      {activeCycle && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-r from-indigo-600 to-violet-600 rounded-2xl p-5 text-white relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4" />
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-md uppercase tracking-wider">Active Now</span>
            </div>
            <h3 className="text-white text-lg mb-1">{activeCycle.name}</h3>
            <div className="flex items-center gap-4 text-white/70 text-[12px] mb-3">
              <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {new Date(activeCycle.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {new Date(activeCycle.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
              <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {activeCycle.participants} participants</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex-1 h-1.5 bg-white/20 rounded-full overflow-hidden max-w-xs">
                <div className="h-full bg-white/80 rounded-full" style={{ width: '65%' }} />
              </div>
              <span className="text-[11px] text-white/70">65% complete</span>
            </div>
          </div>
        </motion.div>
      )}

      {/* Cycles Cards */}
      <div>
        <h3 className="text-sm text-slate-900 mb-3">All Cycles</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {cycles.map((cycle, i) => {
            const startDate = new Date(cycle.startDate);
            const endDate = new Date(cycle.endDate);
            const now = new Date();
            const totalDays = Math.max((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24), 1);
            const elapsed = Math.max(0, Math.min(totalDays, (now.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)));
            const progress = cycle.status === 'completed' ? 100 : cycle.status === 'draft' ? 0 : Math.round((elapsed / totalDays) * 100);

            return (
              <motion.div
                key={cycle.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, duration: 0.3 }}
                className="group bg-white rounded-xl border border-slate-200/60 p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.06)] transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1 min-w-0">
                    <h4 className="text-[13px] text-slate-900 mb-0.5">{cycle.name}</h4>
                    <div className="flex items-center gap-3 text-[11px] text-slate-400">
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{startDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {endDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    </div>
                  </div>
                  <StatusBadge status={cycle.status} size="xs" />
                </div>

                <div className="flex items-center gap-3 mb-3">
                  <div className="flex-1 h-1 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        cycle.status === 'completed' ? 'bg-emerald-500' :
                        cycle.status === 'active' ? 'bg-indigo-500' :
                        'bg-slate-300'
                      }`}
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <span className="text-[10px] text-slate-400 tabular-nums">{progress}%</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 text-[11px] text-slate-500">
                      <Users className="w-3 h-3 text-slate-400" /> {cycle.participants}
                    </span>
                    <div className="flex gap-1">
                      {cycle.reviewType.map(t => (
                        <span key={t} className="text-[9px] bg-slate-50 text-slate-500 px-1.5 py-0.5 rounded capitalize ring-1 ring-slate-100">{t}</span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-1.5 rounded-lg hover:bg-slate-50 transition-colors">
                      <Edit2 className="w-3.5 h-3.5 text-slate-400" />
                    </button>
                    <button className="p-1.5 rounded-lg hover:bg-red-50 transition-colors group/del">
                      <Trash2 className="w-3.5 h-3.5 text-slate-400 group-hover/del:text-red-500" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Modal has been moved to a separate page */}
    </div>
  );
}