import { useState, useRef, useEffect } from "react";
import { Icon } from "@iconify/react";
const JOBS_DATABASE = [
  {
    code: "#SR-REACT-101",
    title: "Senior React Architect",
    client: "Global Cloud Systems",
    status: "Interviewing",
    applicants: 14,
    shortlisted: 6,
    inInterview: 3,
    offerReleased: 1,
    ctcBand: "\u20B940L \u2013 \u20B952L LPA",
    experience: "7 \u2013 10 YOE",
    noticePeriod: "Max 30 Days",
    summary: "1 finalist passed technical panel round with 96/100 score; client feedback expected today."
  },
  {
    code: "#CLOUD-ENG-204",
    title: "Principal DevOps & Cloud Lead",
    client: "Apex Cloud Corp",
    status: "Active Sourcing",
    applicants: 9,
    shortlisted: 4,
    inInterview: 2,
    offerReleased: 0,
    ctcBand: "\u20B948L \u2013 \u20B960L LPA",
    experience: "8 \u2013 12 YOE",
    noticePeriod: "Max 45 Days",
    summary: "Change Request (CR) for 45-day notice window approved. Vendor network actively submitting profiles."
  },
  {
    code: "#AI-ML-305",
    title: "Senior Machine Learning Engineer",
    client: "NextGen AI Labs",
    status: "Offer Stage",
    applicants: 11,
    shortlisted: 5,
    inInterview: 2,
    offerReleased: 2,
    ctcBand: "\u20B950L \u2013 \u20B965L LPA",
    experience: "5 \u2013 8 YOE",
    noticePeriod: "Immediate / 30 Days",
    summary: "Offer rolled out at \u20B954L fixed. Joining probability estimated at 92% based on early notice acceptance."
  },
  {
    code: "#DATA-ENG-402",
    title: "Staff Data Platform Engineer",
    client: "FinTech Core Solutions",
    status: "Screening",
    applicants: 18,
    shortlisted: 8,
    inInterview: 4,
    offerReleased: 0,
    ctcBand: "\u20B942L \u2013 \u20B955L LPA",
    experience: "6 \u2013 9 YOE",
    noticePeriod: "Max 30 Days",
    summary: "Talent Bank yielded 18 matches; 8 profiles scored above 85% fitment threshold and forwarded to hiring team."
  }
];
const RobotFaceIcon = ({ className = "w-6 h-6" }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>{
  /* Head Outline */
}<rect x="4" y="4" width="16" height="15" rx="3.5" />{
  /* Left ear */
}<line x1="2" y1="10" x2="2" y2="13" strokeWidth="2" />{
  /* Right ear */
}<line x1="22" y1="10" x2="22" y2="13" strokeWidth="2" />{
  /* Left eye (square) */
}<rect x="7.5" y="8.5" width="2.5" height="2.5" rx="0.5" fill="currentColor" stroke="none" />{
  /* Right eye (square) */
}<rect x="14" y="8.5" width="2.5" height="2.5" rx="0.5" fill="currentColor" stroke="none" />{
  /* Mouth */
}<line x1="8" y1="14.5" x2="16" y2="14.5" strokeWidth="1.8" /></svg>;
export const HirexaCopilotShowcase = () => {
  const [messages, setMessages] = useState([
    {
      id: "init-1",
      sender: "hirexa",
      text: "Hello! I'm Hirexa . How can I help you today?"
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [showJobMenu, setShowJobMenu] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, showJobMenu]);
  const handleInputChange = (e) => {
    const val = e.target.value;
    setInputValue(val);
    if (val.includes("#")) {
      setShowJobMenu(true);
    } else {
      setShowJobMenu(false);
    }
  };
  const handleSelectJob = (job) => {
    setShowJobMenu(false);
    setInputValue("");
    const userMsg = {
      id: `usr-${Date.now()}`,
      sender: "user",
      text: `Status and info for ${job.code}`
    };
    const hirexaReply = {
      id: `bot-${Date.now() + 1}`,
      sender: "hirexa",
      job
    };
    setMessages((prev) => [...prev, userMsg, hirexaReply]);
  };
  const handleSend = (textToSend) => {
    const msg = textToSend || inputValue;
    if (!msg.trim()) return;
    const matchedJob = JOBS_DATABASE.find((j) => msg.toUpperCase().includes(j.code));
    const userMsg = {
      id: `usr-${Date.now()}`,
      sender: "user",
      text: msg
    };
    let botMsg;
    if (matchedJob) {
      botMsg = {
        id: `bot-${Date.now() + 1}`,
        sender: "hirexa",
        job: matchedJob
      };
    } else if (msg.includes("#") || msg.toLowerCase().includes("job") || msg.toLowerCase().includes("status")) {
      setShowJobMenu(true);
      botMsg = {
        id: `bot-${Date.now() + 1}`,
        sender: "hirexa",
        text: "Please select any requisition code below to view its live status and candidate pipeline:"
      };
    } else {
      botMsg = {
        id: `bot-${Date.now() + 1}`,
        sender: "hirexa",
        text: "For this requisition, competitive compensation in Bangalore is \u20B945L\u2013\u20B955L LPA with a 30-day notice window. Type '#' anytime to pull specific job metrics!"
      };
    }
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInputValue("");
  };
  const handleClear = () => {
    setMessages([
      {
        id: `init-${Date.now()}`,
        sender: "hirexa",
        text: "Hello! I'm Hirexa . How can I help you today?"
      }
    ]);
    setShowJobMenu(false);
    setInputValue("");
  };
  return <div className="relative w-full max-w-[420px] mx-auto scale-[0.98] sm:scale-100 origin-top">{
    /* Exact Floating Modal Container matching screenshot */
  }<div className="bg-white rounded-[28px] shadow-2xl border border-slate-200/90 overflow-hidden flex flex-col h-[580px] text-left">{
    /* Top Header - Deep Blue #052668 */
  }<div className="bg-[#052668] px-5 py-4 flex items-center justify-between text-white select-none shrink-0"><div className="flex items-center gap-3">{
    /* Robot Avatar with Green Online Dot */
  }<div className="relative"><div className="w-10 h-10 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center text-white backdrop-blur-xs"><RobotFaceIcon className="w-5 h-5 text-white" /></div><span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#00c950] border-2 border-[#052668]" /></div><div><h3 className="text-base font-bold text-white tracking-tight leading-none">Hirexa</h3><p className="text-[11px] text-blue-200/90 font-medium mt-1">Active Intelligence</p></div></div>{
    /* Action Buttons: Broom (Clear) & Close */
  }<div className="flex items-center gap-2"><button
    onClick={handleClear}
    title="Clear conversation"
    className="w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 text-white flex items-center justify-center transition-all"
  ><Icon icon="solar:brush-bold" className="text-base" /></button><button
    onClick={handleClear}
    title="Reset"
    className="w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 text-white flex items-center justify-center transition-all"
  ><Icon icon="solar:close-circle-bold" className="text-base" /></button></div></div>{
    /* Quick Suggestion Prompts */
  }<div className="px-4 py-2 bg-slate-50/80 border-b border-slate-100 flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0"><button
    onClick={() => setShowJobMenu(true)}
    className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 hover:bg-blue-100 text-[11px] font-bold border border-blue-200/60 whitespace-nowrap transition-colors flex items-center gap-1"
  ><span># Jobs</span></button>{JOBS_DATABASE.slice(0, 3).map((job) => <button
    key={job.code}
    onClick={() => handleSelectJob(job)}
    className="px-2.5 py-1 rounded-full bg-white hover:bg-slate-100 text-[11px] font-medium text-slate-700 border border-slate-200 whitespace-nowrap transition-colors"
  >{job.code}</button>)}</div>{
    /* Chat Message Scroll Area */
  }<div className="flex-1 p-5 overflow-y-auto space-y-4 bg-[#f8fafc]">{messages.map((msg) => {
    if (msg.sender === "user") {
      return <div key={msg.id} className="flex justify-end"><div className="max-w-[85%] bg-blue-600 text-white rounded-2xl rounded-br-xs px-4 py-2.5 text-xs sm:text-[13px] leading-relaxed shadow-sm">{msg.text}</div></div>;
    }
    return <div key={msg.id} className="flex items-start gap-2.5">{
      /* Grey Circle Avatar with Robot Face */
    }<div className="w-8 h-8 rounded-full bg-slate-300 text-white flex items-center justify-center shrink-0 mt-0.5"><RobotFaceIcon className="w-4 h-4 text-white" /></div>{
      /* Message Bubble */
    }<div className="flex-1 space-y-2">{msg.text && <div className="bg-white border border-slate-200/80 rounded-2xl rounded-tl-xs px-4 py-3 shadow-xs text-xs sm:text-[13px] text-slate-800 leading-relaxed font-normal">{msg.text}</div>}{
      /* Interactive Job Card when requested */
    }{msg.job && <div className="bg-white border border-blue-200/90 rounded-2xl p-3.5 shadow-sm space-y-2.5"><div className="flex items-center justify-between border-b border-slate-100 pb-2"><div><span className="text-[10px] font-black text-blue-700 uppercase tracking-wide">{msg.job.code}</span><div className="text-xs font-bold text-slate-900 leading-snug">{msg.job.title}</div><div className="text-[10px] text-slate-500">{msg.job.client}</div></div><span
      className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${msg.job.status === "Interviewing" ? "bg-amber-50 text-amber-700 border-amber-200" : msg.job.status === "Offer Stage" ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-blue-50 text-blue-700 border-blue-200"}`}
    >{msg.job.status}</span></div>{
      /* Stat Tiles */
    }<div className="grid grid-cols-4 gap-1 text-center"><div className="p-1.5 rounded-lg bg-slate-50 border border-slate-100"><div className="text-xs font-black text-slate-800">{msg.job.applicants}</div><div className="text-[8px] text-slate-400 font-bold uppercase">Total</div></div><div className="p-1.5 rounded-lg bg-slate-50 border border-slate-100"><div className="text-xs font-black text-blue-600">{msg.job.shortlisted}</div><div className="text-[8px] text-slate-400 font-bold uppercase">Shortlist</div></div><div className="p-1.5 rounded-lg bg-slate-50 border border-slate-100"><div className="text-xs font-black text-amber-600">{msg.job.inInterview}</div><div className="text-[8px] text-slate-400 font-bold uppercase">Interview</div></div><div className="p-1.5 rounded-lg bg-slate-50 border border-slate-100"><div className="text-xs font-black text-emerald-600">{msg.job.offerReleased}</div><div className="text-[8px] text-slate-400 font-bold uppercase">Offers</div></div></div>{
      /* Details */
    }<div className="space-y-1 text-[11px] bg-slate-50/70 p-2 rounded-xl border border-slate-100 text-slate-700"><div className="flex justify-between"><span className="text-slate-500">Compensation:</span><span className="font-bold text-slate-800">{msg.job.ctcBand}</span></div><div className="flex justify-between"><span className="text-slate-500">Notice Period:</span><span className="font-bold text-slate-800">{msg.job.noticePeriod}</span></div></div>{
      /* Summary */
    }<div className="text-[11px] text-slate-600 italic bg-amber-50/50 p-2 rounded-lg border border-amber-200/50">
                        "{msg.job.summary}"
                      </div></div>}</div></div>;
  })}<div ref={messagesEndRef} /></div>{
    /* Autocomplete Dropdown when # is typed or clicked */
  }{showJobMenu && <div className="border-t border-slate-200 bg-white p-2.5 shadow-lg z-20 max-h-48 overflow-y-auto shrink-0"><div className="flex items-center justify-between pb-1.5 mb-1.5 border-b border-slate-100"><span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1"><Icon icon="solar:hashtag-bold" className="text-blue-600" />
                Select a Requisition:
              </span><button
    onClick={() => setShowJobMenu(false)}
    className="text-[10px] text-slate-400 hover:text-slate-600 font-bold"
  >
                ✕ Close
              </button></div><div className="space-y-1">{JOBS_DATABASE.map((job) => <div
    key={job.code}
    onClick={() => handleSelectJob(job)}
    className="p-2 rounded-xl hover:bg-blue-50/80 border border-transparent hover:border-blue-200 cursor-pointer transition-all flex items-center justify-between text-left"
  ><div><div className="text-xs font-bold text-blue-700">{job.code} • <span className="text-slate-900">{job.title}</span></div><div className="text-[10px] text-slate-400">{job.client} • {job.applicants} candidates • {job.ctcBand}</div></div><span className="px-1.5 py-0.5 rounded bg-slate-100 text-[9px] font-bold text-slate-600">{job.status}</span></div>)}</div></div>}{
    /* Bottom Input Field - Matching Screenshot */
  }<div className="p-3.5 pr-12 bg-white border-t border-slate-100 shrink-0"><form
    onSubmit={(e) => {
      e.preventDefault();
      handleSend();
    }}
    className="relative flex items-center"
  ><input
    ref={inputRef}
    type="text"
    value={inputValue}
    onChange={handleInputChange}
    placeholder="Ask me anything... (Type # for jobs)"
    className="w-full bg-[#f8fafc] border border-slate-200 focus:border-blue-500 focus:bg-white focus:outline-none rounded-2xl py-3 pl-4 pr-11 text-xs sm:text-[13px] text-slate-800 placeholder:text-slate-400 transition-all shadow-inner"
  />{
    /* Send Button */
  }<button
    type="submit"
    disabled={!inputValue.trim()}
    className={`absolute right-2.5 w-7 h-7 rounded-xl flex items-center justify-center transition-all ${inputValue.trim() ? "bg-[#052668] text-white shadow-xs hover:bg-blue-800" : "bg-slate-100 text-slate-400 cursor-not-allowed"}`}
  ><Icon icon="solar:plain-bold" className="text-sm" /></button></form></div></div>{
    /* Floating ? Button on Bottom Right - Exact matching user screenshot */
  }<button
    onClick={() => setShowJobMenu(true)}
    className="absolute -bottom-2 -right-2 w-11 h-11 rounded-full bg-[#052668] hover:bg-[#0a358c] text-white flex items-center justify-center shadow-xl border-2 border-white transition-transform hover:scale-105 active:scale-95"
    title="Type # for active jobs"
  ><span className="text-base font-bold text-white">?</span></button></div>;
};
