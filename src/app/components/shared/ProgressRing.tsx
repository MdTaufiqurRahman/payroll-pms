interface ProgressRingProps {
  value: number;
  size?: number;
  strokeWidth?: number;
  showLabel?: boolean;
  className?: string;
  color?: string;
}

export function ProgressRing({ value, size = 56, strokeWidth = 4, showLabel = true, className = '', color }: ProgressRingProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (Math.min(value, 100) / 100) * circumference;

  const autoColor = value >= 75 ? '#10b981' : value >= 50 ? '#6366f1' : value >= 25 ? '#f59e0b' : '#ef4444';
  const strokeColor = color || autoColor;
  const bgOpacity = 0.08;

  return (
    <div className={`relative inline-flex items-center justify-center flex-shrink-0 ${className}`} style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          opacity={bgOpacity}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-700 ease-out"
        />
      </svg>
      {showLabel && (
        <span className="absolute tabular-nums text-slate-700" style={{ fontSize: Math.max(size * 0.22, 10) }}>
          {value}%
        </span>
      )}
    </div>
  );
}
