export default function KpiCard({
  title,
  value,
  icon,
  change,
  subtitle,
}) {
  const isPositive = change?.startsWith('+');
  const changeColor = isPositive ? 'text-green-400' : 'text-red-400';
  
  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700/50 rounded-2xl p-6 shadow-lg hover:shadow-xl hover:border-slate-600/50 transition-all duration-300 group">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <p className="text-sm font-medium text-slate-400 uppercase tracking-wide">
            {title}
          </p>
          <h2 className="text-3xl font-bold text-white mt-3 group-hover:scale-105 transition-transform duration-300 origin-left">
            {value}
          </h2>
          <div className="flex items-center gap-2 mt-3">
            {change && (
              <span className={`${changeColor} text-sm font-semibold flex items-center gap-1`}>
                {isPositive ? '↑' : '↓'} {change.replace(/[+-]/, '')}
              </span>
            )}
            {subtitle && (
              <span className="text-slate-500 text-xs">
                {subtitle}
              </span>
            )}
          </div>
        </div>
        <div className="text-4xl opacity-80 group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
      </div>
    </div>
  );
}