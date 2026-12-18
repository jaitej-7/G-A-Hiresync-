export const CapabilitiesSidebar = ({
  capabilities,
  activeSection,
  onSelectSection
}) => {
  return <div className="hidden lg:block w-[30%] border-r border-slate-200 sticky top-16 self-start min-h-screen py-10 pl-12 pr-8 bg-white"><div className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-4">
        Capabilities Index
      </div><ul className="flex flex-col">{capabilities.map((cap, idx) => <li
    key={idx}
    onClick={() => onSelectSection(idx)}
    className="py-3 border-b border-slate-100 flex items-center justify-between cursor-pointer group"
  ><span
    className={`text-[15px] font-semibold transition-colors duration-200 ${activeSection === idx ? "text-slate-950" : "text-slate-500 group-hover:text-slate-800"}`}
  >{cap.title}</span><div
    className={`w-2 h-2 rounded-full transition-colors duration-200 ${activeSection === idx ? "bg-slate-900" : "bg-transparent"}`}
  /></li>)}</ul></div>;
};
