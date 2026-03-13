import { useState } from 'react';
import { motion } from 'motion/react';
import { Send, CheckCircle2, Users, Target, MessageSquare, Zap, Star } from 'lucide-react';
import { activeReviewCycle, departmentColleagues } from '../../data/mockData';
import { RatingStars } from '../shared/RatingStars';

const IconMap: Record<string, any> = {
  Users, Target, MessageSquare, Zap, Star
};

export function PeerReview({ preSelectedColleagueId, onBack }: { preSelectedColleagueId?: string; onBack?: () => void }) {
  const [selectedColleague, setSelectedColleague] = useState<string | null>(preSelectedColleagueId || null);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [submitted, setSubmitted] = useState(false);

  // Default to a pending peer review for demo
  const pendingReviews = departmentColleagues.slice(0, 1);
  const colleague = preSelectedColleagueId ? departmentColleagues.find(c => c.id === preSelectedColleagueId) || pendingReviews[0] : pendingReviews[0];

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
          <h2 className="text-slate-900 mb-2">Peer Review Submitted!</h2>
          <p className="text-[13px] text-slate-500 leading-relaxed">Thank you for submitting your peer review for {colleague.name}. Your feedback is valuable for their growth and development.</p>
          <button
            onClick={() => {
              setSubmitted(false);
              setAnswers({});
              if (onBack) onBack();
            }}
            className="mt-5 px-4 py-2 text-[13px] text-emerald-600 border border-emerald-200 rounded-lg hover:bg-emerald-50 transition-all"
          >
            {onBack ? 'Return to Peer List' : 'Review Another Colleague'}
          </button>
        </motion.div>
      </div>
    );
  }

  const questions = activeReviewCycle.peerQuestions || [];
  const completedSections = questions.filter(q => {
    const val = answers[q.id];
    if (q.type === 'rating') return val > 0;
    if (q.type === 'text') return val && val.trim().length > 0;
    return false;
  }).length;

  const ratingQuestions = questions.filter(q => q.type === 'rating');
  const textQuestions = questions.filter(q => q.type === 'text');

  return (
    <div className="space-y-5 max-w-3xl">
      {/* Header */}
      {!preSelectedColleagueId && (
        <div className="flex items-end justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span className="text-[11px] text-emerald-600 tracking-widest uppercase">Peer Assessment</span>
            </div>
            <h1 className="text-slate-900 tracking-tight">Peer Review</h1>
            <p className="text-[13px] text-slate-500 mt-0.5">{activeReviewCycle.name} - Evaluate your colleague's performance</p>
          </div>
          <div className="flex items-center gap-2 text-[11px] text-slate-500 bg-white rounded-lg px-3 py-2 border border-slate-200/60 shadow-sm">
            <div className="flex gap-0.5">
              {Array.from({ length: questions.length }).map((_, i) => (
                <div
                  key={i}
                  className={`w-1.5 h-4 rounded-sm transition-colors ${i < completedSections ? 'bg-emerald-500' : 'bg-slate-200'}`}
                />
              ))}
            </div>
            <span className="tabular-nums">{completedSections}/{questions.length}</span>
          </div>
        </div>
      )}

      {/* Review Subject Info */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.35 }}
        className="bg-white rounded-2xl border border-slate-200/60 p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-violet-500 flex items-center justify-center text-base font-medium text-white shadow-inner">
            {colleague.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div>
            <h2 className="text-base font-medium text-slate-900">{colleague.name}</h2>
            <p className="text-[13px] text-slate-500">{colleague.role} • {colleague.department}</p>
          </div>
        </div>
      </motion.div>

      {/* Rating Questions Grid */}
      {ratingQuestions.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ratingQuestions.map((q, idx) => {
            const IconComponent = q.icon && IconMap[q.icon] ? IconMap[q.icon] : Star;
            return (
              <div key={q.id} className="bg-white rounded-2xl border border-slate-200/60 p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
                <div className="flex items-center gap-2 mb-4">
                  <div className={`p-2 rounded-lg ${q.iconBg || 'bg-slate-50'}`}>
                    <IconComponent className={`w-4 h-4 ${q.iconColor || 'text-slate-600'}`} />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-slate-900">{q.category}</h3>
                  </div>
                </div>
                <div className="bg-slate-50/70 rounded-xl p-4 border border-slate-100 h-[120px] flex flex-col justify-between">
                  <label className="text-[12px] text-slate-600 block leading-relaxed">{q.description}</label>
                  <div>
                    <RatingStars 
                      rating={answers[q.id] || 0} 
                      interactive 
                      onChange={(val) => setAnswers(prev => ({ ...prev, [q.id]: val }))} 
                      size="lg" 
                    />
                    <div className="flex justify-between text-[10px] text-slate-400 mt-2 max-w-[210px]">
                      <span>Needs Improvement</span>
                      <span>Outstanding</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </motion.div>
      )}

      {/* Text Questions List */}
      {textQuestions.map((q, idx) => {
        const IconComponent = q.icon && IconMap[q.icon] ? IconMap[q.icon] : MessageSquare;
        return (
          <motion.div key={q.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + (idx * 0.05) }}
            className="bg-white rounded-2xl border border-slate-200/60 p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
            <div className="flex items-center gap-2 mb-4">
              <div className={`p-2 rounded-lg ${q.iconBg || 'bg-slate-50'}`}>
                <IconComponent className={`w-4 h-4 ${q.iconColor || 'text-slate-600'}`} />
              </div>
              <div>
                <h3 className="text-sm font-medium text-slate-900">{q.category}</h3>
                <p className="text-[11px] text-slate-500 mt-0.5">{q.description}</p>
              </div>
            </div>
            <textarea 
              value={answers[q.id] || ''} 
              onChange={e => setAnswers(prev => ({ ...prev, [q.id]: e.target.value }))}
              placeholder={q.placeholder}
              className="w-full h-28 p-3 text-[13px] bg-slate-50/50 border border-slate-200/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all resize-none placeholder:text-slate-400"
            />
          </motion.div>
        );
      })}

      {/* Actions */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="flex justify-end pt-2 pb-8">
        <button
          onClick={handleSubmit}
          disabled={completedSections < questions.length}
          className="flex items-center gap-2 px-6 py-2.5 bg-slate-900 text-white rounded-xl text-[13px] font-medium hover:bg-slate-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-slate-900/10"
        >
          <Send className="w-4 h-4" />
          Submit Peer Review
        </button>
      </motion.div>
    </div>
  );
}
