export function ProgressBar({ value, size = 'md', showLabel = true }: { value: number; size?: 'sm' | 'md' | 'lg'; showLabel?: boolean }) {
  const height = size === 'sm' ? 'h-1.5' : size === 'md' ? 'h-2' : 'h-2.5';
  const color = value >= 75 ? 'bg-emerald-500' : value >= 50 ? 'bg-indigo-500' : value >= 25 ? 'bg-amber-500' : 'bg-red-400';

  return (
    <div className="flex items-center gap-3">
      <div className={`flex-1 bg-slate-100 rounded-full ${height} overflow-hidden`}>
        <div
          className={`${height} ${color} rounded-full transition-all duration-700 ease-out`}
          style={{ width: `${Math.min(value, 100)}%` }}
        />
      </div>
      {showLabel && <span className="text-xs text-slate-500 w-9 text-right tabular-nums">{value}%</span>}
    </div>
  );
}
