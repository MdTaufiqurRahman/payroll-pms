import { Target, TrendingUp, AlertTriangle, CheckCircle, Star, Award, AlertCircle, ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';
import type { KPI } from '../../data/mockData';

const iconMap: Record<string, React.ElementType> = {
  'target': Target,
  'trending-up': TrendingUp,
  'alert-triangle': AlertTriangle,
  'check-circle': CheckCircle,
  'star': Star,
  'award': Award,
  'alert-circle': AlertCircle,
};

const iconColorMap: Record<string, { bg: string; icon: string; glow: string }> = {
  'target': { bg: 'bg-indigo-50', icon: 'text-indigo-600', glow: 'shadow-indigo-100/50' },
  'trending-up': { bg: 'bg-emerald-50', icon: 'text-emerald-600', glow: 'shadow-emerald-100/50' },
  'alert-triangle': { bg: 'bg-amber-50', icon: 'text-amber-600', glow: 'shadow-amber-100/50' },
  'check-circle': { bg: 'bg-emerald-50', icon: 'text-emerald-600', glow: 'shadow-emerald-100/50' },
  'star': { bg: 'bg-violet-50', icon: 'text-violet-600', glow: 'shadow-violet-100/50' },
  'award': { bg: 'bg-indigo-50', icon: 'text-indigo-600', glow: 'shadow-indigo-100/50' },
  'alert-circle': { bg: 'bg-red-50', icon: 'text-red-500', glow: 'shadow-red-100/50' },
};

export function KPICard({ kpi }: { kpi: KPI }) {
  const Icon = iconMap[kpi.icon] || Target;
  const colors = iconColorMap[kpi.icon] || iconColorMap['target'];

  return (
    <div className="bg-white rounded-2xl border border-slate-200/60 p-6 hover:shadow-lg hover:shadow-slate-100/80 transition-all duration-300 group">
      <div className="flex items-start justify-between mb-4">
        <div className={`p-2.5 rounded-xl ${colors.bg} shadow-sm ${colors.glow}`}>
          <Icon className={`w-5 h-5 ${colors.icon}`} />
        </div>
        {kpi.change && (
          <div className={`flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg ${
            kpi.changeType === 'positive' ? 'bg-emerald-50 text-emerald-700' :
            kpi.changeType === 'negative' ? 'bg-red-50 text-red-600' :
            'bg-slate-50 text-slate-500'
          }`}>
            {kpi.changeType === 'positive' ? <ArrowUpRight className="w-3 h-3" /> :
             kpi.changeType === 'negative' ? <ArrowDownRight className="w-3 h-3" /> :
             <Minus className="w-3 h-3" />}
            {kpi.change}
          </div>
        )}
      </div>
      <div>
        <p className="text-3xl text-slate-900 tracking-tight">{kpi.value}</p>
        <p className="text-sm text-slate-500 mt-1">{kpi.label}</p>
      </div>
    </div>
  );
}
