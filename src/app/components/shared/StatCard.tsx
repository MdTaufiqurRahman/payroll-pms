import { motion } from 'motion/react';
import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string | number;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon: LucideIcon;
  iconBg: string;
  iconColor: string;
  index?: number;
}

export function StatCard({ label, value, change, changeType = 'neutral', icon: Icon, iconBg, iconColor, index = 0 }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="group bg-white rounded-2xl border border-slate-200/60 p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.06)] transition-all duration-300"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`p-2.5 rounded-xl ${iconBg} transition-transform duration-300 group-hover:scale-105`}>
          <Icon className={`w-4 h-4 ${iconColor}`} />
        </div>
        {change && (
          <span className={`text-[11px] px-2 py-0.5 rounded-md tabular-nums ${
            changeType === 'positive' ? 'text-emerald-600 bg-emerald-50' :
            changeType === 'negative' ? 'text-red-500 bg-red-50' :
            'text-slate-500 bg-slate-100'
          }`}>
            {change}
          </span>
        )}
      </div>
      <p className="text-[28px] tracking-tight tabular-nums text-slate-900 mb-0.5">{value}</p>
      <p className="text-[13px] text-slate-500">{label}</p>
    </motion.div>
  );
}
