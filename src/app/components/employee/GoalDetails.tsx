import { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { CheckCircle2, Circle, Calendar, User, Plus, MessageSquare, ArrowLeft, Clock, TrendingUp } from 'lucide-react';
import { employeeGoals } from '../../data/mockData';
import { StatusBadge } from '../shared/StatusBadge';
import { ProgressRing } from '../shared/ProgressRing';

export function GoalDetails() {
  const { goalId } = useParams();
  const navigate = useNavigate();
  const goal = employeeGoals.find(g => g.id === goalId) || employeeGoals[0];

  const [progress, setProgress] = useState(goal.progress);
  const [newNote, setNewNote] = useState('');
  const [checkIns, setCheckIns] = useState(goal.checkIns || []);
  const [showNoteForm, setShowNoteForm] = useState(false);

  const handleAddCheckIn = () => {
    if (!newNote.trim()) return;
    const ci = {
      id: `ci${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      note: newNote,
      progress,
    };
    setCheckIns([ci, ...checkIns]);
    setNewNote('');
    setShowNoteForm(false);
  };

  const completedKRs = goal.keyResults.filter(kr => kr.completed).length;
  const progressColor = progress >= 75 ? '#10b981' : progress >= 50 ? '#6366f1' : progress >= 25 ? '#f59e0b' : '#ef4444';

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Header */}
      <div className="flex items-start gap-3">
        <button onClick={() => navigate('/performance')} className="p-2 rounded-lg hover:bg-white border border-transparent hover:border-slate-200/60 transition-all mt-0.5">
          <ArrowLeft className="w-4 h-4 text-slate-400" />
        </button>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
            <span className="text-[11px] text-indigo-600 tracking-widest uppercase">Goal Details</span>
          </div>
          <h1 className="text-slate-900 tracking-tight">{goal.objective}</h1>
          <div className="flex items-center gap-3 mt-2 flex-wrap">
            <div className="flex items-center gap-1.5 text-[13px] text-slate-500">
              <User className="w-3 h-3" /> {goal.owner}
            </div>
            <div className="flex items-center gap-1.5 text-[13px] text-slate-500">
              <Calendar className="w-3 h-3" /> Due {new Date(goal.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </div>
            <StatusBadge status={goal.status} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-5">
          {/* Key Results */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl border border-slate-200/60 p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-indigo-500" />
                <h3 className="text-sm text-slate-900">Key Results</h3>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-slate-500 bg-slate-50 rounded-md px-2 py-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                {completedKRs}/{goal.keyResults.length} done
              </div>
            </div>
            <div className="space-y-2">
              {goal.keyResults.map(kr => (
                <div key={kr.id} className={`flex items-center gap-3 p-3.5 rounded-xl border transition-all ${
                  kr.completed ? 'bg-emerald-50/40 border-emerald-100' : 'bg-white border-slate-100 hover:bg-slate-50/50'
                }`}>
                  {kr.completed ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  ) : (
                    <Circle className="w-4 h-4 text-slate-300 flex-shrink-0" />
                  )}
                  <span className={`text-[13px] flex-1 ${kr.completed ? 'text-slate-500 line-through' : 'text-slate-700'}`}>{kr.title}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Check-In Notes */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl border border-slate-200/60 p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-indigo-500" />
                <h3 className="text-sm text-slate-900">Weekly Check-Ins</h3>
                <span className="text-[10px] text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">{checkIns.length}</span>
              </div>
              <button
                onClick={() => setShowNoteForm(!showNoteForm)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-[12px] text-emerald-600 border border-emerald-200 rounded-lg hover:bg-emerald-50 transition-all"
              >
                <Plus className="w-3.5 h-3.5" /> Add Check-In
              </button>
            </div>

            {showNoteForm && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mb-4 p-4 bg-indigo-50/30 rounded-xl border border-indigo-100/50"
              >
                <textarea value={newNote} onChange={e => setNewNote(e.target.value)}
                  placeholder="Share your progress update for this week..."
                  rows={3}
                  className="w-full px-3.5 py-2.5 border border-slate-200 rounded-lg text-[13px] focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 resize-none bg-white" />
                <div className="flex justify-end gap-2 mt-2">
                  <button onClick={() => setShowNoteForm(false)} className="px-3 py-1.5 text-[13px] text-slate-600 hover:bg-white rounded-lg transition-colors">Cancel</button>
                  <button onClick={handleAddCheckIn} disabled={!newNote.trim()}
                    className="px-3 py-1.5 text-[13px] bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 disabled:opacity-50 transition-all">Submit</button>
                </div>
              </motion.div>
            )}

            {/* Timeline */}
            <div className="space-y-0">
              {checkIns.map((ci, i) => (
                <div key={ci.id} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className={`w-2.5 h-2.5 rounded-full mt-1.5 ring-3 ${
                      i === 0 ? 'bg-indigo-500 ring-indigo-100' : 'bg-slate-300 ring-slate-100'
                    }`} />
                    {i < checkIns.length - 1 && <div className="w-px flex-1 bg-slate-200 my-1" />}
                  </div>
                  <div className="pb-5 flex-1">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-[11px] text-slate-500">
                        {new Date(ci.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                      </span>
                      <span className="text-[10px] bg-indigo-50 text-indigo-600 px-1.5 py-0.5 rounded tabular-nums">{ci.progress}%</span>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                      <div className="flex items-start gap-2">
                        <MessageSquare className="w-3.5 h-3.5 text-slate-400 mt-0.5 flex-shrink-0" />
                        <p className="text-[13px] text-slate-600 leading-relaxed">{ci.note}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          {/* Progress Update */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="bg-white rounded-2xl border border-slate-200/60 p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
          >
            <h3 className="text-sm text-slate-900 mb-4">Update Progress</h3>
            <div className="flex justify-center mb-4">
              <ProgressRing value={progress} size={100} strokeWidth={6} />
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={progress}
              onChange={e => setProgress(parseInt(e.target.value))}
              className="w-full accent-indigo-600 h-1.5"
            />
            <div className="flex justify-between text-[10px] text-slate-400 mt-1.5">
              <span>0%</span>
              <span>50%</span>
              <span>100%</span>
            </div>
          </motion.div>

          {/* Goal Info */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl border border-slate-200/60 p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
          >
            <h3 className="text-sm text-slate-900 mb-4">Goal Details</h3>
            <div className="space-y-3">
              {[
                { label: 'Department', value: goal.department },
                { label: 'Owner', value: goal.owner },
                { label: 'Deadline', value: new Date(goal.deadline).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) },
                { label: 'Key Results', value: `${completedKRs}/${goal.keyResults.length} completed` },
              ].map(item => (
                <div key={item.label} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                  <p className="text-[11px] text-slate-400">{item.label}</p>
                  <p className="text-[13px] text-slate-700">{item.value}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Health Status */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="bg-white rounded-2xl border border-slate-200/60 p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
          >
            <h3 className="text-sm text-slate-900 mb-3">Health Status</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-3 rounded-lg border border-slate-100">
                <span className="text-[12px] text-slate-600">Goal Health</span>
                <StatusBadge status={goal.status} size="xs" />
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg border border-slate-100">
                <span className="text-[12px] text-slate-600">Progress Rate</span>
                <span className={`text-[12px] tabular-nums ${progress >= 60 ? 'text-emerald-600' : 'text-amber-600'}`}>
                  {progress >= 60 ? 'On pace' : 'Below target'}
                </span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg border border-slate-100">
                <span className="text-[12px] text-slate-600">Days Left</span>
                <span className="text-[12px] text-slate-700 tabular-nums">
                  {Math.max(0, Math.ceil((new Date(goal.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24)))} days
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
