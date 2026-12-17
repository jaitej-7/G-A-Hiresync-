const STATUS_MAP = {
  live: {
    dot: "bg-emerald-400",
    ping: "bg-emerald-400",
    badge: "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
  },
  ready: {
    dot: "bg-cyan-400",
    ping: "bg-cyan-400",
    badge: "bg-cyan-500/10 border-cyan-500/30 text-cyan-300"
  },
  warning: {
    dot: "bg-amber-400",
    ping: "bg-amber-400",
    badge: "bg-amber-500/10 border-amber-500/30 text-amber-300"
  },
  idle: {
    dot: "bg-slate-400",
    ping: "bg-slate-400",
    badge: "bg-slate-500/10 border-slate-500/30 text-slate-300"
  }
};
export const TelemetryBadge = ({
  status = "ready",
  label,
  value,
  pulse = true,
  className = ""
}) => {
  const config = STATUS_MAP[status];
  return <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-mono font-medium backdrop-blur-md ${config.badge} ${className}`}><span className="flex h-2 w-2 relative" aria-hidden="true">{pulse && <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${config.ping}`} />}<span className={`relative inline-flex rounded-full h-2 w-2 ${config.dot}`} /></span><span>{label}</span>{value && <span className="font-bold border-l border-white/10 pl-2 ml-0.5 text-white">{value}</span>}</div>;
};
export default TelemetryBadge;
