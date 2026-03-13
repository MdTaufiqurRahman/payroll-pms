import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FileEdit, UsersRound, ChevronRight, User, ArrowLeft, Send } from 'lucide-react';
import { activeReviewCycle, departmentColleagues } from '../../data/mockData';
import { SelfReview } from './SelfReview';
import { PeerReview } from './PeerReview';

export function PerformanceReview() {
  const [activeTab, setActiveTab] = useState<'self' | 'peers'>('self');
  const [selectedPeerId, setSelectedPeerId] = useState<string | null>(null);

  const tabs = [
    { id: 'self', label: 'Self Assessment', icon: FileEdit },
    { id: 'peers', label: 'Peer Reviews', icon: UsersRound },
  ];

  if (selectedPeerId) {
    const peer = departmentColleagues.find(c => c.id === selectedPeerId);
    if (!peer) return null;
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setSelectedPeerId(null)}
            className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-slate-500" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-slate-800">Review for {peer.name}</h1>
            <p className="text-sm text-slate-500">{peer.role} • {peer.department}</p>
          </div>
        </div>
        <PeerReview preSelectedColleagueId={selectedPeerId} onBack={() => setSelectedPeerId(null)} />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Performance Reviews</h1>
        <p className="text-slate-500 mt-1">Complete your assessments for the {activeReviewCycle.name}</p>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl border border-slate-200/60 shadow-[0_1px_3px_rgba(0,0,0,0.04)] overflow-hidden w-max">
        <div className="flex border-b border-slate-100">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as 'self' | 'peers')}
                className={`relative flex items-center gap-2 px-6 py-3.5 text-[13px] font-medium transition-colors ${
                  isActive ? 'text-emerald-600' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50/50'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
                {isActive && (
                  <motion.div
                    layoutId="reviewTabIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-emerald-500"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === 'self' ? (
            <div className="max-w-4xl">
              <SelfReview />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {departmentColleagues.map((colleague) => (
                <div
                  key={colleague.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 hover:shadow-lg hover:shadow-slate-200/50 hover:border-slate-300 transition-all cursor-pointer group"
                  onClick={() => setSelectedPeerId(colleague.id)}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0">
                        <User className="w-5 h-5 text-slate-400" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-slate-800 group-hover:text-emerald-600 transition-colors">{colleague.name}</h3>
                        <p className="text-[12px] text-slate-500">{colleague.role}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <span className="text-[12px] text-slate-500 font-medium">Pending Review</span>
                    <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
