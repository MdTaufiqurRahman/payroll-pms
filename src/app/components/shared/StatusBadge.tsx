const statusConfig: Record<string, { bg: string; dot: string; text: string; label: string; ring?: string }> = {
  'on-track': { bg: 'bg-emerald-50', dot: 'bg-emerald-500', text: 'text-emerald-700', label: 'On Track', ring: 'ring-emerald-500/10' },
  'at-risk': { bg: 'bg-amber-50', dot: 'bg-amber-500', text: 'text-amber-700', label: 'At Risk', ring: 'ring-amber-500/10' },
  'completed': { bg: 'bg-indigo-50', dot: 'bg-indigo-500', text: 'text-indigo-700', label: 'Completed', ring: 'ring-indigo-500/10' },
  'not-started': { bg: 'bg-slate-100', dot: 'bg-slate-400', text: 'text-slate-600', label: 'Not Started', ring: 'ring-slate-400/10' },
  'behind': { bg: 'bg-red-50', dot: 'bg-red-500', text: 'text-red-700', label: 'Behind', ring: 'ring-red-500/10' },
  'active': { bg: 'bg-emerald-50', dot: 'bg-emerald-500', text: 'text-emerald-700', label: 'Active', ring: 'ring-emerald-500/10' },
  'upcoming': { bg: 'bg-blue-50', dot: 'bg-blue-500', text: 'text-blue-700', label: 'Upcoming', ring: 'ring-blue-500/10' },
  'draft': { bg: 'bg-slate-100', dot: 'bg-slate-400', text: 'text-slate-500', label: 'Draft', ring: 'ring-slate-400/10' },
  'pending': { bg: 'bg-amber-50', dot: 'bg-amber-500', text: 'text-amber-700', label: 'Pending', ring: 'ring-amber-500/10' },
  'in-progress': { bg: 'bg-indigo-50', dot: 'bg-indigo-500', text: 'text-indigo-700', label: 'In Progress', ring: 'ring-indigo-500/10' },
  'excellent': { bg: 'bg-emerald-50', dot: 'bg-emerald-500', text: 'text-emerald-700', label: 'Excellent', ring: 'ring-emerald-500/10' },
  'good': { bg: 'bg-blue-50', dot: 'bg-blue-500', text: 'text-blue-700', label: 'Good', ring: 'ring-blue-500/10' },
  'needs-attention': { bg: 'bg-red-50', dot: 'bg-red-500', text: 'text-red-700', label: 'Needs Attention', ring: 'ring-red-500/10' },
};

const defaultConfig = { bg: 'bg-slate-100', dot: 'bg-slate-400', text: 'text-slate-600', label: '', ring: 'ring-slate-400/10' };

export function StatusBadge({ status, size = 'sm' }: { status: string; size?: 'xs' | 'sm' }) {
  const config = statusConfig[status] || defaultConfig;
  if (size === 'xs') {
    return (
      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] ${config.bg} ${config.text} ring-1 ${config.ring}`}>
        <span className={`w-1 h-1 rounded-full ${config.dot}`} />
        {config.label || status}
      </span>
    );
  }
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] tracking-wide ${config.bg} ${config.text} ring-1 ${config.ring}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
      {config.label || status}
    </span>
  );
}
