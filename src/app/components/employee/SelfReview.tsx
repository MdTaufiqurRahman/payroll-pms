import { useState } from 'react';
import { motion } from 'motion/react';
import { Send, CheckCircle2, Sparkles, Zap, TrendingUp, MessageCircle, FileText } from 'lucide-react';
import { employeeGoals, activeReviewCycle } from '../../data/mockData';
import { RatingStars } from '../shared/RatingStars';
import { ProgressRing } from '../shared/ProgressRing';
import { StatusBadge } from '../shared/StatusBadge';
import { ReviewWorkflowStepper } from '../shared/ReviewWorkflowStepper';

export function SelfReview() {
  const myGoals = [employeeGoals[0], employeeGoals[1], employeeGoals[4]];
  const [selfRating, setSelfRating] = useState(0);
  const [goalAchievement, setGoalAchievement] = useState('');
  const [strengths, setStrengths] = useState('');
  const [improvements, setImprovements] = useState('');
  const [comments, setComments] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="text-center max-w-md"
        >
          <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto mb-4 ring-4 ring-emerald-100/50">
            <CheckCircle2 className="w-8 h-8 text-emerald-600" />
          </div>
          <h2 className="text-slate-900 mb-2">Self Review Submitted!</h2>
          <p className="text-[13px] text-slate-500 leading-relaxed">Your self-assessment has been submitted successfully. Your manager will review it as part of the performance review cycle.</p>
          <button
            onClick={() => setSubmitted(false)}
            className="mt-5 px-4 py-2 text-[13px] text-emerald-600 border border-emerald-200 rounded-lg hover:bg-emerald-50 transition-all"
          >
            Edit Review
          </button>
        </motion.div>
      </div>
    );
  }

  const completedSections = [goalAchievement, strengths, improvements].filter(s => s.trim()).length + (selfRating > 0 ? 1 : 0);

  const sections = [
    { id: 'goals', label: 'Goal Achievement', icon: Sparkles, iconBg: 'bg-indigo-50', iconColor: 'text-indigo-600' },
    { id: 'strengths', label: 'Strengths', icon: Zap, iconBg: 'bg-emerald-50', iconColor: 'text-emerald-600' },
    { id: 'improvements', label: 'Areas of Improvement', icon: TrendingUp, iconBg: 'bg-amber-50', iconColor: 'text-amber-600' },
    { id: 'rating', label: 'Self Rating', icon: FileText, iconBg: 'bg-violet-50', iconColor: 'text-violet-600' },
  ];

  return (
    <div className="space-y-5 max-w-3xl">
      {/* Header */}
      <div className="flex items-end justify-between hidden">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span className="text-[11px] text-emerald-600 tracking-widest uppercase">Self Assessment</span>
          </div>
          <h1 className="text-slate-900 tracking-tight">Self Review</h1>
          <p className="text-[13px] text-slate-500 mt-0.5">Q2 2026 Performance Review - Complete your self-assessment</p>
        </div>
        <div className="flex items-center gap-2 text-[11px] text-slate-500 bg-white rounded-lg px-3 py-2 border border-slate-200/60 shadow-sm">
          <div className="flex gap-0.5">
            {[0, 1, 2, 3].map(i => (
              <div
                key={i}
                className={`w-1.5 h-4 rounded-sm transition-colors ${i < completedSections ? 'bg-indigo-500' : 'bg-slate-200'}`}
              />
            ))}
          </div>
          <span className="tabular-nums">{completedSections}/4</span>
        </div>
      </div>

      {/* Workflow Stepper */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.35 }}
        className="bg-white rounded-2xl border border-slate-200/60 p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-[13px] text-slate-700">{activeReviewCycle.name}</p>
            <p className="text-[11px] text-slate-400 mt-0.5">{activeReviewCycle.period}</p>
          </div>
          <StatusBadge status="in-progress" />
        </div>
        <ReviewWorkflowStepper steps={activeReviewCycle.steps} />
      </motion.div>

      {/* Goal Achievement */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
        className="bg-white rounded-2xl border border-slate-200/60 p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 rounded-lg bg-indigo-50">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
          </div>
          <div>
            <h3 className="text-sm text-slate-900">Goal Achievement</h3>
            <p className="text-[11px] text-slate-400">Review your goal progress this quarter</p>
          </div>
        </div>
        <div className="space-y-2 mb-4">
          {myGoals.map(goal => (
            <div key={goal.id} className="flex items-center gap-3 p-3 rounded-lg border border-slate-100 bg-slate-50/30 hover:bg-slate-50/70 transition-colors">
              <ProgressRing value={goal.progress} size={38} strokeWidth={3} />
              <div className="flex-1 min-w-0">
                <p className="text-[13px] text-slate-800 truncate">{goal.objective}</p>
                <p className="text-[10px] text-slate-400 mt-0.5">{goal.keyResults.filter(kr => kr.completed).length}/{goal.keyResults.length} key results</p>
              </div>
              <StatusBadge status={goal.status} size="xs" />
            </div>
          ))}
        </div>
        <div>
          <label className="text-[13px] text-slate-700 mb-1.5 block">Overall Achievement Summary</label>
          <textarea value={goalAchievement} onChange={e => setGoalAchievement(e.target.value)}
            placeholder="Summarize your overall goal achievements this quarter..."
            rows={3}
            className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-[13px] focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 resize-none bg-slate-50/50 transition-all" />
        </div>
      </motion.div>

      {/* Strengths */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl border border-slate-200/60 p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 rounded-lg bg-emerald-50">
            <Zap className="w-3.5 h-3.5 text-emerald-600" />
          </div>
          <div>
            <h3 className="text-sm text-slate-900">Strengths</h3>
            <p className="text-[11px] text-slate-400">Highlight your key strengths this quarter</p>
          </div>
        </div>
        <textarea value={strengths} onChange={e => setStrengths(e.target.value)}
          placeholder="What are your key strengths demonstrated this quarter? List specific examples..."
          rows={4}
          className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-[13px] focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 resize-none bg-slate-50/50 transition-all" />
      </motion.div>

      {/* Areas of Improvement */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
        className="bg-white rounded-2xl border border-slate-200/60 p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 rounded-lg bg-amber-50">
            <TrendingUp className="w-3.5 h-3.5 text-amber-600" />
          </div>
          <div>
            <h3 className="text-sm text-slate-900">Areas of Improvement</h3>
            <p className="text-[11px] text-slate-400">Identify areas where you want to grow</p>
          </div>
        </div>
        <textarea value={improvements} onChange={e => setImprovements(e.target.value)}
          placeholder="What areas would you like to improve? What steps will you take?"
          rows={4}
          className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-[13px] focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 resize-none bg-slate-50/50 transition-all" />
      </motion.div>

      {/* Self Rating */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
        className="bg-white rounded-2xl border border-slate-200/60 p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 rounded-lg bg-violet-50">
            <FileText className="w-3.5 h-3.5 text-violet-600" />
          </div>
          <div>
            <h3 className="text-sm text-slate-900">Self Rating</h3>
            <p className="text-[11px] text-slate-400">Rate your overall performance</p>
          </div>
        </div>
        <div className="bg-slate-50/70 rounded-xl p-4 border border-slate-100">
          <label className="text-[13px] text-slate-600 mb-2.5 block">How would you rate your overall performance?</label>
          <RatingStars rating={selfRating} interactive onChange={setSelfRating} size="lg" />
          <div className="flex justify-between text-[10px] text-slate-400 mt-2 max-w-[210px]">
            <span>Needs work</span>
            <span>Excellent</span>
          </div>
        </div>
      </motion.div>

      {/* Additional Comments */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
        className="bg-white rounded-2xl border border-slate-200/60 p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 rounded-lg bg-slate-100">
            <MessageCircle className="w-3.5 h-3.5 text-slate-600" />
          </div>
          <div>
            <h3 className="text-sm text-slate-900">Additional Comments</h3>
            <p className="text-[11px] text-slate-400">Optional thoughts or aspirations</p>
          </div>
        </div>
        <textarea value={comments} onChange={e => setComments(e.target.value)}
          placeholder="Any additional thoughts, concerns, or aspirations..."
          rows={3}
          className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-[13px] focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 resize-none bg-slate-50/50 transition-all" />
      </motion.div>

      {/* Submit */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
        className="flex items-center justify-between bg-white rounded-2xl border border-slate-200/60 p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
        <div>
          <p className="text-[13px] text-slate-700">Ready to submit?</p>
          <p className="text-[11px] text-slate-400 mt-0.5">Complete all sections before submitting.</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 text-[13px] text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 transition-all">
            Save Draft
          </button>
          <button
            onClick={handleSubmit}
            disabled={selfRating === 0}
            className="flex items-center gap-1.5 px-5 py-2 bg-emerald-500 text-white rounded-lg text-[13px] hover:bg-emerald-600 transition-all shadow-md shadow-emerald-200/50 disabled:opacity-50 disabled:shadow-none"
          >
            <Send className="w-3.5 h-3.5" /> Submit Review
          </button>
        </div>
      </motion.div>
    </div>
  );
}