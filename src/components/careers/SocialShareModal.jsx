import { useState } from "react";
import { Icon } from "@iconify/react";
export const SocialShareModal = ({ isOpen, onClose, job }) => {
  const [copied, setCopied] = useState(false);
  if (!isOpen || !job) return null;
  const currentUrl = typeof window !== "undefined" ? `${window.location.origin}/careers?job=${job.id}` : `https://hiresync.com/careers?job=${job.id}`;
  const shareText = `We are hiring: ${job.title} at ${job.clientName} (${job.location}) via HireSync! Check out the role and apply:`;
  const handleCopy = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };
  const shareChannels = [
    {
      name: "LinkedIn",
      icon: "logos:linkedin-icon",
      bg: "hover:bg-blue-50 hover:border-blue-200",
      textColor: "text-[#0A66C2]",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`
    },
    {
      name: "X (Twitter)",
      icon: "logos:twitter",
      bg: "hover:bg-slate-50 hover:border-slate-300",
      textColor: "text-slate-900",
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(currentUrl)}`
    },
    {
      name: "WhatsApp",
      icon: "logos:whatsapp-icon",
      bg: "hover:bg-emerald-50 hover:border-emerald-200",
      textColor: "text-[#25D366]",
      href: `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText + " " + currentUrl)}`
    },
    {
      name: "Telegram",
      icon: "logos:telegram",
      bg: "hover:bg-sky-50 hover:border-sky-200",
      textColor: "text-[#229ED9]",
      href: `https://t.me/share/url?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent(shareText)}`
    },
    {
      name: "Email",
      icon: "solar:letter-bold-duotone",
      bg: "hover:bg-amber-50 hover:border-amber-200",
      textColor: "text-amber-700",
      href: `mailto:?subject=${encodeURIComponent(`Hiring: ${job.title} at ${job.clientName}`)}&body=${encodeURIComponent(shareText + "\n\n" + currentUrl)}`
    }
  ];
  return <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-sm animate-fadeIn"><div className="w-full max-w-md bg-white rounded-3xl border border-slate-200/90 shadow-2xl p-6 sm:p-7 relative overflow-hidden">{
    /* Modal Header */
  }<div className="flex items-center justify-between pb-4 border-b border-slate-100"><div><span className="text-[11px] font-bold text-blue-600 bg-blue-50 border border-blue-200/60 px-2.5 py-0.5 rounded-full inline-block mb-1">
              Social Virality
            </span><h3 className="text-lg font-bold text-slate-900 tracking-tight">
              Share this Job Mandate
            </h3></div><button
    onClick={onClose}
    className="w-8 h-8 rounded-full border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
  ><Icon icon="solar:close-circle-bold-duotone" className="text-xl" /></button></div>{
    /* Job Snippet */
  }<div className="p-3.5 my-4 bg-slate-50 rounded-2xl border border-slate-200/70"><h4 className="text-sm font-bold text-slate-900 line-clamp-1">{job.title}</h4><p className="text-xs text-slate-500 mt-0.5">{job.clientName} • {job.location}</p></div>{
    /* Share Channels */
  }<div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-5">{shareChannels.map((ch) => <a
    key={ch.name}
    href={ch.href}
    target="_blank"
    rel="noopener noreferrer"
    className={`flex flex-col items-center justify-center gap-2 p-3 rounded-2xl border border-slate-200/80 bg-white transition-all text-xs font-semibold text-slate-700 shadow-2xs ${ch.bg}`}
  ><Icon icon={ch.icon} className="text-2xl" /><span>{ch.name}</span></a>)}</div>{
    /* Copy Link Input */
  }<div><label className="text-xs font-semibold text-slate-700 block mb-1.5">
            Public Referral Link
          </label><div className="flex items-center gap-2"><input
    type="text"
    readOnly
    value={currentUrl}
    className="flex-1 px-3.5 py-2.5 text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-xl select-all font-mono"
  /><button
    onClick={handleCopy}
    className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 cursor-pointer ${copied ? "bg-emerald-600 text-white" : "bg-slate-900 hover:bg-slate-800 text-white"}`}
  ><Icon icon={copied ? "solar:check-circle-bold" : "solar:copy-linear"} className="text-sm" /><span>{copied ? "Copied!" : "Copy"}</span></button></div></div></div></div>;
};
