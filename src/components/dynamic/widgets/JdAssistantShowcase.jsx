import { Icon } from "@iconify/react";
export const JdAssistantShowcase = () => {
  return <div className="w-full max-w-2xl scale-[0.96] origin-center shadow-2xl rounded-3xl bg-white border border-slate-200/90 overflow-hidden flex flex-col justify-between">{
    /* Modal Header */
  }<div className="p-6 pb-5 border-b border-slate-100 flex items-center justify-between bg-white"><div className="flex items-center gap-3"><div className="w-8 h-8 rounded-xl bg-[#0B2559] flex items-center justify-center text-white shadow-sm"><Icon icon="solar:chat-round-dots-bold" className="text-lg" /></div><h4 className="text-xl font-extrabold text-[#0B2559] tracking-tight">
            AI Job Assistant
          </h4></div><button className="w-8 h-8 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors flex items-center justify-center"><Icon icon="solar:close-circle-bold" className="text-xl" /></button></div>{
    /* Assistant Dialogue Bubble */
  }<div className="p-6 sm:p-8 space-y-5"><div className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200 shadow-2xs text-slate-700 text-sm leading-relaxed space-y-4"><div className="font-semibold text-slate-900 text-base">
            Hi! I'm your AI assistant.
          </div><div className="text-slate-600 leading-normal">
            Describe the job you want to post, and I'll help fill out the form!<br />
            Check twice the form before you submit.
          </div><div className="text-slate-500 italic text-[13px] pt-1">
            Example: "I need a senior React developer with 3 years experience"
          </div>{
    /* Quick Prompt Chips */
  }<div className="flex flex-wrap items-center gap-3 pt-2"><button className="px-4 py-2.5 rounded-2xl bg-white border border-indigo-200/90 text-indigo-600 hover:bg-indigo-50/80 text-xs font-bold transition-all flex items-center gap-2 shadow-2xs hover:scale-[1.02] active:scale-[0.98] cursor-pointer"><Icon icon="solar:stars-minimalistic-bold" className="text-amber-500 text-base" />
              React Dev Prompt
            </button><button className="px-4 py-2.5 rounded-2xl bg-white border border-indigo-200/90 text-indigo-600 hover:bg-indigo-50/80 text-xs font-bold transition-all flex items-center gap-2 shadow-2xs hover:scale-[1.02] active:scale-[0.98] cursor-pointer"><Icon icon="solar:stars-minimalistic-bold" className="text-amber-500 text-base" />
              PM Prompt
            </button></div></div></div>{
    /* Assistant Single-Row Input Bar */
  }<div className="p-6 pt-2 pb-7 border-t border-slate-100 bg-white"><div className="p-2 sm:p-2.5 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center gap-3 focus-within:border-blue-500 transition-colors"><input
    type="text"
    placeholder="Type a message to the AI..."
    className="flex-1 bg-transparent border-none text-sm text-slate-800 placeholder-slate-400 focus:outline-none px-3 font-normal"
  /><button className="w-10 h-10 rounded-xl bg-[#f8fbff] border border-blue-100 hover:bg-blue-50 text-[#0B2559] flex items-center justify-center transition-all shadow-xs cursor-pointer flex-shrink-0"><Icon icon="solar:plain-bold" className="text-lg text-blue-600" /></button></div></div></div>;
};
