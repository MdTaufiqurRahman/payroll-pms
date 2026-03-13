import { Check } from 'lucide-react';
import { motion } from 'motion/react';
import type { ReviewWorkflowStep } from '../../data/mockData';

interface Props {
  steps: ReviewWorkflowStep[];
}

export function ReviewWorkflowStepper({ steps }: Props) {
  return (
    <div className="flex items-center w-full gap-0">
      {steps.map((step, i) => {
        const isLast = i === steps.length - 1;

        return (
          <div key={step.id} className={`flex items-center ${isLast ? '' : 'flex-1'}`}>
            {/* Step */}
            <div className="flex flex-col items-center gap-2 flex-shrink-0">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: i * 0.1, duration: 0.3, ease: 'easeOut' }}
              >
                {step.status === 'completed' ? (
                  <motion.div
                    className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-200/50"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: i * 0.1 + 0.1, type: 'spring', stiffness: 300, damping: 20 }}
                  >
                    <Check className="w-4 h-4 text-white" strokeWidth={2.5} />
                  </motion.div>
                ) : step.status === 'active' ? (
                  <div className="relative">
                    <motion.div
                      className="absolute inset-0 rounded-xl bg-indigo-400/20"
                      animate={{ scale: [1, 1.5, 1], opacity: [0.4, 0, 0.4] }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    />
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center shadow-lg shadow-indigo-200/50 relative z-10">
                      <span className="text-xs text-white tabular-nums">{i + 1}</span>
                    </div>
                  </div>
                ) : (
                  <div className="w-9 h-9 rounded-xl border-2 border-slate-200 bg-white flex items-center justify-center">
                    <span className="text-xs text-slate-400 tabular-nums">{i + 1}</span>
                  </div>
                )}
              </motion.div>
              <motion.span
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 + 0.15, duration: 0.3 }}
                className={`text-[11px] whitespace-nowrap tracking-wide ${
                  step.status === 'completed' ? 'text-emerald-600' :
                  step.status === 'active' ? 'text-indigo-600' :
                  'text-slate-400'
                }`}
              >
                {step.label}
              </motion.span>
            </div>

            {/* Connector */}
            {!isLast && (
              <div className="flex-1 mx-3 h-[2px] bg-slate-100 rounded-full overflow-hidden relative mb-6">
                <motion.div
                  className={`absolute inset-y-0 left-0 rounded-full ${
                    step.status === 'completed'
                      ? 'bg-gradient-to-r from-emerald-400 to-emerald-500'
                      : step.status === 'active'
                        ? 'bg-gradient-to-r from-indigo-400 to-indigo-300'
                        : 'bg-transparent'
                  }`}
                  initial={{ width: '0%' }}
                  animate={{
                    width: step.status === 'completed' ? '100%' : step.status === 'active' ? '50%' : '0%',
                  }}
                  transition={{ delay: i * 0.12 + 0.2, duration: 0.6, ease: 'easeOut' }}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
