export const DiagnosticArcGauge = ({
  value,
  min = 0,
  max = 100,
  label = "Diagnostic Intelligence Score",
  size = 240,
  className = ""
}) => {
  const clamped = Math.max(min, Math.min(max, value));
  const percentage = (clamped - min) / (max - min);
  const needleRotation = -90 + percentage * 180;
  return <div className={`flex flex-col items-center text-center ${className}`}><div className="relative overflow-visible" style={{ width: size, height: size / 2 }}><svg viewBox="0 0 100 50" className="w-full h-full overflow-visible"><defs><linearGradient id="arc-gauge-gradient" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#f43f5e" /><stop offset="35%" stopColor="#f59e0b" /><stop offset="70%" stopColor="#06b6d4" /><stop offset="100%" stopColor="#10b981" /></linearGradient></defs>{
    /* Background Arc */
  }<path
    d="M 10 50 A 40 40 0 0 1 90 50"
    fill="none"
    stroke="#1e293b"
    strokeWidth="10"
    strokeLinecap="round"
  />{
    /* Gradient Arc */
  }<path
    d="M 10 50 A 40 40 0 0 1 90 50"
    fill="none"
    stroke="url(#arc-gauge-gradient)"
    strokeWidth="10"
    strokeLinecap="round"
  />{
    /* Needle Indicator */
  }<g
    className="transition-transform duration-700 ease-out origin-[50px_50px]"
    style={{ transform: `rotate(${needleRotation}deg)` }}
  ><polygon points="48.5,50 51.5,50 50,15" fill="#ffffff" /><circle cx="50" cy="50" r="4" fill="#06b6d4" /></g></svg></div>{label && <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-slate-400 mt-4">{label}</span>}</div>;
};
export default DiagnosticArcGauge;
