import { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { CheckCircle2, Circle, Send, ArrowLeft, MessageSquare, Star, TrendingUp } from 'lucide-react';
import { teamEmployees } from '../../data/mockData';
import { StatusBadge } from '../shared/StatusBadge';
import { ProgressRing } from '../shared/ProgressRing';
import { RatingStars } from '../shared/RatingStars';

export function EmployeeReview() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const employeeId = searchParams.get('id') || teamEmployees[0].id;
  const [selectedEmployee, setSelectedEmployee] = useState(employeeId);
  const employee = teamEmployees.find(e => e.id === selectedEmployee) || teamEmployees[0];

  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const empAvg = Math.round(employee.goals.reduce((s, g) => s + g.progress, 0) / Math.max(employee.goals.length, 1));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start gap-3">
        <button onClick={() => navigate('/performance/team-goals')} className="p-2 rounded-lg hover:bg-white border border-transparent hover:border-slate-200/60 transition-all mt-0.5">
          <ArrowLeft className="w-4 h-4 text-slate-400" />
        </button>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
            <span className="text-[11px] text-indigo-600 tracking-widest uppercase">Manager Review</span>
          </div>
          <h1 className="text-slate-900 tracking-tight">Employee Review</h1>
          <p className="text-[13px] text-slate-500 mt-0.5">Evaluate and provide feedback for team members</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Employee List */}
        <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-200/60 shadow-[0_1px_3px_rgba(0,0,0,0.04)] overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-100">
            <p className="text-[10px] text-slate-400 uppercase tracking-wider">Team Members</p>
          </div>
          <div className="divide-y divide-slate-50">
            {teamEmployees.map(emp => (
              <button
                key={emp.id}
                onClick={() => { setSelectedEmployee(emp.id); setRating(0); setFeedback(''); setSubmitted(false); }}
                className={`w-full flex items-center gap-2.5 px-4 py-3 text-left transition-all ${
                  selectedEmployee === emp.id ? 'bg-indigo-50/50 border-l-2 border-indigo-500' : 'hover:bg-slate-50 border-l-2 border-transparent'
                }`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-[10px] text-white flex-shrink-0 ${
                  selectedEmployee === emp.id
                    ? 'bg-gradient-to-br from-indigo-500 to-violet-600'
                    : 'bg-gradient-to-br from-slate-300 to-slate-400'
                }`}>
                  {emp.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] text-slate-800 truncate">{emp.name}</p>
                  <p className="text-[11px] text-slate-400 truncate">{emp.role}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Review Form */}
        <div className="lg:col-span-9 space-y-4">
          {/* Employee Profile Card */}
          <motion.div
            key={employee.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl border border-slate-200/60 p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white shadow-lg shadow-indigo-200/40">
                {employee.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="flex-1">
                <h2 className="text-slate-900 text-lg">{employee.name}</h2>
                <p className="text-[13px] text-slate-500">{employee.role} · {employee.department}</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-center">
                  <p className="text-[20px] text-indigo-600 tabular-nums">{empAvg}%</p>
                  <p className="text-[10px] text-slate-400">Avg Progress</p>
                </div>
                <StatusBadge status={employee.status || 'good'} />
              </div>
            </div>
          </motion.div>

          {/* Goals Overview */}
          <div className="bg-white rounded-2xl border border-slate-200/60 p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-indigo-500" />
                <h3 className="text-sm text-slate-900">Goals Overview</h3>
              </div>
              <span className="text-[11px] text-slate-400">{employee.goals.length} active goals</span>
            </div>
            <div className="space-y-3">
              {employee.goals.map(goal => (
                <div key={goal.id} className="border border-slate-100 rounded-xl p-4 hover:bg-slate-50/30 transition-colors">
                  <div className="flex items-center gap-3 mb-3">
                    <ProgressRing value={goal.progress} size={44} strokeWidth={3} />
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-2 mb-0.5">
                        <h4 className="text-[13px] text-slate-800">{goal.objective}</h4>
                        <StatusBadge status={goal.status} size="xs" />
                      </div>
                      <p className="text-[11px] text-slate-400">{goal.keyResults.filter(kr => kr.completed).length}/{goal.keyResults.length} key results completed</p>
                    </div>
                  </div>
                  <div className="space-y-1.5 pl-0.5">
                    {goal.keyResults.map(kr => (
                      <div key={kr.id} className="flex items-center gap-2 text-[13px]">
                        {kr.completed ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                        ) : (
                          <Circle className="w-3.5 h-3.5 text-slate-300 flex-shrink-0" />
                        )}
                        <span className={kr.completed ? 'text-slate-400 line-through' : 'text-slate-600'}>{kr.title}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Rating & Feedback */}
          <div className="bg-white rounded-2xl border border-slate-200/60 p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
            <div className="flex items-center gap-2 mb-5">
              <div className="p-2 rounded-lg bg-indigo-50">
                <MessageSquare className="w-3.5 h-3.5 text-indigo-600" />
              </div>
              <div>
                <h3 className="text-sm text-slate-900">Your Review</h3>
                <p className="text-[11px] text-slate-400">Rate performance and provide feedback</p>
              </div>
            </div>

            {submitted && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 p-3.5 bg-emerald-50 border border-emerald-200/60 rounded-xl text-[13px] text-emerald-700 flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" /> Review submitted successfully!
              </motion.div>
            )}

            <div className="space-y-4">
              <div className="bg-slate-50/70 rounded-xl p-4 border border-slate-100">
                <label className="text-[13px] text-slate-700 mb-2.5 block">Overall Rating</label>
                <RatingStars rating={rating} interactive onChange={setRating} size="lg" />
                {rating > 0 && (
                  <p className="text-[11px] text-slate-400 mt-2">
                    {rating <= 2 ? 'Below expectations' : rating === 3 ? 'Meets expectations' : rating === 4 ? 'Exceeds expectations' : 'Outstanding'}
                  </p>
                )}
              </div>

              <div>
                <label className="text-[13px] text-slate-700 mb-1.5 block">Feedback & Comments</label>
                <textarea
                  value={feedback}
                  onChange={e => setFeedback(e.target.value)}
                  placeholder="Provide detailed feedback on performance, strengths, and areas for improvement..."
                  rows={4}
                  className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-[13px] focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 resize-none bg-slate-50/50 transition-all"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <p className="text-[11px] text-slate-400">Both rating and feedback are required</p>
                <button
                  onClick={handleSubmit}
                  disabled={rating === 0 || !feedback.trim()}
                  className="flex items-center gap-1.5 px-5 py-2 bg-emerald-500 text-white rounded-lg text-[13px] hover:bg-emerald-600 transition-all shadow-md shadow-emerald-200/50 disabled:opacity-50 disabled:shadow-none"
                >
                  <Send className="w-3.5 h-3.5" /> Submit Review
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
